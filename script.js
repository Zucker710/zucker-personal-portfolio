(() => {
  const root = document.documentElement;
  root.classList.add('js');

  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  let language = 'zh';
  const menuLabels = {
    zh: { open: '開啟選單', close: '關閉選單' },
    en: { open: 'Open menu', close: 'Close menu' }
  };
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  const updateMenuLabel = () => {
    if (!menuButton) return;
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-label', menuLabels[language][isOpen ? 'close' : 'open']);
  };
  const closeMenu = () => {
    if (!menuButton || !nav) return;
    menuButton.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
    document.body.classList.remove('menu-open');
    updateMenuLabel();
  };

  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const open = menuButton.getAttribute('aria-expanded') !== 'true';
      menuButton.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
      document.body.classList.toggle('menu-open', open);
      updateMenuLabel();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        closeMenu();
        menuButton.focus();
      }
    });
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
    window.addEventListener('resize', () => {
      if (window.innerWidth > 680) closeMenu();
    });
  }

  const languageButton = document.querySelector('.language-toggle');
  const setLanguage = (nextLanguage) => {
    language = nextLanguage;
    const main = document.getElementById('main');
    if (main) { main.classList.remove('lang-swap'); void main.offsetWidth; main.classList.add('lang-swap'); }
    document.documentElement.lang = language === 'zh' ? 'zh-Hant' : 'en';
    document.querySelectorAll('[data-copy]').forEach((element) => {
      const copy = element.getAttribute(language === 'zh' ? 'data-zh' : 'data-en');
      if (copy !== null) element.innerHTML = copy;
    });
    if (languageButton) {
      languageButton.textContent = language === 'zh' ? 'EN' : '中';
      languageButton.setAttribute('aria-pressed', String(language === 'en'));
      languageButton.setAttribute('aria-label', language === 'zh' ? 'Switch to English' : '切換為繁體中文');
    }
    updateMenuLabel();
  };

  if (languageButton) {
    languageButton.addEventListener('click', () => setLanguage(language === 'zh' ? 'en' : 'zh'));
  }

  const revealItems = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }
  const header = document.querySelector('.site-header');
  const onScroll = () => header && header.classList.toggle('is-scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const navLinks = [...document.querySelectorAll('.site-nav > a[href^="#"]')];
  if ('IntersectionObserver' in window && navLinks.length) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id));
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    navLinks.forEach((link) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) spy.observe(target);
    });
  }
})();
