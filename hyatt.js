'use strict';

(() => {
  const byId = id => document.getElementById(id);
  const query = byId('query');
  const country = byId('destination');
  const brand = byId('brand');
  const guests = byId('guests');
  const count = byId('result-count');
  const clear = byId('clear');
  const batch = 8;
  let limit = batch;

  // Match both languages and tolerate accents, including Zoëtry and Curaçao.
  function normalize(text) {
    return text.toLowerCase().replace(/œ/g, 'oe').normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  }
  const resorts = Array.from(byId('hotel-list').children, el => {
    const {country, brand, guest, city} = el.dataset;
    const name = el.querySelector('.hotel-name').textContent;
    const location = el.querySelector('.hotel-meta span').textContent;
    return {el, country, brand, guest, text: normalize([name, brand, city, country, location].join(' '))};
  });

  function render(start) {
    const english = document.documentElement.lang === 'en';
    const terms = normalize(query.value).split(' ');
    let total = 0;
    let firstNew;
    for (const hotel of resorts) {
      const match = (!country.value || hotel.country === country.value)
        && (!brand.value || hotel.brand === brand.value)
        && (!guests.value || hotel.guest === guests.value)
        && terms.every(term => hotel.text.includes(term));
      hotel.el.hidden = !match || total >= limit;
      if (!match) continue;
      if (total === start) firstNew = hotel.el.querySelector('a');
      total++;
    }
    const visible = Math.min(total, limit);
    const noun = (english ? 'resort' : 'hôtel') + (total > 1 ? 's' : '');
    const amount = visible < total
      ? (english ? visible + ' of ' + total + ' resorts' : visible + ' hôtels sur ' + total)
      : total + ' ' + noun;
    count.textContent = total ? amount : (english ? 'No resorts found' : 'Aucun hôtel trouvé');
    byId('empty').hidden = total !== 0;
    clear.hidden = !(query.value || country.value || brand.value || guests.value);
    byId('more').hidden = total <= limit;
    byId('return-filters').hidden = visible <= batch;
    byId('show-all').hidden = total <= limit + batch;
    if (firstNew) {
      firstNew.focus({preventScroll:true});
      firstNew.scrollIntoView({block:'nearest'});
    }
  }

  function filter() {
    limit = batch;
    render();
  }
  query.addEventListener('input', filter);
  for (const select of [country, brand, guests]) select.addEventListener('change', filter);
  clear.addEventListener('click', () => {
    query.value = country.value = brand.value = guests.value = '';
    filter();
    query.focus();
  });
  function expand(amount) {
    const start = limit;
    limit += amount;
    render(start);
  }
  byId('next-hotels').addEventListener('click', () => expand(batch));
  byId('show-all').addEventListener('click', () => expand(resorts.length));
  new MutationObserver(() => render()).observe(document.documentElement, {attributeFilter:['lang']});
  window.addEventListener('pageshow', () => render());
  render();
  byId('filters').hidden = false;
})();
