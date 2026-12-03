/*
 * Je garde le contenu dans les fichiers HTML : il reste consultable même si
 * ce script ne charge pas. Le JavaScript ajoute uniquement les filtres,
 * l'agrandissement des captures et un repère dans le sommaire des projets.
 */
'use strict';

// Chaque initialisation vérifie si ses éléments existent. La même feuille de
// script peut ainsi servir à l'accueil et aux deux pages de projet sans erreur.
initProjectFilters();
initImageViewer();
initSectionTracking();

function initProjectFilters() {
  const filters = document.querySelector('.project-filters');
  const cards = [...document.querySelectorAll('[data-category]')];
  const status = document.querySelector('#filter-status');
  if (!filters || !cards.length) return;

  filters.hidden = false;
  const buttons = [...filters.querySelectorAll('[data-filter]')];
  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const category = button.dataset.filter;
      let visibleCount = 0;
      cards.forEach(card => {
        // Je masque seulement les projets qui ne correspondent pas au choix.
        // Les articles gardent leur HTML et leurs liens d'origine.
        card.hidden = category !== 'all' && card.dataset.category !== category;
        if (!card.hidden) visibleCount += 1;
      });
      buttons.forEach(other => other.setAttribute('aria-pressed', String(other === button)));
      if (status) status.textContent = `${visibleCount} projet${visibleCount > 1 ? 's' : ''} affiché${visibleCount > 1 ? 's' : ''}.`;
    });
  });
}

function initImageViewer() {
  const dialog = document.querySelector('.lightbox');
  // Si le navigateur ne connaît pas le dialogue, les liens ouvrent simplement
  // les images. On ne bloque donc jamais la consultation d'une capture.
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const fullImage = dialog.querySelector('.lightbox-image');
  const caption = dialog.querySelector('#lightbox-caption');
  const closeButton = dialog.querySelector('.lightbox-close');
  let trigger = null;

  document.querySelectorAll('[data-lightbox]').forEach(link => {
    link.addEventListener('click', event => {
      // Un clic modifié garde le comportement attendu : ouvrir un autre onglet.
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const image = link.querySelector('img');
      if (!image || !fullImage || !caption) return;
      event.preventDefault();
      trigger = link;
      fullImage.src = link.href;
      fullImage.alt = image.alt;
      // textContent évite d'interpréter la légende comme du code HTML.
      caption.textContent = link.closest('figure')?.querySelector('figcaption')?.textContent || image.alt;
      dialog.showModal();
      document.body.classList.add('has-lightbox');
    });
  });

  closeButton?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    const outside = event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom;
    if (outside) dialog.close();
  });
  // La touche Échap déclenche aussi close. Le focus revient à la capture ouverte.
  dialog.addEventListener('close', () => {
    document.body.classList.remove('has-lightbox');
    trigger?.focus();
  });
}

function initSectionTracking() {
  const links = [...document.querySelectorAll('.page-toc a')];
  if (!links.length || !('IntersectionObserver' in window)) return;
  const sections = links.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
  // Le repère change lorsqu'une section entre dans la zone de lecture.
  // Cette indication ne modifie pas l'URL et n'empêche pas les liens d'ancrage.
  const observer = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
    if (!visible.length) return;
    const selected = `#${visible[0].target.id}`;
    links.forEach(link => {
      if (link.getAttribute('href') === selected) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }, {rootMargin: '-10% 0px -60% 0px', threshold: 0});
  sections.forEach(section => observer.observe(section));
}
