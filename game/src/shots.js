// Screenshot scenes: deterministic poses for ?shot=start|play|end&seed=N.
function applyShot(run, shot) {
  if (shot === 'start') {
    run.mode = 'title';
    run.distance = 0;
    run.score = 0;
    run.obstacles = [{ kind: 'oven', x: 760, y: CONFIG.groundY, passed: false }];
    run.corn = [{ x: 560, y: CONFIG.groundY - 46, taken: false, spin: 1 }];
  } else if (shot === 'play') {
    run.mode = 'play';
    run.time = 6.4;
    run.distance = 186;
    run.score = 412;
    run.lives = 3;
    run.scroll = 4200;
    run.farmerGap = 150;
    run.turkey.y = CONFIG.groundY - 92;
    run.turkey.vy = -120;
    run.turkey.runPhase = 3.1;
    run.obstacles = [
      { kind: 'oven', x: 430, y: CONFIG.groundY, passed: false },
      { kind: 'knife', x: 700, y: CONFIG.groundY - 64, passed: false },
      { kind: 'fence', x: 930, y: CONFIG.groundY, passed: false },
    ];
    run.corn = [
      { x: 330, y: CONFIG.groundY - 120, taken: false, spin: 2 },
      { x: 560, y: CONFIG.groundY - 46, taken: false, spin: 4 },
      { x: 820, y: CONFIG.groundY - 120, taken: false, spin: 1 },
    ];
  } else if (shot === 'end') {
    run.mode = 'end';
    run.endReason = 'escaped';
    run.distance = CONFIG.escapeDistance;
    run.score = 905;
    run.scroll = 9000;
    run.farmerGap = 260;
    run.obstacles = [{ kind: 'fence', x: 820, y: CONFIG.groundY, passed: true }];
    run.corn = [{ x: 620, y: CONFIG.groundY - 46, taken: false, spin: 3 }];
  }
}
