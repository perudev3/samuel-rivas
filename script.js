(() => {
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  /* Año del footer */
  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();

  /* Menú móvil */
  const toggle = $('.menu-toggle');
  const nav = $('#menu');
  const setMenu = (open) => {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  };
  if (toggle && nav) {
    toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
    $$('a', nav).forEach((link) => link.addEventListener('click', () => setMenu(false)));
    window.addEventListener('keydown', (event) => { if (event.key === 'Escape') setMenu(false); });
    window.matchMedia('(min-width: 901px)').addEventListener('change', (event) => { if (event.matches) setMenu(false); });
  }

  /* Botón flotante de WhatsApp:
     aparece al salir del hero y se oculta cuando ya se ve la sección de contacto */
  const floatBtn = $('.wa-float');
  const hero = $('#inicio');
  const contact = $('#contacto');
  if (floatBtn) {
    if ('IntersectionObserver' in window && hero) {
      let heroVisible = true;
      let contactVisible = false;
      const update = () => floatBtn.classList.toggle('show', !heroVisible && !contactVisible);
      new IntersectionObserver(([entry]) => { heroVisible = entry.isIntersecting; update(); }, { rootMargin: '-120px 0px 0px 0px' }).observe(hero);
      if (contact) {
        new IntersectionObserver(([entry]) => { contactVisible = entry.isIntersecting; update(); }, { threshold: 0.35 }).observe(contact);
      }
    } else {
      floatBtn.classList.add('show');
    }
  }

  /* Animación de entrada al hacer scroll */
  const items = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach((el) => {
      const index = [...el.parentElement.children].indexOf(el);
      el.style.setProperty('--d', `${Math.min(index, 5) * 70}ms`);
      observer.observe(el);
    });
  } else {
    items.forEach((el) => el.classList.add('in'));
  }

  /* Imágenes opcionales: si no cargan, se quitan y queda el diseño de respaldo */
  $$('img[data-optional]').forEach((img) => {
    const drop = () => img.remove();
    img.addEventListener('error', drop);
    if (img.complete && img.naturalWidth === 0) drop();
  });

  /* Capturas automáticas de los proyectos:
     si el servicio todavía no las generó (llega una imagen pequeña de espera) o falla,
     se quita la imagen y se muestra la ilustración de respaldo */
  $$('img[data-shot]').forEach((img) => {
    const check = () => { if (img.naturalWidth < 900) img.remove(); };
    img.addEventListener('load', check);
    img.addEventListener('error', () => img.remove());
    if (img.complete) check();
  });

  /* QR del portafolio: abrir/cerrar, copiar el enlace y compartir */
  const qrDialog = document.getElementById('qr-dialog');
  if (qrDialog) {
    const SITE = 'https://perudev3.github.io/samuel-rivas/';
    const status = qrDialog.querySelector('.qr-status');
    const say = (t) => { status.textContent = t; };
    $$('[data-qr-open]').forEach((b) => b.addEventListener('click', () => {
      say('');
      if (typeof qrDialog.showModal === 'function') qrDialog.showModal(); else qrDialog.setAttribute('open', '');
    }));
    const close = () => (qrDialog.close ? qrDialog.close() : qrDialog.removeAttribute('open'));
    qrDialog.querySelector('[data-qr-close]').addEventListener('click', close);
    qrDialog.addEventListener('click', (e) => { if (e.target === qrDialog) close(); });
    qrDialog.querySelector('[data-qr-copy]').addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(SITE); say('Enlace copiado'); }
      catch { say('No se pudo copiar. Mantén presionado el enlace para copiarlo.'); }
    });
    const share = qrDialog.querySelector('[data-qr-share]');
    if (navigator.share) {
      share.hidden = false;
      share.addEventListener('click', () => {
        navigator.share({ title: 'Samuel Rivas · Desarrollador web & móvil', text: 'Mira el portafolio de Samuel Rivas', url: SITE }).catch(() => {});
      });
    }
  }
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
  }
})();