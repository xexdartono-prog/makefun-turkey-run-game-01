// Game loop: title, play and end modes with keyboard and mouse control.
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
const seed = Number(params.get('seed') || '7');
const shot = params.get('shot');

let run = newRun(makeRng(seed));
if (shot) applyShot(run, shot);
Input.attach(canvas);

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.033, (now - last) / 1000);
  last = now;

  if (!shot) {
    if (run.mode === 'title' && (Input.takeStart() || Input.takeJump())) {
      run.mode = 'play';
    } else if (run.mode === 'end' && (Input.takeRestart() || Input.takeStart() || Input.takeJump())) {
      run = newRun(makeRng(seed + Math.floor(now) % 100000));
      run.mode = 'play';
    } else {
      Input.takeStart();
      Input.takeRestart();
    }
    updateRun(run, dt);
  }

  drawGame(ctx, run);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
