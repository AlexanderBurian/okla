/* Only project existing product facts. Leave the source tabs and purchasing controls intact. */
(function () {
  function element(tag, value) {
    var node = document.createElement(tag);
    if (value) node.textContent = value;
    return node;
  }
  function render() {
    var root = document.querySelector('#content .p-detail');
    if (!root) return;
    var grid = root.querySelector('.product-top');
    if (!grid || grid.querySelector('.ok-summary')) return;
    var source = root.querySelector('#description .os-specs');
    var list = root.querySelector('#description .os-box .os-chips');
    var summary = element('section');
    summary.className = 'ok-summary';
    var spec = element('div');
    var dl = element('dl');
    if (source) source.querySelectorAll('dl > div').forEach(function (row) {
      var dt = row.querySelector('dt'), dd = row.querySelector('dd');
      if (!dt || !dd || dl.children.length >= 4) return;
      var pair = element('div');
      pair.append(element('dt',dt.textContent.trim()),element('dd',dd.textContent.trim()));
      dl.append(pair);
    });
    if (dl.children.length) {
      spec.append(element('h2',source.querySelector('h3')?.textContent || 'Parametry'),dl);
      summary.append(spec);
    }
    var name = root.querySelector('h1')?.textContent || '';
    if (list && list.children.length > 1 && /\b(set|sada|sadu|balíček|kit)\b|\s\+\s/i.test(name)) {
      var box = element('section');
      box.className = 'ok-package';
      var ul = element('ul');
      list.querySelectorAll('li').forEach(function (item) {
        ul.append(element('li',item.textContent.trim().replace(/×\s*/, '× ')));
      });
      box.append(element('h2',list.parentNode.querySelector('h3')?.textContent || 'Obsah balení'),ul);
      grid.append(box);
    }
    grid.append(summary);
  }
  render();
  document.addEventListener('DOMContentLoaded',render,{once:true});
  document.addEventListener('ShoptetDOMPageContentLoaded',render);
})();
