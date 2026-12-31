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

  // These public images are independent of the anonymous booking feed.
  const morePhotos = new Map([
    ['riu-guanacaste', [
      {src: "https://www.riu.com/dam/Ficha-Hotel/Hotel-Riu-Guanacaste/Playa/Guancaste-02-3-hotel-riu-guanacaste.jpg", alt: ["Plage de sable bordée de collines boisées", "Sandy beach framed by wooded hills"], backup: "https://www.riu.com/dam/Ficha-Hotel/Hotel-Riu-Guanacaste/Playa/playa-beach-hotel-riu-guanacaste.jpg", backupAlt: ["Plage et palmiers", "Palm-fringed beach"]},
      {src: "https://www.riu.com/dam/Ficha-Hotel/Hotel-Riu-Guanacaste/Habitaciones/DBSB-hotel-riu-guanacaste.jpg", alt: ["Chambre avec mur à motif tropical", "Guest room with a tropical mural"], backup: "https://www.riu.com/dam/Ficha-Hotel/Hotel-Riu-Guanacaste/Habitaciones/DBSB_2-hotel-riu-guanacaste.jpg", backupAlt: ["Chambre avec coin salon", "Guest room with seating area"], room: true},
      {src: "https://www.riu.com/dam/Ficha-Hotel/Hotel-Riu-Guanacaste/Gastronomia/main-rte-hotel-riu-guanacaste-2.jpg", alt: ["Restaurant ouvert sur les palmiers", "Restaurant overlooking the palms"], backup: "https://www.riu.com/dam/Ficha-Hotel/Hotel-Riu-Guanacaste/Gastronomia/main-rte-hotel-riu-guanacaste.jpg", backupAlt: ["Salle du restaurant principal", "Main restaurant dining room"]}
    ]],
    ['catalonia-riviera-maya', [
      {src: "https://images.cataloniahotels.com/styles/talla_uno/cloud-storage/images/2024-08/highlight-hab-22.jpg.webp", alt: ["Chambre donnant sur les palmiers", "Guest room overlooking the palms"], backup: "https://images.cataloniahotels.com/styles/talla_tres/cloud-storage/images/2025-11/rivieramaya-premium-room-01.jpg.webp", backupAlt: ["Chambre avec balcon", "Guest room with a balcony"], room: true},
      {src: "https://images.cataloniahotels.com/styles/talla_uno/cloud-storage/images/2024-08/highlight-gastro-25.jpg.webp", alt: ["Table de restaurant avec vue sur la mer", "Restaurant table overlooking the sea"], backup: "https://images.cataloniahotels.com/styles/talla_tres/cloud-storage/images/2025-11/rivieramaya-premium-room-04.jpg.webp", backupAlt: ["Balcon avec vue sur la végétation tropicale", "Balcony overlooking tropical greenery"]},
      {src: "https://images.cataloniahotels.com/styles/talla_uno/cloud-storage/images/2024-09/highlight-instalaciones-52.jpg.webp", alt: ["Bassin du spa avec jets d’eau", "Spa pool with water jets"], backup: "https://images.cataloniahotels.com/styles/talla_uno/cloud-storage/images/2024-08/highlight-hotel-25.jpg.webp", backupAlt: ["Passerelle au-dessus de la piscine", "Footbridge over the pool"]}
    ]],
    ['chateau-laurier-quebec', [
      {src: "https://hotelchateaulaurier.com/wp-content/uploads/fly-images/13273/hclq.524b_006-800x600-c.jpg", alt: ["Chambre lumineuse avec coin salon", "Bright room with a sitting area"], backup: "https://hotelchateaulaurier.com/wp-content/uploads/fly-images/11729/tiff_chateau_laurier_2024-674-800x600-c.jpg", backupAlt: ["Chambre et fauteuil près de la fenêtre", "Room with a chair by the window"], room: true},
      {src: "assets/trips/chateau-laurier-quebec-jardin.webp", alt: ["Façade de l’hôtel côté jardin", "Hotel façade seen from the garden"]},
      {src: "https://hotelchateaulaurier.com/wp-content/uploads/fly-images/13250/hclq.702_034-800x600-c.jpg", alt: ["Fauteuils devant le foyer d’une suite", "Armchairs by a suite fireplace"], backup: "https://hotelchateaulaurier.com/wp-content/uploads/fly-images/13473/hclq.701a_019-800x600-c.jpg", backupAlt: ["Coin salon et bureau", "Seating area and desk"], room: true}
    ]],
    ['art-of-animation', [
      {src: "assets/trips/art-of-animation-hall.webp", alt: ["Entrée colorée de l’Animation Hall", "Colourful entrance to Animation Hall"]},
      {src: "assets/trips/art-of-animation-pool.webp", alt: ["Piscine Big Blue Pool", "The Big Blue Pool"]},
      {src: "assets/trips/art-of-animation-cozy-cone.webp", alt: ["Enseigne lumineuse du Cozy Cone Motel le soir", "Cozy Cone Motel sign lit up at night"]}
    ]],
    ['rose-hall-suites', [
      {src: "assets/trips/rose-hall-suites-pool.webp", alt: ["Piscine et bâtiments aux tons corail", "Pool beside coral-coloured buildings"]},
      {src: "assets/trips/rose-hall-suites-sea.webp", alt: ["Pavillon blanc face à la mer", "White gazebo overlooking the sea"]},
      {src: "assets/trips/rose-hall-suites-garden.webp", alt: ["Cour intérieure bordée de palmiers", "Palm-lined courtyard"]}
    ]],
    ['ocean-riviera-paradise', [
      {src: "assets/trips/ocean-riviera-paradise-bar.webp", alt: ["Tabourets immergés au bar de la piscine", "Underwater stools at the swim-up bar"]},
      {src: "assets/trips/ocean-riviera-paradise-garden.webp", alt: ["Jardins éclairés à la tombée de la nuit", "Illuminated resort gardens at night"]},
      {src: "https://pro-static.h10hotels.com/gallery/T4D3/01_ORPHotelAerial1.jpg", alt: ["Vue aérienne de l’Ocean Riviera Paradise", "Aerial view of Ocean Riviera Paradise"], backup: "assets/trips/ocean-riviera-paradise-night.webp", backupAlt: ["Reflet des balcons illuminés dans la piscine", "Illuminated balconies reflected in the pool"]}
    ]],
    ['disney-fantasy', [
      {src: "assets/trips/disney-fantasy-atrium.webp", alt: ["Grand escalier de l’atrium aux tons dorés à bord du Disney Fantasy", "Grand staircase in the golden atrium aboard the Disney Fantasy"]},
      {src: "assets/trips/disney-fantasy-sunrise.webp", alt: ["Lever de soleil à la piscine Satellite Falls du Disney Fantasy", "Sunrise at the Satellite Falls pool on the Disney Fantasy"]},
      {src: "assets/trips/disney-fantasy-night.webp", alt: ["Les lumières du Disney Fantasy se reflètent sur l’eau la nuit", "The lights of the Disney Fantasy reflected on the water at night"]}
    ]],
    ['dreams-macao', [
      {src: "assets/trips/DRMPC-EXT-Beach-Panoramic-3A-CB.webp", alt: ["La plage de Macao et ses palmiers vus du complexe", "Macao Beach and its palm trees viewed from the resort"], full: true},
      {src: "assets/trips/DRMPC-JR-TV-KING-TC.webp", alt: ["Suite junior avec très grand lit et coin salon aux accents turquoise", "Junior suite with a king bed and turquoise accents in the sitting area"], full: true, room: true},
      {src: "assets/trips/DRMPC-EXT-WaterPark-Pano-1A-CB.webp", alt: ["Glissades et rivière tranquille du parc aquatique", "Water slides and lazy river at the water park"], full: true}
    ]],
    ['secrets-aura-cozumel', [
      {src: "assets/trips/SEACZ-EXT-Pier-On-Beach-CP.webp", alt: ["Ponton en bois sur la plage du Secrets Aura Cozumel", "Wooden pier on the beach at Secrets Aura Cozumel"], full: true},
      {src: "assets/trips/SEACZ-JR-STE-PV-KING-CP.webp", alt: ["Suite junior avec très grand lit et terrasse donnant sur les palmiers", "Junior suite with a king bed and a terrace facing palm trees"], full: true, room: true},
      {src: "assets/trips/SEACZ-RES-Windows-01-CP.webp", alt: ["Tables du restaurant Windows avec vue sur la mer", "Tables overlooking the sea at Windows restaurant"], full: true}
    ]],
    ['dreams-tulum', [
      {src: "assets/guides/dreams-tulum-a.webp", alt: ["Les jardins du Dreams Tulum", "Gardens at Dreams Tulum"]},
      {src: "assets/guides/dreams-tulum-h.webp", alt: ["Plage du Dreams Tulum", "Dreams Tulum beach"]}
    ]],
    ['royalton-splash', [
      {src: "assets/guides/royalton-river.webp", alt: ["Rivière du Royalton Splash", "River at Royalton Splash"]},
      {src: "assets/guides/cancun-aerial.webp", alt: ["Vue aérienne de la région de Cancún", "Aerial view of the Cancún area"]}
    ]],
    ['royalton-lucia', [
      {src: "assets/guides/lucia.webp", alt: ["Les Pitons à Sainte-Lucie", "The Pitons in Saint Lucia"]},
      {src: "assets/guides/pitons.webp", alt: ["Paysage de Sainte-Lucie", "Saint Lucia scenery"]}
    ]],
    ['royalton-riviera', [
      {src: "assets/guides/royalton-beach.webp", alt: ["Plage du Royalton Riviera Cancun", "Royalton Riviera Cancun beach"]},
      {src: "assets/guides/royalton-pool.webp", alt: ["Piscine du complexe", "Resort pool"]},
      {src: "assets/guides/royalton-teens.webp", alt: ["Salle de jeux pour ados", "Teen lounge"]}
    ]],
    ['mx-resort', [
      {src: "assets/guides/cancun-aerial.webp", alt: ["Cancún vue du ciel", "Cancún from the air"]},
      {src: "assets/guides/cabo-arch.webp", alt: ["L’arche de Cabo San Lucas", "Cabo San Lucas arch"]}
    ]],
    ['fl-parks', [
      {src: "assets/trips/art-of-animation-hall.webp", alt: ["Animation Hall en Floride", "Animation Hall in Florida"]},
      {src: "assets/trips/art-of-animation-pool.webp", alt: ["Piscine Big Blue Pool", "The Big Blue Pool"]}
    ]],
    ['do-resort', [
      {src: "assets/guides/miches.webp", alt: ["Miches", "Miches"]},
      {src: "assets/guides/punta-cana.webp", alt: ["Punta Cana", "Punta Cana"]}
    ]],
    ['caribbean-resort', [
      {src: "assets/guides/curacao.webp", alt: ["Curaçao", "Curaçao"]},
      {src: "assets/guides/negril.webp", alt: ["Negril, Jamaïque", "Negril, Jamaica"]}
    ]],
    ['eu-tour', [
      {src: "assets/images/budapest.webp", alt: ["Budapest", "Budapest"]},
      {src: "assets/guides/paris.webp", alt: ["Paris", "Paris"]},
      {src: "assets/guides/douro.webp", alt: ["Vallée du Douro", "Douro Valley"]}
    ]]
  ]);
  const portPhotos = new Map([
    ['lookout-cay', {src: "assets/trips/lookout-cay.webp", alt: ["Vue sur la plage depuis une cabane de Serenity Bay à Disney Lookout Cay at Lighthouse Point", "Beach view from a cabana at Serenity Bay, Disney Lookout Cay at Lighthouse Point"]}],
    ['castaway-cay', {src: "assets/trips/castaway-cay.webp", alt: ["Voiles multicolores de catamarans sur la plage de Disney Castaway Cay", "Colourful catamaran sails on the beach at Disney Castaway Cay"]}],
    ['nassau', {src: "assets/trips/nassau.webp", alt: ["La marina Hurricane Hole sur Paradise Island, de l’autre côté du port de Nassau", "Hurricane Hole Marina on Paradise Island, across Nassau Harbour"]}],
    ['port-canaveral', {src: "assets/trips/port-canaveral.webp", alt: ["La plage de Cape Canaveral, près de Port Canaveral", "Cape Canaveral beach near Port Canaveral, Florida"]}],
    ['fort-lauderdale', {src: "assets/trips/fort-lauderdale.webp", alt: ["La côte de Fort Lauderdale vue de Port Everglades", "The Fort Lauderdale coastline seen from Port Everglades"]}]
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
    booked_room: 'Exemple de chambre',
    booked_prev: 'Photo précédente',
    booked_next: 'Photo suivante',
    booked_label: 'Idées de voyage',
    booked_view: 'Voir les autres réservations récentes',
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
    booked_room: 'Sample room',
    booked_prev: 'Previous photo',
    booked_next: 'Next photo',
    booked_label: 'Travel ideas',
    booked_view: 'See more recent bookings',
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

  // Keep the supplier link separate from the controls. Only load additional
  // views on demand, so opening the gallery doesn't fetch every full-size photo.
  function photoGallery(body, key, nights, route, id) {
    const resort = resorts.get(key);
    const theme = themes.get(key);
    const name = resort?.name || ships.get(key);
    const cover = resort?.image || (theme ? 'assets/' + theme[0] + '.webp'
      : shipPhotos.get(key) || 'assets/images/ship.webp');
    const main = name ? [name, name] : theme.slice(1, 3);
    const slides = [{src:cover, alt:main, backup:resort?.fallback}, ...(morePhotos.get(key) || []).map(view => ({...view}))];
    // Only show ports actually visited, once each, in sailing order.
    if (route) {
      for (const stop of new Set(route)) {
        if (portPhotos.has(stop)) slides.push({...portPhotos.get(stop), stop});
      }
    }

    const frame = document.createElement('div');
    frame.className = 'booked-photo';
    frame.setAttribute('role', 'group');
    const groupKey = 'booked_photos_' + key;
    translations.fr[groupKey] = 'Photos · ' + main[0];
    translations.en[groupKey] = 'Photos · ' + main[1];
    function aria(node, token) {
      node.dataset.i18nAria = token;
      node.setAttribute('aria-label', translations[document.documentElement.lang === 'en' ? 'en' : 'fr'][token]);
    }
    aria(frame, groupKey);
    const stage = body.cloneNode(false);
    stage.className = 'photo-stage';
    if (stage.tagName === 'A') stage.tabIndex = -1;
    stage.draggable = false;
    frame.append(stage);
    if (nights) {
      const count = label('span', 'booked_nights_' + nights,
        nights + (nights === 1 ? ' nuit' : ' nuits'),
        nights + (nights === 1 ? ' night' : ' nights'));
      count.className = 'nights';
      frame.append(count);
    }

    const controls = document.createElement('div');
    controls.className = 'photo-controls';
    const caption = document.createElement('span');
    caption.className = 'photo-caption';
    caption.setAttribute('aria-hidden', 'true');
    const dots = document.createElement('span');
    dots.className = 'photo-dots';
    dots.setAttribute('aria-hidden', 'true');
    const status = document.createElement('span');
    status.className = 'sr';
    status.setAttribute('role', 'status');
    status.setAttribute('aria-atomic', 'true');
    frame.append(controls, status);

    let current = 0;
    let visible;
    let browsing = false;
    function show() {
      controls.hidden = slides.length < 2;
      if (!slides.length) {
        frame.classList.remove('loading-photo');
        stage.replaceChildren(label('span', 'booked_unavailable', 'Photos indisponibles', 'Photos unavailable'));
        return;
      }
      const slide = slides[current];
      const img = slide.img;
      if (!img.src) img.src = slide.src;
      const pending = !img.complete || !img.naturalWidth;
      frame.classList.toggle('loading-photo', pending);
      if (pending) return;
      if (visible && visible !== img) visible.hidden = true;
      visible = img;
      img.hidden = false;
      const place = slide.stop;
      caption.hidden = !route && !slide.room;
      if (slide.room) showText(caption, 'booked_room');
      else if (place) showText(caption, 'booked_stop_' + place);
      else {
        delete caption.dataset.i18n;
        caption.textContent = route ? name : '';
      }
      dots.replaceChildren(...slides.map((entry, i) => {
        const dot = document.createElement('i');
        if (i === current) dot.className = 'selected';
        return dot;
      }));
      const token = 'booked_photo_status_' + id;
      translations.fr[token] = 'Photo ' + (current + 1) + ' sur ' + slides.length + ' · ' + slide.alt[0];
      translations.en[token] = 'Photo ' + (current + 1) + ' of ' + slides.length + ' · ' + slide.alt[1];
      showText(status, token);
      if (browsing) preloadNext();
    }
    function move(step) {
      if (slides.length < 2) return;
      browsing = true;
      current = (current + step + slides.length) % slides.length;
      show();
    }
    for (const step of [-1, 1]) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = step < 0 ? 'photo-prev' : 'photo-next';
      aria(button, step < 0 ? 'booked_prev' : 'booked_next');
      button.addEventListener('click', () => move(step));
      controls.append(button);
    }
    controls.append(caption, dots);
    frame.addEventListener('keydown', event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    });

    // Preserve vertical page scrolling and prevent a swipe from opening the hotel.
    let start;
    let swiped = false;
    stage.addEventListener('pointerdown', event => {
      swiped = false;
      if (!event.isPrimary || event.button !== 0 || slides.length < 2) return;
      start = event;
      stage.setPointerCapture(event.pointerId);
    });
    stage.addEventListener('pointercancel', () => { start = null; });
    stage.addEventListener('pointerup', event => {
      if (start?.pointerId !== event.pointerId) return;
      const dx = event.clientX - start.clientX;
      const dy = event.clientY - start.clientY;
      start = null;
      swiped = Math.abs(dx) > Math.max(32, Math.abs(dy) * 1.25);
      if (swiped) move(dx < 0 ? 1 : -1);
    });
    stage.addEventListener('click', event => {
      if (swiped && event.detail) event.preventDefault();
      swiped = false;
    });
    slides.forEach((slide, i) => {
      const img = document.createElement('img');
      slide.img = img;
      img.hidden = i !== 0;
      if (slide.full) img.className = 'full-photo';
      img.loading = i ? 'eager' : 'lazy';
      img.decoding = i ? 'sync' : 'async';
      img.referrerPolicy = 'no-referrer';
      img.draggable = false;
      const token = 'booked_photo_' + id + '_' + i;
      function setAlt(alt) {
        translations.fr[token] = alt[0];
        translations.en[token] = alt[1];
        img.dataset.i18nAlt = token;
        img.alt = alt[document.documentElement.lang === 'en' ? 1 : 0];
      }
      setAlt(slide.alt);
      img.addEventListener('load', () => {
        if (slides[current] === slide) show();
      });
      img.addEventListener('error', () => {
        if (slide.backup) {
          if (slide.backup.endsWith('catalonia-dusk.jpg')) img.className = 'full-photo';
          slide.alt = slide.backupAlt || main;
          setAlt(slide.alt);
          img.src = slide.backup;
          slide.backup = null;
          return;
        }
        const index = slides.indexOf(slide);
        slides.splice(index, 1);
        img.remove();
        if (index < current) current--;
        if (current >= slides.length) current = 0;
        show();
      });
      stage.append(img);
    });
    function preloadNext() {
      if (slides.length < 2 || navigator.connection?.saveData) return;
      const next = slides[(current + 1) % slides.length];
      if (!next.img.src) next.img.src = next.src;
    }
    frame.addEventListener('pointerenter', preloadNext);
    frame.addEventListener('focusin', preloadNext);
    show();
    return frame;
  }

  function card([key, nights, route], id) {
    const resort = resorts.get(key);
    const li = document.createElement('li');
    const body = document.createElement(resort || route ? 'a' : 'div');
    li.append(body);
    if (themes.has(key)) {
      const [, fr, en, typeFr, typeEn] = themes.get(key);
      body.append(label('p', 'booked_type_' + key, typeFr, typeEn),
        label(heading, 'booked_place_' + key, fr, en),
        label('small', 'booked_example', 'Photo à titre illustratif', 'Illustrative photo'));
    } else if (route) {
      li.dataset.ship = key;
      cruiseCard(li, body, key, route, id);
    } else {
      body.dataset.resort = key;
      body.target = '_blank';
      body.rel = 'noopener noreferrer';
      const title = document.createElement(heading);
      title.textContent = resort.name;
      const hint = label('span', 'booked_external', 'Site de l’hôtel, nouvel onglet', 'Resort website, opens in a new tab');
      hint.className = 'sr';
      body.append(label('p', 'booked_place_' + key, ...resort.place), title,
        label('small', 'booked_type_' + key, ...resort.type), hint);
    }
    li.prepend(photoGallery(body, key, nights, route, id));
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
