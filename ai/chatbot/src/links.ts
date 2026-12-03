import { normalizeUrl } from "./knowledge.js";
import type { KnowledgeItem } from "./types.js";

/* ---------- Product keys and link checking ----------
   The model does not get the products' addresses: every product in the catalogue it sees has a short key (#p12) and the
   model writes its links as [name](#p12). The server turns the key into the product's real address while the answer
   streams. This saves many tokens per question and makes an invented link impossible: a key that does not exist, or an
   okla.cz address that is not one of the shop's known pages, is written as plain text instead of a dead link. */

export interface LinkTable {
  /* "p12" -> the product */
  byKey: Map<string, KnowledgeItem>;
  /* product id -> "p12" */
  keyOf: Map<string, string>;
  /* every address the answer may link to (normalised) */
  known: Set<string>;
  /* a product's name (whole, or the part before " – ") -> its address, for a name the model only wrote in bold */
  byName: Map<string, string>;
  /* a known address (normalised) -> the page's or product's name, for a bare address the model wrote */
  titleOf: Map<string, string>;
}

/* the shop's pages by the names the site uses (several FAQ answers share one page, their titles are questions) */
const PAGE_NAMES: Record<string, string> = {
  "okla.cz/doprava-a-platba": "Doprava a platba",
  "okla.cz/vraceni-zbozi-a-odstoupeni": "Vrácení zboží",
  "okla.cz/reklamacni-rad": "Reklamační řád",
  "okla.cz/obchodni-podminky": "Obchodní podmínky",
  "okla.cz/jak-nakupovat": "Jak nakupovat",
  "okla.cz/kontakt": "Kontakt",
  "okla.cz/o-nas": "O nás",
  "okla.cz/stav-objednavky": "Stav objednávky"
};

const nameKey = (text: string) => text.toLowerCase().replace(/[‑–-]/g, "-").replace(/\s+/g, " ").trim();

export function buildLinkTable(catalog: KnowledgeItem[], others: KnowledgeItem[] = []): LinkTable {
  const byKey = new Map<string, KnowledgeItem>();
  const keyOf = new Map<string, string>();
  const known = new Set<string>();
  const titleOf = new Map<string, string>();
  catalog.forEach((item, index) => {
    const key = `p${index + 1}`;
    byKey.set(key, item);
    keyOf.set(item.id, key);
  });
  for (const item of [...catalog, ...others]) {
    const url = item.url && normalizeUrl(item.url);
    if (url) {
      known.add(url);
      if (!titleOf.has(url)) titleOf.set(url, PAGE_NAMES[url] ?? (item.title.split(/\s[–-]\s/)[0]?.trim() || item.title));
    }
  }
  /* names shared by two products ("LILYGO T-Deck Plus") stay unlinked */
  const names = new Map<string, string | null>();
  for (const item of catalog) {
    if (!item.url) continue;
    for (const name of new Set([nameKey(item.title), nameKey(item.title.split(/\s[–-]\s/)[0] ?? "")])) {
      if (name.length < 4) continue;
      /* a name two products share ("LILYGO T-Deck Plus") goes to the first one, the base model */
      if (!names.has(name)) names.set(name, item.url);
    }
  }
  const byName = new Map([...names].filter((entry): entry is [string, string] => entry[1] !== null));
  return { byKey, keyOf, known, byName, titleOf };
}

const SHOP_HOST = /^(?:https?:\/\/)?(?:www\.)?okla\.cz(\/|$)/i;

/* the address a link of the answer really goes to, or undefined = write the text alone */
export function resolveTarget(target: string, table: LinkTable): string | undefined {
  const t = target.trim().replace(/^<|>$/g, "");
  const key = t.match(/^#?(p\d+)$/i)?.[1]?.toLowerCase();
  if (key) return table.byKey.get(key)?.url;
  if (/^mailto:[^\s@]+@okla\.cz$/i.test(t)) return t;
  if (SHOP_HOST.test(t)) {
    const full = /^https?:\/\//i.test(t) ? t : `https://${t}`;
    const norm = normalizeUrl(full);
    /* the homepage and the shop's known pages, products and categories only */
    if (norm && (table.known.has(norm) || /^https?:\/\/(?:www\.)?okla\.cz\/?$/i.test(full))) return full;
    return undefined;
  }
  /* no links outside the shop */
  return undefined;
}

/* one finished piece of text: [text](target) links resolved, stray keys removed */
/* "Name ([Name](#p1))" or "**Name** ([Name](#p1))" -> one link */
function mergeRepeatedName(text: string): string {
  const pattern = / \(\[([^\]\n]{1,80})\]\(([^)\s]{1,300})\)\)/g;
  let out = "";
  let last = 0;
  for (const m of text.matchAll(pattern)) {
    const at = m.index ?? 0;
    const plain = (m[1] ?? "").replace(/\*\*/g, "").trim();
    const before = text.slice(last, at);
    const written = [`**${plain}**`, plain].find((w) => before.toLowerCase().endsWith(w.toLowerCase()));
    if (!written) continue;
    out += `${before.slice(0, before.length - written.length)}[${plain}](${m[2]})`;
    last = at + m[0].length;
  }
  return out + text.slice(last);
}

