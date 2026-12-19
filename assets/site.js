(function(){
  const headerEl = document.getElementById("site-header");
  const footerEl = document.getElementById("site-footer");
  const path = window.location.pathname;

  function isActive(href){
    if(href === "/") return path === "/" || path === "/index.html";
    return path.startsWith(href);
  }

  if(headerEl){
    headerEl.innerHTML = `
      <header class="site-header">
        <div class="container header-inner">
          <a href="/" class="brand-logo" aria-label="Путь стали — На главную">
            <img src="/assets/logo-full.jpg" onerror="this.onerror=null;this.src='/assets/logo-mark.jpg';" alt="ПУТЬ СТАЛИ — металлоконструкции в Тюмени">
          </a>
          <div class="header-top-right">
            <a href="tel:+79923038120" class="header-phone">+7 992 303-81-20</a>
            <a href="/request/" class="header-cta">Расчёт заявки</a>
          </div>
          <nav class="header-nav">
            <a href="/" class="${isActive('/') ? 'active' : ''}">Главная</a>
            <a href="/catalog/" class="${isActive('/catalog') ? 'active' : ''}">Каталог</a>
            <a href="/about/" class="${isActive('/about') ? 'active' : ''}">О компании</a>
            <a href="/reviews/" class="${isActive('/reviews') ? 'active' : ''}">Отзывы</a>
            <a href="/contacts/" class="${isActive('/contacts') ? 'active' : ''}">Контакты</a>
          </nav>
        </div>
      </header>
    `;
  }

  if(footerEl){
    footerEl.innerHTML = `
      <footer class="site-footer">
        <div class="container footer-grid">
          <div class="footer-col">
            <h4>ПУТЬ СТАЛИ</h4>
            <p>Собственное производство металлоконструкций в Тюмени и области. Работаем по договору с гарантией 3 года.</p>
          </div>
          <div class="footer-col">
            <h4>Разделы</h4>
            <a href="/">Главная</a>
            <a href="/catalog/">Каталог изделий</a>
            <a href="/request/">Заявка на расчёт</a>
            <a href="/about/">О компании</a>
            <a href="/reviews/">Отзывы клиентов</a>
            <a href="/contacts/">Контакты</a>
          </div>
          <div class="footer-col">
            <h4>Связаться с нами</h4>
            <a href="tel:+79923038120">+7 992 303-81-20</a>
            <p>г. Тюмень, ул. Константина Заслонова, 37</p>
            <div class="social-links">
              <a href="https://max.ru/u/f9LHodD0cOKEEqSbof8DGJPSFbBhMcWnH3Wma02VFRquOK1PqrWienpc_iI" target="_blank" rel="noopener" class="btn-max">MAX</a>
              <a href="https://t.me/Iwan555321" target="_blank" rel="noopener" class="btn-max">Telegram</a>
              <a href="https://vk.ru/put_stali" target="_blank" rel="noopener" class="btn-max">ВКонтакте</a>
              <a href="https://www.avito.ru/brands/119d63bdc962c7d8124e4ed76fca6e3d" target="_blank" rel="noopener" class="btn-max">Авито</a>
            </div>
          </div>
        </div>
      </footer>
    `;
  }
})();
