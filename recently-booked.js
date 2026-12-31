'use strict';

(() => {
  // This catalog is the only source of public captions and image paths.
  // The public feed contains a batch week and a set of theme codes only.
  const catalog = new Map([
    ['mx-resort', ['guides/cancun', 'Mexique', 'Mexico', 'Séjour tout inclus', 'All-inclusive stay']],
    ['fl-parks', ['images/fireworks', 'Floride', 'Florida', 'Parcs thématiques', 'Theme parks']],
    ['do-resort', ['guides/bavaro', 'République dominicaine', 'Dominican Republic', 'Vacances à la plage', 'Beach getaway']],
    ['caribbean-resort', ['guides/pitons', 'Caraïbes', 'Caribbean', 'Séjour tout inclus', 'All-inclusive stay']],
    ['caribbean-cruise', ['images/ship', 'Caraïbes', 'Caribbean', 'Croisière en mer', 'Ocean cruise']],
    ['alaska-cruise', ['guides/juneau', 'Alaska', 'Alaska', 'Croisière en mer', 'Ocean cruise']],
    ['med-cruise', ['images/alghero', 'Méditerranée', 'Mediterranean', 'Croisière en mer', 'Ocean cruise']],
    ['eu-river', ['images/danube', 'Europe', 'Europe', 'Croisière fluviale', 'River cruise']],
    ['eu-tour', ['images/positano', 'Europe', 'Europe', 'Circuit découverte', 'Touring holiday']]
  ]);
  const section = document.getElementById('recently-booked');
  const list = section.querySelector('ul');
  const day = 86400000;
  let expires = 0;

  Object.assign(translations.fr, {
    booked_label: 'Idées de voyage',
    booked_title: 'Réservations récentes',
    booked_action: 'Planifier un voyage semblable',
    booked_note: 'Aperçu des voyages de mes clients, regroupés par destination et type de séjour. Photos à titre illustratif.'
  });
  Object.assign(translations.en, {
    booked_label: 'Travel ideas',
    booked_title: 'Recently booked',
    booked_action: 'Plan a similar trip',
    booked_note: 'A selection of my clients’ trips, grouped by destination and vacation type. Photos are illustrative.'
  });

  function valid(data) {
    if (!data || Object.keys(data).sort().join(',') !== 'themes,week') return false;
    const {week, themes} = data;
    if (typeof week !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(week)) return false;
    const batch = new Date(week + 'T00:00:00Z');
    if (batch.getUTCDay() !== 1 || batch.toISOString().slice(0,10) !== week) return false;
    // A missed refresh must not leave old reservations on the site indefinitely.
    expires = batch.getTime() + 15 * day;
    return Date.now() >= batch.getTime() && Date.now() < expires &&
      Array.isArray(themes) && themes.length <= 3 && new Set(themes).size === themes.length &&
      themes.every(key => catalog.has(key));
  }

  function label(tag, key, fr, en) {
    const el = document.createElement(tag);
    translations.fr[key] = fr;
    translations.en[key] = en;
    el.dataset.i18n = key;
    el.textContent = document.documentElement.lang === 'en' ? en : fr;
    return el;
  }

  function card(key) {
    const [path, fr, en, typeFr, typeEn] = catalog.get(key);
    const li = document.createElement('li');
    const photo = document.createElement('img');
    photo.loading = 'lazy';
    photo.decoding = 'async';
    photo.alt = '';
    photo.src = 'assets/' + path + '.webp';
    const text = document.createElement('div');
    text.append(label('p', 'booked_type_' + key, typeFr, typeEn),
      label('h3', 'booked_place_' + key, fr, en));
    li.append(photo, text);
    return li;
  }

  async function display() {
    try {
      const res = await fetch('recently-booked.json', {
        cache:'no-store', credentials:'omit', mode:'same-origin', redirect:'error', referrerPolicy:'no-referrer'
      });
      if (!res.ok) return;
      const data = await res.json();
      if (!valid(data) || !data.themes.length) return;
      // Catalog order prevents inference of booking order or popularity.
      const cards = Array.from(catalog.keys()).filter(key => data.themes.includes(key)).map(card);
      list.replaceChildren(...cards);
      section.hidden = false;
      if (location.hash === '#' + section.id) section.scrollIntoView({behavior:'instant'});
    } catch {
      section.hidden = true;
    }
  }

  window.addEventListener('pageshow', event => {
    if (event.persisted) {
      section.hidden = true;
      display();
    }
  });
  document.addEventListener('visibilitychange', () => {
    if (expires && Date.now() >= expires) section.hidden = true;
  });
  document.addEventListener('DOMContentLoaded', display);
})();
