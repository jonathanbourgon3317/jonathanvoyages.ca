'use strict';

(() => {
  // Let the site's language switcher translate the guide, including its title.
  Object.assign(translations.fr, { close_gallery: 'Fermer la galerie', voyage_top: 'Retour en haut' });
  Object.assign(translations.en, { close_gallery: 'Close gallery', voyage_top: 'Back to top' });
  document.querySelectorAll('[data-en]').forEach((node, i) => {
    const key = 'guide_' + i;
    translations.fr[key] = node.textContent;
    translations.en[key] = node.dataset.en;
    node.dataset.i18n = key;
  });
  const description = document.querySelector('meta[name="description"]');
  const frenchDescription = description.content;
  const localizedLinks = Array.from(document.querySelectorAll('[data-en-url]'), a => [a, a.href]);
  function updateLinks() {
    const english = document.documentElement.lang === 'en';
    description.content = english ? description.dataset.enContent : frenchDescription;
    for (const [a, frenchUrl] of localizedLinks) a.href = english ? a.dataset.enUrl : frenchUrl;
  }
  document.addEventListener('DOMContentLoaded', updateLinks);
  new MutationObserver(updateLinks).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
  function closeNav(event) {
    if (navLinks.classList.contains('open') && !navLinks.contains(event.target) && !hamburger.contains(event.target)) {
      hamburger.click();
    }
  }
  document.addEventListener('click', closeNav);
  document.addEventListener('focusin', closeNav);

  // The photo links work as standalone images without dialog support.
  const viewer = document.getElementById('viewer');
  if (!viewer.showModal) return;
  const slides = Array.from(viewer.querySelectorAll('figure'));
  const status = viewer.querySelector('.controls span');
  let current = 0;
  function showPhoto(i) {
    current = (i + slides.length) % slides.length;
    const active = slides[current];
    const image = active.querySelector('img');
    if (!image.hasAttribute('src')) image.src = image.dataset.src;
    slides.forEach(slide => { slide.hidden = slide !== active; });
    const position = (current + 1) + ' / ' + slides.length;
    status.textContent = position;
    status.setAttribute('aria-label', position + ' — ' + active.querySelector('figcaption').textContent);
  }
  document.querySelectorAll('[data-photo]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      showPhoto(Number(link.dataset.photo));
      viewer.showModal();
    });
  });
  viewer.querySelector('.dismiss').addEventListener('click', () => viewer.close());
  viewer.querySelector('.next').addEventListener('click', () => showPhoto(current + 1));
  viewer.querySelector('.prev').addEventListener('click', () => showPhoto(current - 1));
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') showPhoto(current - 1);
    if (event.key === 'ArrowRight') showPhoto(current + 1);
  });
  let touch;
  viewer.addEventListener('touchstart', event => {
    touch = event.touches.length === 1 ? event.touches[0] : null;
  }, {passive:true});
  viewer.addEventListener('touchend', event => {
    if (!touch) return;
    const dx = event.changedTouches[0].clientX - touch.clientX;
    const dy = event.changedTouches[0].clientY - touch.clientY;
    if (Math.abs(dx) > Math.max(48, Math.abs(dy) * 2)) showPhoto(current + (dx < 0 ? 1 : -1));
    touch = null;
  }, {passive:true});
})();
