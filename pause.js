/* "Try one pause": the page does to you what the app does. */
const SECONDS = 8;
const dialog = document.getElementById('pause');
const part = name => dialog.querySelector(`[data-part="${name}"]`);
let timer;

/* Real questions from the app, picked by the visitor's own clock, as Pause does. */
function questionForNow(hour = new Date().getHours()) {
  if (hour >= 23 || hour < 5) return 'It’s late. Will this help you sleep?';
  if (hour < 9) return 'How about a slow minute before the feed?';
  if (hour < 12) return 'What were you in the middle of?';
  if (hour < 14) return 'Lunchtime. Eat without the feed?';
  if (hour < 17) return 'A five-minute walk beats a fifty-minute scroll.';
  if (hour < 21) return 'Is this unwinding, or zoning out?';
  return 'Winding down, or winding up?';
}

function show(step) {
  dialog.dataset.step = step;
  drawBlob(part('blob'), step === 'done' ? 'sage' : 'peach', step === 'done' ? 'happy' : 'calm');
}

function breathe() {
  let left = SECONDS;
  const tick = () => {
    const isIn = left > SECONDS / 2;
    part('title').textContent = isIn ? 'Breathe in' : 'Breathe out';
    part('hint').textContent = isIn ? 'Slowly, through your nose.' : 'Let it go.';
    part('count').textContent = left;
    if (left-- === 0) {
      clearInterval(timer);
      ask();
    }
  };
  show('breathe');
  part('question').textContent = questionForNow();
  tick();
  timer = setInterval(tick, 1000);
}

function ask() {
  show('ask');
  part('title').textContent = 'Still want to scroll?';
  part('hint').textContent = 'In the app, you can also pick how long to open it for.';
  part('no').focus();
}

function done() {
  show('done');
  part('title').textContent = 'Good call.';
  part('hint').textContent = 'That’s all Pause does. It asks before your thumb decides.';
  part('get').focus();
}

document.getElementById('try').addEventListener('click', () => {
  dialog.showModal();
  breathe();
});
part('no').addEventListener('click', done);
part('yes').addEventListener('click', () => {
  dialog.close();
  document.getElementById('how').scrollIntoView();
});
part('close').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => clearInterval(timer));
