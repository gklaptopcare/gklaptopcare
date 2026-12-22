(() => {
  const link = document.querySelector('.header-cart');
  if (!link) return;
  const badge = link.querySelector('.header-cart-count');
  function refresh() {
    let count = 0;
    try {
      const cart = JSON.parse(localStorage.getItem('gkLaptopCareCart') || '{}') || {};
      count = Object.values(cart).reduce((sum, q) => sum + (Number(q) >= 1 ? Math.min(10, Math.floor(Number(q))) : 0), 0);
    } catch (_) {}
    badge.textContent = count > 0 ? String(count) : "";
    badge.hidden = count === 0;
    link.setAttribute('aria-label', `Shopping cart, ${count} ${count === 1 ? 'item' : 'items'}`);
  }
  window.addEventListener('gk-cart-change', refresh);
  window.addEventListener('storage', refresh);
  window.addEventListener('pageshow', refresh);
  refresh();
})();
