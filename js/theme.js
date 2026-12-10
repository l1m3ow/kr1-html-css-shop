'use strict';

(() => {
  const root = document.documentElement;
  let theme = 'dark';
  try {
    if (localStorage.getItem('shop-theme') === 'light') theme = 'light';
  } catch {
    // Без доступа к хранилищу тема меняется в пределах страницы.
  }
  root.dataset.theme = theme;

  document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('theme-toggle');
    if (!button) return;
    const update = () => {
      button.setAttribute('aria-pressed', String(theme === 'light'));
      root.dataset.theme = theme;
    };
    update();
    button.hidden = false;
    button.addEventListener('click', () => {
      theme = theme === 'light' ? 'dark' : 'light';
      update();
      try { localStorage.setItem('shop-theme', theme); } catch {}
    });
  });
})();
