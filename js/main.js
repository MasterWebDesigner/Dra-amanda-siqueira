(() => {
  document.documentElement.classList.add('js');

  const $ = (selector, ctx = document) => ctx.querySelector(selector);
  const $$ = (selector, ctx = document) => Array.from(ctx.querySelectorAll(selector));

  const WA_NUMBER = '5511999990000';
  const waLink = (message) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;

  $$('a[data-wa]').forEach((link) => {
    link.href = waLink(link.dataset.wa);
    link.target = '_blank';
    link.rel = 'noopener';
  });

  const waFloat = $('#waFloat');
  if (waFloat) waFloat.href = waLink(waFloat.dataset.wa);

  const header = $('#header');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const burger = $('#burger');
  const toggleMenu = (force) => {
    const open = force !== undefined ? force : !header.classList.contains('open');
    header.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  burger.addEventListener('click', () => toggleMenu());

  $$('.nav a').forEach((link) => {
    link.addEventListener('click', () => toggleMenu(false));
  });

  const revealIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealIO.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  $$('.reveal').forEach((el) => {
    if (el.dataset.delay) el.style.transitionDelay = `${el.dataset.delay}ms`;
    revealIO.observe(el);
  });

  const animateCount = (el) => {
    const end = parseFloat(el.dataset.count);
    const duration = 1500;
    const start = performance.now();
    const frame = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(end * eased).toLocaleString('pt-BR');
      if (progress < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  };

  const countIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          countIO.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  $$('.count').forEach((el) => countIO.observe(el));

  const faqItems = $$('.faq-item');
  faqItems.forEach((item) => {
    const button = item.querySelector('.faq-q');
    button.addEventListener('click', () => {
      const wasOpen = item.classList.contains('active');
      faqItems.forEach((other) => {
        other.classList.remove('active');
        other.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) {
        item.classList.add('active');
        button.setAttribute('aria-expanded', 'true');
      }
    });
  });

  const linkBySection = {};
  $$('.nav__link').forEach((link) => {
    if (link.hash && link.hash.length > 1) linkBySection[link.hash.slice(1)] = link;
  });

  const spyIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          $$('.nav__link').forEach((link) => link.classList.remove('is-active'));
          const target = linkBySection[entry.target.id];
          if (target) target.classList.add('is-active');
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );

  $$('main section[id]').forEach((section) => spyIO.observe(section));

  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();