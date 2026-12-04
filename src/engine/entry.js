// Starts the interactive layer once the page has painted (on idle), or right away on the first interaction.
let done = false;
function start() {
  if (done) return;
  done = true;
  evs.forEach(e => removeEventListener(e, start));
  import('./core').then(m => m.start());
}
const evs = ['pointerdown', 'keydown', 'wheel', 'touchstart'];
evs.forEach(e => addEventListener(e, start, { once: true, passive: true }));
const later = () => (window.requestIdleCallback ? requestIdleCallback(start, { timeout: 1200 }) : setTimeout(start, 200));
if (document.readyState === 'complete') later();
else addEventListener('load', later, { once: true });
export {};
