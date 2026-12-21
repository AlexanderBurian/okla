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
    var summary = element('section');
    summary.className = 'ok-summary';
    var tabs = root.querySelector('.p-detail-tabs-wrapper');
    var top = root.querySelector('.p-detail-inner');
    var pane = root.querySelector('#description');
    if (!tabs || !top || !pane) return;
    // Keep the original tabs, IDs and listeners, outside the order form.
    top.append(tabs);
    tabs.classList.add('ok-product-information');
    // The short description stays in the top, under the rating (PC), like Best Buy's "About this product",
    // together with the link to the whole description.
    var intro = grid.querySelector('.p-short-description');
    if (intro) {
      var about = element('div');
      about.className = 'okla-about';
      intro.parentNode.insertBefore(about, intro);
      about.append(intro);
      var more = grid.querySelector('.ok86-description-link');
      if (more) about.append(more);
    }
    if (source) summary.append(source);
    pane.prepend(summary);
    grid.classList.add('ok-has-information');
  }
  render();
  document.addEventListener('DOMContentLoaded',render,{once:true});
  document.addEventListener('ShoptetDOMPageContentLoaded',render);
})();
