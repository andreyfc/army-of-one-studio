// Army of One Studio — progressive enhancement only.
// The site is complete without this file. It never hides content.
(() => {
  'use strict';
  const root = document.documentElement;

  // 1. Optional decorative motion (P2): only when the visitor allows motion.
  try {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => root.classList.toggle('motion-ok', !mq.matches);
    apply();
    if (mq.addEventListener) mq.addEventListener('change', apply);
  } catch (e) { /* nothing moves, nothing is hidden */ }

  // 2. Gallery dialog. Without JS each thumbnail is a plain link to the full image.
  try {
    const gallery = document.querySelector('[data-gallery]');
    if (!gallery || typeof HTMLDialogElement !== 'function') return;
    const links = [...gallery.querySelectorAll('a[href]')];
    if (!links.length) return;
    const t = {
      close: gallery.dataset.labelClose || 'Close',
      prev: gallery.dataset.labelPrev || 'Previous image',
      next: gallery.dataset.labelNext || 'Next image',
      of: gallery.dataset.labelOf || 'of'
    };
    const dlg = document.createElement('dialog');
    dlg.className = 'lightbox';
    dlg.setAttribute('aria-labelledby', 'lightbox-caption');
    dlg.innerHTML =
      '<figure class="lightbox__figure"><img class="lightbox__img" alt="">' +
      '<div class="lightbox__bar"><figcaption class="lightbox__caption" id="lightbox-caption"></figcaption>' +
      '<div class="lightbox__controls"><button type="button" class="lightbox__btn" data-act="prev"></button>' +
      '<button type="button" class="lightbox__btn" data-act="next"></button>' +
      '<button type="button" class="lightbox__btn" data-act="close"></button></div></div></figure>';
    document.body.appendChild(dlg);
    const img = dlg.querySelector('img');
    const cap = dlg.querySelector('figcaption');
    const btn = (a) => dlg.querySelector('[data-act="' + a + '"]');
    btn('prev').textContent = '‹ ' + t.prev;
    btn('next').textContent = t.next + ' ›';
    btn('close').textContent = t.close;
    let i = 0, opener = null;
    const show = (n) => {
      i = (n + links.length) % links.length;
      const thumb = links[i].querySelector('img');
      img.src = links[i].href;
      img.alt = thumb ? thumb.alt : '';
      cap.textContent = (thumb ? thumb.alt + ' — ' : '') + (i + 1) + ' ' + t.of + ' ' + links.length;
    };
    links.forEach((a, n) => a.addEventListener('click', (ev) => {
      if (ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey) return;
      ev.preventDefault();
      opener = a;
      show(n);
      dlg.showModal();
      btn('close').focus();
    }));
    btn('prev').addEventListener('click', () => show(i - 1));
    btn('next').addEventListener('click', () => show(i + 1));
    btn('close').addEventListener('click', () => dlg.close());
    dlg.addEventListener('keydown', (ev) => {
      if (ev.key === 'ArrowLeft') show(i - 1);
      if (ev.key === 'ArrowRight') show(i + 1);
    });
    dlg.addEventListener('click', (ev) => { if (ev.target === dlg) dlg.close(); });
    dlg.addEventListener('close', () => { if (opener) opener.focus(); });
  } catch (e) { /* links keep working as plain links */ }
})();
