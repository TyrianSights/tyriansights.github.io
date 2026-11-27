const concepts = {
  "vision-halo": {
    "name": "Vision Halo",
    "alt": "Vision Halo black wraparound eyewear with Tyrian Purple lenses and a subtle aqua ring detail",
    "description": "A sleek eyewear concept exploring visual guidance through a wraparound silhouette, Tyrian Purple lenses, and a subtle aqua detail.",
    "image": "assets/vision-halo.webp"
  },
  "desk-buddy": {
    "name": "Desk Buddy",
    "alt": "Desk Buddy black desktop puck with a woven top, purple light ring, and small aqua indicator",
    "description": "A compact desktop companion concept with a soft woven top and a gentle ring of light. A quiet presence for a thoughtfully arranged workspace.",
    "image": "assets/desk-buddy.webp"
  },
  "stillpoint": {
    "name": "Stillpoint",
    "alt": "Stillpoint oval black tactile object with a recessed purple center and a brushed metal dial",
    "description": "A palm-sized tactile concept with a smooth oval body, a recessed purple center, and a metal dial. An invitation to pause and reconnect with the moment.",
    "image": "assets/stillpoint.webp"
  },
  "orbit": {
    "name": "Orbit",
    "alt": "Orbit sculptural desk concept with glowing violet spheres and dark wood",
    "description": "A study in circular movement, tactile play, and soft light. Orbit imagines a sculptural desk object for a small moment of focus.",
    "image": "assets/orbit.webp"
  },
  "stillair": {
    "name": "Stillair",
    "alt": "Stillair sculptural black cylinder with a softly illuminated violet window",
    "description": "An exploration of soft light and sculptural form. Stillair imagines a calm presence that changes the feeling of a personal space.",
    "image": "assets/stillair.webp"
  }
};

const menu = document.querySelector('#menu');
const navigation = document.querySelector('#navigation');

document.documentElement.classList.add('js');
if (menu && navigation) {
  menu.hidden = false;
  const closeMenu = () => {
    menu.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('open');
    menu.textContent = 'Menu';
  };
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    navigation.classList.toggle('open', open);
    menu.textContent = open ? 'Close' : 'Menu';
  });
  navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('click', event => {
    if (!menu.contains(event.target) && !navigation.contains(event.target)) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menu.focus();
    }
  });
  window.matchMedia('(min-width: 651px)').addEventListener('change', closeMenu);
}

const filters = [...document.querySelectorAll('[data-filter]')];
const cards = [...document.querySelectorAll('[data-category]')];
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(filter => {
    const selected = filter === button;
    filter.classList.toggle('active', selected);
    filter.setAttribute('aria-pressed', String(selected));
  });
  cards.forEach(card => {
    card.hidden = button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter;
  });
  const status = document.querySelector('#filter-status');
  const count = cards.filter(card => !card.hidden).length;
  if (status) status.textContent = `Showing ${count} ${count === 1 ? 'concept' : 'concepts'}: ${button.textContent.toLowerCase()}.`;
}));

const syncModalState = () => document.body.classList.toggle('modal-open', !!document.querySelector('dialog[open]'));
const openDialog = dialog => {
  if (!dialog || dialog.open) return;
  dialog.showModal();
  syncModalState();
};

document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelectorAll('[data-close]').forEach(button => {
    button.addEventListener('click', () => dialog.close());
  });
  dialog.addEventListener('close', syncModalState);
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) {
      dialog.close();
    }
  });
});

const conceptDialog = document.querySelector('#concept-dialog');
document.querySelectorAll('[data-product]').forEach(button => button.addEventListener('click', () => {
  const concept = concepts[button.dataset.product];
  if (!concept || !conceptDialog) return;
  document.querySelector('#dialog-title').textContent = concept.name;
  document.querySelector('#dialog-description').textContent = concept.description;
  const image = document.querySelector('#dialog-image');
  image.src = concept.image;
  image.alt = concept.alt;
  openDialog(conceptDialog);
}));

const launchDialog = document.querySelector('#launch-dialog');
document.querySelectorAll('[data-buy]').forEach(button => button.addEventListener('click', () => {
  const message = document.querySelector('#launch-product');
  if (message) message.textContent = `You’re viewing the ${button.dataset.buy} concept. Its release date, pricing, and final specifications will be announced. Thank you for your interest.`;
  openDialog(launchDialog);
}));

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
