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

// Contact form. Preview only: nothing is sent until a form key is added.
const form = document.getElementById('contactForm');
if (form) {
  const showRole = () => {
    form.querySelectorAll('[data-role]').forEach((field) => {
      field.hidden = field.dataset.role !== form.elements.role.value;
      field.querySelector('input').disabled = field.hidden;
    });
  };
  form.addEventListener('change', (e) => { if (e.target.name === 'role') showRole(); });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (form.reportValidity()) document.getElementById('formStatus').textContent = 'This is a preview, so nothing was sent.';
  });
  showRole();
}