export function resolveLinks(text: string, table: LinkTable): string {
  return mergeRepeatedName(text)
    /* "**Name** ([p37](…))": a link whose text is only the key adds nothing */
    .replace(/\s?\(\[#?p\d+\]\([^)\s]*\)\)|\[#?p\d+\]\([^)\s]*\)/gi, "")
    /* every "[text](target)" the widget could show as a link is checked here (spaces, long targets too): only the
       shop's own pages and its e-mail stay links */
    .replace(/\[([^\]\n]+)\]\(([^)\n]*)\)/g, (_m, label: string, target: string) => {
      const url = resolveTarget(target, table);
      return url ? `[${label}](${url})` : label;
    })
    /* a product's exact name written in bold instead of as a link */
    .replace(/\*\*([^*\n[\]]{4,90})\*\*/g, (match, label: string) => {
      const url = table.byName.get(nameKey(label));
      return url ? `[${label}](${url})` : match;
    })
    /* a list item that starts with a product's plain name ("- Flipper ONE – 13 990 Kč – …"): the name as its link */
    .replace(/^(\s*(?:[-*•]|\d+[.)])\s+)(\*\*)?([^[\]*\n–]{3,90}?)(\*\*)?(?=\s+[–-]\s|:\s)/gm, (match, lead: string, _b1, label: string) => {
      const url = table.byName.get(nameKey(label));
      return url ? `${lead}[${label.trim()}](${url})` : match;
    })
    /* a bare shop address ("… viz https://www.okla.cz/doprava-a-platba/"): a link named after the page; an unknown one
       stays as it is (addresses inside a link's "(…)" are never preceded by a space, so they are left alone) */
    .replace(/(^|[\s„"'])((?:https?:\/\/|www\.)(?:www\.)?okla\.cz\/[^\s)\]<>]*[^\s)\]<>.,;:!?])/gi, (match, lead: string, address: string) => {
      const full = /^https?:\/\//i.test(address) ? address : `https://${address}`;
      const title = table.titleOf.get(normalizeUrl(full) ?? "");
      return title ? `${lead}[${title}](${full})` : match;
    })
    /* a key the model wrote outside a link: "(#p12)" or "#p12" */
    .replace(/\s?\(#p\d+\)/gi, "")
    .replace(/(^|[\s(])#p\d+\b/gi, "$1")
    .replace(/[ \t]+([,.;:!?])/g, "$1")
    /* the shop's name as it is written: Okla.cz / Okla (the model sometimes capitalises it; addresses are lower case) */
    .replace(/\bOKLA\.CZ\b|\bOKLA\.cz\b/g, "Okla.cz")
    .replace(/\bOKLA\b/g, "Okla");
}

/* the stream with links resolved: text is passed on up to the last place where a link might still be being written
   ("[…", "[…](…"), that tail waits for the next piece */
export async function* linkStream(stream: AsyncIterable<string>, table: LinkTable): AsyncIterable<string> {
  let buffer = "";
  for await (const token of stream) {
    buffer += token;
    const cut = holdFrom(buffer);
    if (cut > 0) {
      yield resolveLinks(buffer.slice(0, cut), table);
      buffer = buffer.slice(cut);
    }
  }
  if (buffer) yield resolveLinks(buffer, table);
}

/* where the unfinished tail starts (everything before it is safe to send) */
function holdFrom(text: string): number {
  const open = text.lastIndexOf("[");
  if (open >= 0) {
    const rest = text.slice(open);
    /* a finished link, or a bracket that is clearly not a link, is no reason to wait */
    const finished = /^\[[^\]\n]*\]\([^)\n]*\)/.test(rest) || /^\[[^\]\n]*\](?!\()./.test(rest) || rest.length > 400;
    if (!finished) return open;
  }
  /* a list item whose leading name is still being written ("- Flipper O" may become "- Flipper ONE – …", a link) */
  const lineStart = text.lastIndexOf("\n") + 1;
  const line = text.slice(lineStart);
  if (/^\s*(?:[-*•]|\d+[.)])?\s*$/.test(line) && line.length) return lineStart;
  if (/^\s*(?:[-*•]|\d+[.)])\s+/.test(line) && !/\s[–-]\s|:\s|\]\(/.test(line) && line.length < 120) return lineStart;
  /* a bare address still being written at the very end */
  const address = text.match(/(?:https?:\/\/|www\.|okla\.cz)\S*$/i) ?? text.match(/(?<=^|\s)(?:h(?:t(?:t(?:p(?:s)?)?)?)?(?::\/{0,2})?|w{1,3})$/i);
  if (address && address.index !== undefined && text.length - address.index < 200) return address.index;
  /* bold text not closed yet ("**Flipper" may become a product name), or a "*" that may start one */
  const bold = text.lastIndexOf("**");
  if (bold >= 0 && (text.match(/\*\*/g) ?? []).length % 2 === 1 && text.length - bold < 120) return bold;
  if (text.endsWith("*")) return text.length - 1;
  /* the shop's name being written at the very end ("OK" may become "OKLA") */
  const brand = text.match(/\bO(K(L(A(\.(C|c)?)?)?)?)?$/);
  if (brand && brand.index !== undefined) return brand.index;
  /* a key being written at the very end ("#p1" may become "#p12") */
  const key = text.match(/#p?\d*$/i);
  if (key && key.index !== undefined) return key.index;
  return text.length;
}
