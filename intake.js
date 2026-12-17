'use strict';
// Configure only after the owner has created and verified a Formspree form.
// Public form endpoint, never a password or API key.
const TRAVEL_INTAKE_ENDPOINT = '';

function initTravelIntake() {
  const form = document.getElementById('travel-intake');
  if (!form) return;
  const online = /^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(TRAVEL_INTAKE_ENDPOINT);
  const button = form.querySelector('.intake-submit');
  const status = document.getElementById('intake-status');
  const ages = form.elements.child_ages;
  const ageField = document.getElementById('intake-ages-field');
  const currentLang = () => document.documentElement.lang === 'en' ? 'en' : 'fr';
  const dict = () => translations[currentLang()];
  function message(key) {
    status.dataset.i18n = key;
    status.textContent = dict()[key];
    status.hidden = false;
  }
  function buttonText(key) {
    button.dataset.i18n = key;
    button.textContent = dict()[key];
  }
  function syncAges() {
    const hasChildren = Number(form.elements.children.value) > 0;
    ageField.hidden = !hasChildren;
    ages.disabled = !hasChildren;
    ages.required = hasChildren;
    if (!hasChildren) ages.value = '';
  }
  form.elements.children.addEventListener('input', syncAges);
  syncAges();
  form.elements.language.value = currentLang() === 'en' ? 'English' : 'French';
  form.classList.toggle('is-online', online);
  buttonText(online ? 'intake_send' : 'intake_prepare');
  // The only network submission is the explicitly configured endpoint.
  // Without an endpoint, compose a draft in the visitor's own mail client.
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!form.reportValidity() || form.elements._gotcha.value) return;
    const data = new FormData(form);
    data.delete('_gotcha');
    const keys = ['first_name','last_name','email','phone','trip_type','destination','dates','duration','adults','children','child_ages','airport','budget','language','details','consent'];
    if (!online) {
      const body = keys.filter(k => data.has(k) && String(data.get(k)).trim()).map(k => {
        const el = form.elements[k];
        const value = el && el.tagName === 'SELECT' ? el.options[el.selectedIndex].textContent : data.get(k);
        return (dict()['intake_' + k] || (k === 'consent' ? (currentLang()==='fr'?'Consentement':'Consent') : k)) + ': ' + value;
      }).join('\n');
      message('intake_email_ready');
      window.location.href = 'mailto:jon@jonathanvoyages.ca?subject=' + encodeURIComponent(dict().intake_subject) + '&body=' + encodeURIComponent(body);
      return;
    }
    button.disabled = true;
    buttonText('intake_sending');
    status.hidden = true;
    try {
      data.set('_subject', dict().intake_subject);
      const response = await fetch(TRAVEL_INTAKE_ENDPOINT, {method:'POST',body:data,headers:{Accept:'application/json'}});
      if (!response.ok) throw new Error('Submission failed');
      form.reset();
      syncAges();
      form.elements.language.value = currentLang() === 'en' ? 'English' : 'French';
      message('intake_success');
    } catch (_) {
      message('intake_error');
    } finally {
      button.disabled = false;
      buttonText('intake_send');
    }
  });
  form.hidden = false;
}
document.addEventListener('DOMContentLoaded', initTravelIntake);
