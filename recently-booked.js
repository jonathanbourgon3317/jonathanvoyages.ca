'use strict';

(() => {
  // Each entry supplies its own public names, links and photo. Never read these
  // from booking records. General travel ideas use a separate photo catalog.
  const allIn = ['Séjour tout inclus', 'All-inclusive stay'];
  const mexico = ['Mexique', 'Mexico'];
  const royalton = 'https://www.royaltonresorts.com/resorts/';
  const resorts = new Map([
    ['riu-guanacaste', {
      name: 'Hotel Riu Guanacaste', place: ['Costa Rica', 'Costa Rica'], type: allIn,
      image: 'https://www.riu.com/dam/Ficha-Hotel/Hotel-Riu-Guanacaste/Hotel/aerea-hotel-riu-guanacaste.jpg',
      fallback: 'https://www.riu.com/dam/Ficha-Hotel/Hotel-Riu-Guanacaste/Hero/slide-riu-guanacaste-2.jpg',
      url: lang => 'https://www.riu.com/' + lang + '/hotel/costa-rica/guanacaste/hotel-riu-guanacaste'
    }],
    ['secrets-aura-cozumel', {
      name: 'Secrets Aura Cozumel', place: mexico, type: allIn,
      image: 'assets/guides/secrets-aura-cozumel.webp',
      url: lang => 'https://www.hyatt.com/secrets/' + (lang === 'fr' ? 'fr-FR' : 'en-US') + '/seacz-secrets-aura-cozumel'
    }],
    ['ocean-riviera-paradise', {
      name: 'Ocean Riviera Paradise', place: mexico, type: allIn,
      image: 'assets/guides/ocean-riviera-paradise.webp',
      url: lang => 'https://www.oceanhotels.com/' + (lang === 'fr' ? 'fr/hotels-riviera-maya' : 'en/riviera-maya-hotels') + '/ocean-riviera-paradise'
    }],
    ['rose-hall-suites', {
      name: 'Iberostar Selection Rose Hall Suites', place: ['Jamaïque', 'Jamaica'], type: allIn,
      image: 'assets/guides/rose-hall-suites.webp',
      url: lang => 'https://www.iberostar.com/' + lang + '/hotels/montego-bay/iberostar-selection-rose-hall-suites/'
    }],
    ['chateau-laurier-quebec', {
      name: 'Hôtel Château Laurier Québec', place: ['Québec', 'Québec City'], type: ['Séjour en ville', 'City break'],
      image: 'assets/guides/chateau-laurier-quebec.webp',
      url: lang => 'https://hotelchateaulaurier.com/' + (lang === 'en' ? 'en/' : '')
    }],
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
    ['eu-tour', ['images/positano', 'Europe', 'Europe', 'Circuit découverte', 'Touring holiday']]
  ]);
  // Only reviewed ship and port codes can appear on cruise cards.
  const ships = new Map([
    ['disney-destiny', 'Disney Destiny'], ['disney-fantasy', 'Disney Fantasy'],
    ['disney-wish', 'Disney Wish'], ['disney-treasure', 'Disney Treasure'],
    ['disney-dream', 'Disney Dream'], ['disney-magic', 'Disney Magic'],
    ['disney-wonder', 'Disney Wonder'], ['disney-adventure', 'Disney Adventure']
  ]);
  const shipPhotos = new Map([
    ['disney-destiny', 'assets/guides/disney-destiny.webp'],
    ['disney-fantasy', 'assets/guides/disney-fantasy.webp']
  ]);
  const ports = new Map([
    ['sea', ['En mer', 'At sea']], ['fort-lauderdale', 'Fort Lauderdale'],
    ['port-canaveral', 'Port Canaveral'], ['lookout-cay', 'Disney Lookout Cay'],
    ['castaway-cay', 'Castaway Cay'], ['nassau', 'Nassau'], ['miami', 'Miami'],
    ['galveston', 'Galveston'], ['cozumel', 'Cozumel'], ['progreso', 'Progreso'],
    ['grand-cayman', ['Grand Caïman', 'Grand Cayman']], ['falmouth', 'Falmouth'],
    ['costa-maya', 'Costa Maya'], ['tortola', 'Tortola'], ['st-thomas', 'St. Thomas'],
    ['st-maarten', ['Saint-Martin', 'St. Maarten']], ['san-juan', 'San Juan'],
    ['antigua', 'Antigua'], ['st-lucia', ['Sainte-Lucie', 'St. Lucia']],
    ['barbados', ['Barbade', 'Barbados']], ['key-west', 'Key West'],
    ['new-orleans', ['La Nouvelle-Orléans', 'New Orleans']], ['vancouver', 'Vancouver'],
    ['glacier', ['Navigation près des glaciers', 'Glacier viewing']],
    ['skagway', 'Skagway'], ['juneau', 'Juneau'], ['ketchikan', 'Ketchikan'],
    ['sitka', 'Sitka'], ['icy-strait-point', 'Icy Strait Point'],
    ['singapore', ['Singapour', 'Singapore']], ['san-diego', 'San Diego'],
    ['cabo', 'Cabo San Lucas'], ['ensenada', 'Ensenada'], ['puerto-vallarta', 'Puerto Vallarta']
  ]);

  function portName(code, language) {
    const name = ports.get(code);
    return typeof name === 'string' ? name : name[language];
  }

  function validTrip(entry) {
    if (!Array.isArray(entry)) return false;
    const [key, nights, route] = entry;
    if (themes.has(key)) return entry.length === 2 && nights === null;
    if (!Number.isInteger(nights) || nights < 1 || nights > 21) return false;
    if (resorts.has(key)) return entry.length === 2;
    return ships.has(key) && entry.length === 3 && Array.isArray(route) &&
      route.length === nights + 1 && route[0] !== 'sea' && route[nights] !== 'sea' &&
      route.every(stop => ports.has(stop));
  }


  const section = document.getElementById('recently-booked');
  const list = section.querySelector('ul');
  const gallery = document.body.classList.contains('booking-page');
  const heading = gallery ? 'h2' : 'h3';
  const filters = section.querySelector('.trip-filters');
  const note = section.querySelector('.caption');
  const day = 86400000;
  let expires = 0;

  Object.assign(translations.fr, {
    booked_label: 'Idées de voyage',
    booked_view: 'Voir tous les voyages',
    booked_meta_title: 'Réservations récentes | Jonathan Voyages',
    booked_filter: 'Type de voyage',
    booked_all: 'Tous',
    booked_tours: 'Circuits',
    booked_stays: 'Séjours',
    booked_cruises: 'Croisières',
    booked_loading: 'Chargement des voyages…',
    booked_empty: 'Les voyages ne sont pas disponibles pour le moment. Vous pouvez toujours me parler de votre projet.',
    booked_top: 'Retour en haut',
    booked_credits: 'Certaines photos ont été converties au format WebP et recadrées pour l’affichage. Elles ne représentent aucune offre ni approbation des fournisseurs.',
    booked_title: 'Réservations récentes',
    booked_action: 'Planifier un voyage semblable',
    booked_note: 'Quelques voyages que j’ai réservés pour mes clients.'
  });
  Object.assign(translations.en, {
    booked_label: 'Travel ideas',
    booked_view: 'View all trips',
    booked_meta_title: 'Recently booked | Jonathan Voyages',
    booked_filter: 'Trip type',
    booked_all: 'All',
    booked_tours: 'Tours',
    booked_stays: 'Stays',
    booked_cruises: 'Cruises',
    booked_loading: 'Loading trips…',
    booked_empty: 'Trips are temporarily unavailable. You can still get in touch to plan your trip.',
    booked_top: 'Back to top',
    booked_credits: 'Some photos have been converted to WebP and cropped for display. They do not represent offers or supplier endorsements.',
    booked_title: 'Recently booked',
    booked_action: 'Plan a similar trip',
    booked_note: 'A few trips I’ve booked for my clients.'
  });

  function showText(node, key) {
    node.dataset.i18n = key;
    node.textContent = translations[document.documentElement.lang === 'en' ? 'en' : 'fr'][key];
  }

  function filterTrips(kind) {
    let count = 0;
    for (const item of list.children) {
      item.hidden = kind !== 'all' && item.dataset.kind !== kind;
      if (!item.hidden) count++;
    }
    for (const button of filters.children) {
      button.setAttribute('aria-pressed', String(button.dataset.kind === kind));
    }
    translations.fr.booked_count = count === 1 ? '1 voyage réservé.' : count + ' voyages, les plus récemment réservés en premier.';
    translations.en.booked_count = count === 1 ? '1 booked trip.' : count + ' trips, newest bookings first.';
    showText(note, 'booked_count');
  }

  if (gallery) {
    for (const button of filters.children) {
      button.addEventListener('click', () => filterTrips(button.dataset.kind));
    }
    const description = document.querySelector('meta[name="description"]');
    const french = description.content;
    function localizeDescription() {
      description.content = document.documentElement.lang === 'en'
        ? 'Explore hotels and cruise itineraries recently booked for Jonathan Voyages clients.' : french;
    }
    new MutationObserver(localizeDescription).observe(document.documentElement, {attributeFilter:['lang']});
    function dismissMenu(event) {
      if (navLinks.classList.contains('open') && !navLinks.contains(event.target) && !hamburger.contains(event.target)) {
        hamburger.click();
      }
    }
    document.addEventListener('click', dismissMenu);
    document.addEventListener('focusin', dismissMenu);
  }

  function valid(data) {
    if (!data || Object.keys(data).sort().join(',') !== 'trips,week') return false;
    const {week, trips} = data;
    if (typeof week !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(week)) return false;
    const batch = new Date(week + 'T00:00:00Z');
    if (batch.getUTCDay() !== 1 || batch.toISOString().slice(0,10) !== week) return false;
    // A missed refresh must not leave old reservations on the site indefinitely.
    expires = batch.getTime() + 15 * day;
    return Date.now() >= batch.getTime() && Date.now() < expires &&
      Array.isArray(trips) && trips.length <= 36 && trips.every(validTrip) &&
      new Set(trips.map(entry => JSON.stringify(entry))).size === trips.length;
  }

  function label(tag, key, fr, en) {
    const el = document.createElement(tag);
    translations.fr[key] = fr;
    translations.en[key] = en;
    el.dataset.i18n = key;
    el.textContent = document.documentElement.lang === 'en' ? en : fr;
    return el;
  }

  function cruiseCard(li, body, key, route, id) {
    const title = document.createElement(heading);
    title.textContent = ships.get(key);
    const bahamas = route.slice(1,-1).some(p => p !== 'sea') &&
      route.slice(1,-1).every(p => ['nassau','castaway-cay','lookout-cay','sea'].includes(p));
    const line = bahamas ? 'Disney Cruise Line · Bahamas' : 'Disney Cruise Line';
    const summary = document.createElement('p');
    summary.textContent = line;
    const stops = route.filter(code => code !== 'sea');
    const description = language => stops.map(s => portName(s, language)).join(' → ');
    const path = label('small', 'booked_route_' + id, description(0), description(1));
    path.className = 'route';
    const hint = label('span', 'booked_disney', 'Découvrir Disney Cruise Line', 'Explore Disney Cruise Line');
    hint.className = 'sr';
    body.href = 'disneycruisescanada.html';
    body.append(summary, title, path, hint);
    if (!shipPhotos.has(key)) body.append(label('small', 'booked_example', 'Photo à titre illustratif', 'Illustrative photo'));

    // Native disclosure works with keyboards, touch and screen readers.
    const details = document.createElement('details');
    const days = document.createElement('ol');
    route.forEach((stop, index) => {
      const day = document.createElement('li');
      day.append(label('span', 'booked_day_' + index, 'Jour ' + (index + 1), 'Day ' + (index + 1)),
        label('span', 'booked_stop_' + stop, portName(stop, 0), portName(stop, 1)));
      days.append(day);
    });
    details.append(label('summary', 'booked_itinerary', 'Itinéraire jour par jour', 'Day-by-day itinerary'), days);
    li.append(details);
  }

  function card([key, nights, route], id) {
    const resort = resorts.get(key);
    const li = document.createElement('li');
    const body = document.createElement(resort || route ? 'a' : 'div');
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

    if (themes.has(key)) {
      const [path, fr, en, typeFr, typeEn] = themes.get(key);
      photo.src = 'assets/' + path + '.webp';
      body.append(label('p', 'booked_type_' + key, typeFr, typeEn),
        label(heading, 'booked_place_' + key, fr, en),
        label('small', 'booked_example', 'Photo à titre illustratif', 'Illustrative photo'));
      return li;
    }

    const count = label('span', 'booked_nights_' + nights,
      nights + (nights === 1 ? ' nuit' : ' nuits'),
      nights + (nights === 1 ? ' night' : ' nights'));
    count.className = 'nights';
    frame.append(count);

    if (route) {
      photo.src = shipPhotos.get(key) || 'assets/images/ship.webp';
      li.dataset.ship = key;
      cruiseCard(li, body, key, route, id);
      return li;
    }

    body.dataset.resort = key;
    body.target = '_blank';
    body.rel = 'noopener noreferrer';
    let fallback = resort.fallback;
    photo.addEventListener('error', () => {
      if (fallback) {
        if (key === 'catalonia-riviera-maya') frame.classList.add('full-photo');
        photo.src = fallback;
        fallback = null;
      } else {
        photo.replaceWith(label('span', 'booked_gallery', 'Voir les photos de l’hôtel', 'View hotel photos'));
      }
    });
    photo.src = resort.image;
    const title = document.createElement(heading);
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

  function clearTrips(message = 'booked_empty') {
    list.replaceChildren();
    list.hidden = true;
    if (gallery) {
      filters.hidden = true;
      showText(note, message);
    } else {
      section.hidden = true;
    }
  }

  async function display() {
    try {
      const res = await fetch('recently-booked.json?v=3', {
        cache:'no-store', credentials:'omit', mode:'same-origin', redirect:'error', referrerPolicy:'no-referrer'
      });
      if (!res.ok) return clearTrips();
      const data = await res.json();
      if (!valid(data) || !data.trips.length) return clearTrips();
      // Both views use the same newest-first list, without individual dates.
      const trips = gallery ? data.trips : data.trips.slice(0, 3);
      list.replaceChildren(...trips.map((entry, id) => {
        const item = card(entry, id);
        item.dataset.kind = ships.has(entry[0]) ? 'cruise' : entry[0] === 'eu-tour' ? 'tour' : 'stay';
        return item;
      }));
      if (gallery) {
        const kinds = new Set(Array.from(list.children, item => item.dataset.kind));
        filters.hidden = kinds.size < 2;
        for (const button of filters.children) {
          button.hidden = button.dataset.kind !== 'all' && !kinds.has(button.dataset.kind);
        }
        filterTrips('all');
      } else if (data.trips.length > 1) {
        translations.fr.booked_view = 'Voir les ' + data.trips.length + ' voyages';
        translations.en.booked_view = 'View all ' + data.trips.length + ' trips';
        showText(section.querySelector('[data-i18n="booked_view"]'), 'booked_view');
      }
      syncLinks();
      list.hidden = false;
      section.hidden = false;
      if (location.hash === '#' + section.id) section.scrollIntoView({behavior:'instant'});
    } catch {
      clearTrips();
    }
  }

  window.addEventListener('pageshow', event => {
    if (event.persisted) {
      clearTrips('booked_loading');
      display();
    }
  });
  document.addEventListener('visibilitychange', () => {
    if (expires && Date.now() >= expires) clearTrips();
  });
  document.addEventListener('DOMContentLoaded', display);
})();
