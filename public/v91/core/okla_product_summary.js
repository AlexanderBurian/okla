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
    if (!grid || grid.classList.contains('ok-has-information')) return;
    var source = root.querySelector('#description .os-specs');
    var list = root.querySelector('#description .os-box .os-chips');
    var summary = element('section');
    summary.className = 'ok-summary';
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
    var tabs = root.querySelector('.p-detail-tabs-wrapper');
    var top = root.querySelector('.p-detail-inner');
    var pane = root.querySelector('#description');
    if (!tabs || !top || !pane) return;
    // Keep the original tabs, IDs and listeners, outside the order form.
    top.append(tabs);
    tabs.classList.add('ok-product-information');
    var intro = grid.querySelector('.p-short-description');
    if (intro) {
      var features = element('div');
      features.className = 'ok-features';
      features.append(element('h2','Vlastnosti'),intro);
      summary.append(features);
    }
    if (source) summary.append(source);
    pane.prepend(summary);
    grid.classList.add('ok-has-information');
  }
  render();
  document.addEventListener('DOMContentLoaded',render,{once:true});
  document.addEventListener('ShoptetDOMPageContentLoaded',render);
})();
