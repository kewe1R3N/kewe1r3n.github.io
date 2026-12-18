'use strict';
const find = s => document.querySelector(s);
const shot = find('#shot');
const openImage = find('#view-link');
const controls = find('.switches');
const overlay = find('.overlay');
const caption = find('#caption');
const viewer = find('#lightbox');
const buttons = [...controls.querySelectorAll('button')];
const views = {
  arm: [shot.getAttribute('src'), shot.alt, caption.textContent],
  '20': ['assets/mujoco-20.png',
         'Simulation at 20 cm. The rendered wrist image is on the left and the predicted crack mask is on the right.',
         'At 20 cm, the simulated camera sees a wider area around the known crack. The white line shows the predicted mask.'],
  '10': ['assets/mujoco-10.png',
         'Simulation at 10 cm. The rendered wrist image and the predicted mask show the same target at a larger scale.',
         'At 10 cm, the same simulated crack occupies more pixels. The predicted mask alone cannot tell us the crack’s physical width.']
};
function selectView(id) {
  const [src, description, note] = views[id];
  shot.src = src;
  shot.alt = description;
  shot.width = id === 'arm' ? 1600 : 2560;
  shot.height = id === 'arm' ? 900 : 720;
  caption.textContent = note;
  openImage.href = src;
  overlay.hidden = id === 'arm';
  for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.view === id));
}
buttons.forEach(button => button.addEventListener('click', () => selectView(button.dataset.view)));
controls.hidden = false;
openImage.addEventListener('click', event => {
  if (typeof viewer.showModal !== 'function' || event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  find('#large').src = shot.src;
  find('#large').alt = shot.alt;
  find('#large-caption').textContent = shot.alt;
  viewer.showModal();
});
find('#close').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close();
});
