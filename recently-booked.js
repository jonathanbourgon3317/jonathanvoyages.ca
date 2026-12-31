'use strict';

(() => {
  // Each entry supplies its own public names, links and photo. Never read these
  // from booking records. General travel ideas use a separate photo catalog.
  const allIn = ['Séjour tout inclus', 'All-inclusive stay'];
  const mexico = ['Mexique', 'Mexico'];
  const royalton = 'https://www.royaltonresorts.com/resorts/';
  const resorts = new Map([
    ['catalonia-riviera-maya', {
      name: 'Catalonia Riviera Maya Resort & Spa', place: mexico, type: allIn,
      image: 'https://images.cataloniahotels.com/styles/talla_uno/cloud-storage/images/2024-09/hero-18.jpg.webp',
      fallback: 'assets/guides/catalonia-dusk.jpg',
      url: lang => 'https://www.cataloniahotels.com/' + lang + '/hotel/catalonia-riviera-maya'
    }],
    ['art-of-animation', {
      name: 'Disney’s Art of Animation Resort', place: ['Floride', 'Florida'],
      type: ['Parcs thématiques', 'Theme parks'], image: 'assets/guides/art-of-animation.webp',
      url: lang => 'https://disneyworld.disney.go.com/' + (lang === 'fr' ? 'fr-ca' : 'en_CA') + '/resorts/art-of-animation-resort/'
    }],
    ['dreams-macao', {
      name: 'Dreams Macao Beach Punta Cana', place: ['République dominicaine', 'Dominican Republic'],
      type: allIn, image: 'assets/guides/dreams-macao.webp',
      url: lang => 'https://www.hyatt.com/dreams/' + (lang === 'fr' ? 'fr-FR' : 'en-US') + '/drmpc-dreams-macao-punta-cana'
    }],
    ['dreams-tulum', {
      name: 'Dreams Tulum Resort & Spa', place: mexico, type: allIn, image: 'assets/guides/dreams-tulum-c.webp',
      url: lang => 'https://www.hyatt.com/dreams/' + (lang === 'fr' ? 'fr-FR' : 'en-US') + '/dretu-dreams-tulum'
    }],
    ['royalton-splash', {
      name: 'Royalton Splash Riviera Cancun', place: mexico, type: allIn,
      image: 'assets/guides/royalton-splash.webp', url: () => royalton + 'splash-riviera-cancun'
    }],
    ['royalton-lucia', {
      name: 'Royalton Saint Lucia', place: ['Sainte-Lucie', 'Saint Lucia'], type: allIn,
      image: 'assets/guides/royalton-lucia.webp', url: () => royalton + 'st-lucia'
    }],
    ['royalton-riviera', {
      name: 'Royalton Riviera Cancun', place: mexico, type: allIn,
      image: 'assets/guides/royalton-riviera.webp', url: () => royalton + 'riviera-cancun'
    }]
  ]);
  const themes = new Map([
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
    booked_note: 'Quelques voyages que j’ai réservés pour mes clients.'
  });
  Object.assign(translations.en, {
    booked_label: 'Travel ideas',
    booked_title: 'Recently booked',
    booked_action: 'Plan a similar trip',
    booked_note: 'A few trips I’ve booked for my clients.'
  });

  function valid(data) {
    if (!data || Object.keys(data).sort().join(',') !== 'trips,week') return false;
    const {week, trips} = data;
    if (typeof week !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(week)) return false;
    const batch = new Date(week + 'T00:00:00Z');
    if (batch.getUTCDay() !== 1 || batch.toISOString().slice(0,10) !== week) return false;
    // A missed refresh must not leave old reservations on the site indefinitely.
    expires = batch.getTime() + 15 * day;
    return Date.now() >= batch.getTime() && Date.now() < expires &&
      Array.isArray(trips) && trips.length <= 3 && trips.every(entry => {
        if (!Array.isArray(entry) || entry.length !== 2) return false;
        const [key, nights] = entry;
        if (themes.has(key)) return nights === null;
        return resorts.has(key) && Number.isInteger(nights) && nights >= 1 && nights <= 21;
      }) && new Map(trips).size === trips.length;
  }

  function label(tag, key, fr, en) {
    const el = document.createElement(tag);
    translations.fr[key] = fr;
    translations.en[key] = en;
    el.dataset.i18n = key;
    el.textContent = document.documentElement.lang === 'en' ? en : fr;
    return el;
  }

  function card(key, nights) {
    const resort = resorts.get(key);
    const li = document.createElement('li');
    const body = document.createElement(resort ? 'a' : 'div');
    const frame = document.createElement('div');
    frame.className = 'booked-photo';
    const photo = document.createElement('img');
    photo.loading = 'lazy';
    photo.decoding = 'async';
    photo.referrerPolicy = 'no-referrer';
    photo.alt = '';
    frame.append(photo);
    body.append(frame);
    li.append(body);

    if (!resort) {
      const [path, fr, en, typeFr, typeEn] = themes.get(key);
      photo.src = 'assets/' + path + '.webp';
      body.append(label('p', 'booked_type_' + key, typeFr, typeEn),
        label('h3', 'booked_place_' + key, fr, en),
        label('small', 'booked_example', 'Photo à titre illustratif', 'Illustrative photo'));
      return li;
    }

    body.dataset.resort = key;
    body.target = '_blank';
    body.rel = 'noopener noreferrer';
    if (resort.fallback) {
      photo.addEventListener('error', () => {
        frame.classList.add('full-photo');
        photo.src = resort.fallback;
      }, {once:true});
    }
    photo.src = resort.image;
    const count = label('span', 'booked_nights_' + key,
      nights + (nights === 1 ? ' nuit' : ' nuits'),
      nights + (nights === 1 ? ' night' : ' nights'));
    count.className = 'nights';
    frame.append(count);
    const title = document.createElement('h3');
    title.textContent = resort.name;
    const hint = label('span', 'booked_external', 'Site de l’hôtel, nouvel onglet', 'Resort website, opens in a new tab');
    hint.className = 'sr';
    body.append(label('p', 'booked_place_' + key, ...resort.place), title,
      label('small', 'booked_type_' + key, ...resort.type), hint);
    return li;
  }

  function syncLinks() {
    list.querySelectorAll('a[data-resort]').forEach(link => {
      link.href = resorts.get(link.dataset.resort).url(document.documentElement.lang === 'en' ? 'en' : 'fr');
    });
  }
  new MutationObserver(syncLinks).observe(document.documentElement, {attributeFilter:['lang']});

  async function display() {
    try {
      const res = await fetch('recently-booked.json?v=2', {
        cache:'no-store', credentials:'omit', mode:'same-origin', redirect:'error', referrerPolicy:'no-referrer'
      });
      if (!res.ok) return;
      const data = await res.json();
      if (!valid(data) || !data.trips.length) return;
      // Catalog order prevents inference of booking order or popularity.
      const trips = new Map(data.trips);
      const cards = [...resorts.keys(), ...themes.keys()]
        .filter(key => trips.has(key)).map(key => card(key, trips.get(key)));
      list.replaceChildren(...cards);
      syncLinks();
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
