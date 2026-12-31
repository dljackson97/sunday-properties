document.documentElement.classList.add('js');

// Week: pick a day and the sun moves with it. It is fully up on Sunday.
const week = document.getElementById('week');
if (week) {
  const tabs = [...week.querySelectorAll('[role="tab"]')];
  const select = (tab, focus) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    week.dataset.day = tab.textContent;
    if (focus) tab.focus();
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', (e) => {
      const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      select(tabs[(next + tabs.length) % tabs.length], true);
    });
  });
  select(tabs[tabs.length - 1]);
}

// Contact form: show the question that fits the person.
const contact = document.getElementById('contactForm');
if (contact) {
  const showRole = () => {
    contact.querySelectorAll('[data-role]').forEach((field) => {
      field.hidden = field.dataset.role !== contact.elements.role.value;
      field.querySelector('input').disabled = field.hidden;
    });
  };
  contact.addEventListener('change', (e) => { if (e.target.name === 'role') showRole(); });
  showRole();
}

// Preview only: nothing is sent until a form key is added.
document.querySelectorAll('.js-form').forEach((form) => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (form.reportValidity()) form.querySelector('.js-status').textContent = 'This is a preview, so nothing was sent.';
  });
});

// Rent estimate offer: appears after a few seconds, stays closed for the visit once dismissed,
// and stays out of the way of the estimate form and, on phones, of the main button.
const offer = document.getElementById('offer');
if (offer) {
  const store = { get: () => { try { return sessionStorage.getItem('offerClosed'); } catch { return null; } },
    set: () => { try { sessionStorage.setItem('offerClosed', '1'); } catch { /* storage is blocked */ } } };
  let ready = false;
  let closed = Boolean(store.get());
  const estimate = document.getElementById('estimate');
  const mainButton = document.querySelector('main .actions');
  const phone = window.matchMedia('(max-width: 560px)');
  const onScreen = (el) => { const box = el.getBoundingClientRect(); return box.top < window.innerHeight && box.bottom > 0; };
  const update = () => {
    offer.hidden = !ready || closed || Boolean(estimate && onScreen(estimate)) || (phone.matches && onScreen(mainButton));
  };
  const close = () => { closed = true; store.set(); update(); };
  offer.querySelector('.offer__close').addEventListener('click', close);
  offer.querySelector('.button').addEventListener('click', close);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !offer.hidden) close(); });
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  setTimeout(() => { ready = true; update(); }, 4000);
}
