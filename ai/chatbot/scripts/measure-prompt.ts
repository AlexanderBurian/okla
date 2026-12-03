/* How big is the request the language model gets for a question (characters and a rough token count)?
   npx tsx scripts/measure-prompt.ts "question" [page path] */
import { KnowledgeStore } from "../src/knowledge.js";
import { toGroqMessages } from "../src/prompt.js";

const question = process.argv[2] ?? "Chci měřit vlhkost zdí ve sklepě, co mi doporučíte?";
const page = process.argv[3] ? `https://www.okla.cz${process.argv[3]}` : undefined;
const store = new KnowledgeStore("./data/knowledge.json", undefined, "./data/shoptet-products.csv", "https://www.okla.cz", false, 360);
await store.initialize(60);
const catalog = store.products();
const pageItem = store.byUrl(page);
const found = store.search(question, 6);
const relevant = [...new Map([...(pageItem ? [pageItem] : []), ...found].map((i) => [i.id, i])).values()].slice(0, 6);
const focus = store.search(question, 12).filter((i) => i.type === "product").map((i) => i.id).slice(0, 14);
const messages = toGroqMessages(question, [], relevant, pageItem, catalog, "cs", undefined, focus);
const all = messages.map((m) => m.content).join("\n");
/* Czech text with a BPE tokenizer: about 3.2 characters a token */
console.log(`products ${catalog.length}, faqs ${store.faqs().length}, found: ${found.map((i) => i.id).join(", ")}`);
for (const m of messages) console.log(`${m.role}: ${m.content.length} chars ≈ ${Math.round(m.content.length / 3.2)} tokens`);
console.log(`TOTAL ${all.length} chars ≈ ${Math.round(all.length / 3.2)} tokens`);
if (process.argv.includes("--print")) console.log("\n" + all);
store.close();
