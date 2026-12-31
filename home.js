'use strict';

// Register homepage copy before the shared DOMContentLoaded language handler.
Object.assign(translations.fr, {
  "voyage_kicker": "Conseiller en voyages • Ontario",
  "voyage_head": "Le monde,",
  "voyage_accent": "à votre rythme.",
  "voyage_intro": "Je suis Jonathan Bourgon, votre conseiller bilingue pour les vacances Disney, les croisières et les séjours tout inclus.",
  "voyage_scroll": "Défiler",
  "hero_carousel_label": "Destinations en images",
  "voyage_budapest": "Budapest, Hongrie",
  "voyage_alghero": "Alghero, Italie",
  "voyage_dhigurah": "Dhigurah, Maldives",
  "voyage_prev": "Spécialité précédente",
  "voyage_next": "Spécialité suivante",
  "voyage_section": "Mes spécialités",
  "voyage_special": "Quel voyage vous tente?",
  "voyage_disney": "Parcs, croisières, Aulani ou circuits guidés, je vous aide à choisir une expérience qui plaira à toute la famille.",
  "voyage_river": "Du Rhin au Danube, comparons les escales, les cabines et les excursions offertes en français.",
  "voyage_ocean": "Caraïbes, Alaska ou Méditerranée? Je vous aide à trouver le bon navire et à choisir vos escales.",
  "voyage_resort": "En couple ou en famille, trouvez l’hôtel qui vous convient selon la plage, les repas et les activités.",
  "voyage_disney_action": "Explorer Disney",
  "voyage_cruise_action": "Explorer les croisières",
  "voyage_other": "Un autre projet en tête?",
  "voyage_other_detail": "Je planifie aussi des circuits, des vols et des séjours sur mesure partout dans le monde.",
  "voyage_about": "Bonjour, je suis Jonathan.",
  "voyage_bio": "Depuis L’Orignal, dans l’Est ontarien, j’accompagne les familles, les couples et les voyageurs solos en français et en anglais.",
  "voyage_bio2": "Je commence par vous écouter. Pour certains, le choix d’un hôtel dépend du trajet jusqu’aux parcs. Pour d’autres, c’est le temps à terre qui fait toute la différence en croisière. Je vous aide à comparer ce qui compte pour vous.",
  "voyage_why": "Pourquoi me choisir",
  "voyage_top": "Retour en haut",
  "voyage_credits": "Certaines photos ont été converties au format WebP et recadrées pour l’affichage. Elles ne représentent aucune offre ni approbation des fournisseurs.",
  "voyage_contact": "Parlons de votre voyage.",
  "voyage_contact_body": "Indiquez vos dates, votre budget et vos envies dans le formulaire. Je vous répondrai dans la langue de votre choix."
});
Object.assign(translations.en, {
  "voyage_kicker": "Travel advisor • Ontario",
  "voyage_head": "The world,",
  "voyage_accent": "at your pace.",
  "voyage_intro": "I’m Jonathan Bourgon, your bilingual travel advisor for Disney vacations, cruises and all-inclusive getaways.",
  "voyage_scroll": "Scroll",
  "hero_carousel_label": "Destination gallery",
  "voyage_budapest": "Budapest, Hungary",
  "voyage_alghero": "Alghero, Italy",
  "voyage_dhigurah": "Dhigurah, Maldives",
  "voyage_prev": "Previous specialty",
  "voyage_next": "Next specialty",
  "voyage_section": "My specialties",
  "voyage_special": "Where to next?",
  "voyage_disney": "From parks and cruises to Aulani and guided tours, I’ll help you choose an experience for the whole family.",
  "voyage_river": "From the Rhine to the Danube, let’s compare ports, cabins and excursions in your preferred language.",
  "voyage_ocean": "Caribbean, Alaska or Mediterranean? I’ll help you match the ship and ports of call to your travel style.",
  "voyage_resort": "For couples and families, I’ll help you compare beaches, dining and activities to find the right resort.",
  "voyage_disney_action": "Explore Disney",
  "voyage_cruise_action": "Explore cruises",
  "voyage_other": "Something else in mind?",
  "voyage_other_detail": "I also plan tours, flights and custom trips around the world.",
  "voyage_about": "Hi, I’m Jonathan.",
  "voyage_bio": "Based in L’Orignal in Eastern Ontario, I work with families, couples and solo travellers in English and French.",
  "voyage_bio2": "I start by listening. For some families, the deciding factor is how quickly they can get from the hotel to the parks. For other travellers, it’s how long a cruise stays in port. I’ll help you compare what matters to you.",
  "voyage_why": "Why book with me",
  "voyage_top": "Back to top",
  "voyage_credits": "Some photos have been converted to WebP and cropped for display. They do not represent offers or supplier endorsements.",
  "voyage_contact": "Let’s talk about your trip.",
  "voyage_contact_body": "Share your dates, budget and ideas in the form. I’ll get back to you in your preferred language."
});
 
const rail = document.querySelector('.rail');
const browse = document.querySelector('.browse');
const back = browse.querySelector('[data-rail-prev]');
const forward = browse.querySelector('[data-rail-next]');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
function updateRail() {
  const range = rail.scrollWidth - rail.clientWidth;
  browse.hidden = range < 2;
  back.disabled = rail.scrollLeft <= 1;
  forward.disabled = rail.scrollLeft >= range - 1;
}
function moveRail(direction) {
  const stride = rail.children[1].offsetLeft - rail.children[0].offsetLeft;
  rail.scrollBy({ left: direction * stride, behavior: reduced.matches ? 'instant' : 'smooth' });
}
back.addEventListener('click', () => moveRail(-1));
forward.addEventListener('click', () => moveRail(1));
rail.addEventListener('scroll', updateRail, { passive: true });
window.addEventListener('resize', updateRail);
updateRail();

const sectionLinks = Array.from(document.querySelectorAll('nav a[href^="#"]:not(.logo)'));
const sections = sectionLinks.map(link => document.querySelector(link.hash));
function activeSection() {
  const bottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const current = bottom ? sections.length - 1 :
    sections.reduce((index, section, i) => section.getBoundingClientRect().top <= innerHeight * .32 ? i : index, 0);
  sectionLinks.forEach((link, i) => {
    if (i === current) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', activeSection, { passive: true });
window.addEventListener('resize', activeSection);
activeSection();

function closeMenu(event) {
  if (navLinks.classList.contains('open') && !navLinks.contains(event.target) && !hamburger.contains(event.target)) {
    hamburger.click();
  }
}
document.addEventListener('click', closeMenu);
document.addEventListener('focusin', closeMenu);

