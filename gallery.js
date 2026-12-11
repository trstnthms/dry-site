const gallery = document.querySelector('.preview');
const track = gallery.querySelector('.slides');
const toggle = gallery.querySelector('.gallery-toggle');
const count = track.children.length;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let paused = false, hovered = false, resumeAt = 0;
const current = () => Math.round(track.scrollLeft / track.clientWidth);
toggle.hidden = count < 2;
toggle.addEventListener('click', () => {
  paused = !paused;
  toggle.textContent = paused ? 'Resume slideshow' : 'Pause slideshow';
});
gallery.addEventListener('pointerenter', () => { hovered = matchMedia('(hover: hover)').matches; });
gallery.addEventListener('pointerleave', () => { hovered = false; });
track.addEventListener('pointerdown', () => { resumeAt = Date.now() + 10000; });
setInterval(() => {
  if (count < 2 || paused || reducedMotion.matches || hovered || gallery.querySelector(':focus-visible') || document.hidden || Date.now() < resumeAt) return;
  const bounds = track.getBoundingClientRect();
  if (bounds.bottom <= 0 || bounds.top >= innerHeight) return;
  const next = (current() + 1) % count;
  track.scrollTo({ left: next * track.clientWidth, behavior: next === 0 ? 'instant' : 'smooth' });
}, 5000);
