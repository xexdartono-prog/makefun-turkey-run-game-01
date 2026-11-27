// Keyboard and mouse input: jump, duck, start and restart signals.
const Input = {
  jumpQueued: false,
  duckHeld: false,
  startQueued: false,
  restartQueued: false,
  attach(canvas) {
    window.addEventListener('keydown', (e) => {
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
        this.jumpQueued = true;
        e.preventDefault();
      }
      if (e.code === 'ArrowDown' || e.code === 'KeyS') this.duckHeld = true;
      if (e.code === 'Enter') this.startQueued = true;
      if (e.code === 'KeyR') this.restartQueued = true;
    });
    window.addEventListener('keyup', (e) => {
      if (e.code === 'ArrowDown' || e.code === 'KeyS') this.duckHeld = false;
    });
    canvas.addEventListener('mousedown', () => {
      this.jumpQueued = true;
      this.startQueued = true;
    });
    canvas.addEventListener('touchstart', (e) => {
      this.jumpQueued = true;
      this.startQueued = true;
      e.preventDefault();
    }, { passive: false });
  },
  takeJump() { const v = this.jumpQueued; this.jumpQueued = false; return v; },
  takeStart() { const v = this.startQueued; this.startQueued = false; return v; },
  takeRestart() { const v = this.restartQueued; this.restartQueued = false; return v; },
};
