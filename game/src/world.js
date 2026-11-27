// World state and simulation: the turkey, the chasing farmer, obstacles and corn.
const OBSTACLE_KINDS = ['oven', 'knife', 'fence'];

function newRun(rng) {
  return {
    mode: 'title',
    time: 0,
    distance: 0,
    score: 0,
    lives: CONFIG.startLives,
    speed: CONFIG.baseSpeed,
    turkey: { x: 210, y: CONFIG.groundY, vy: 0, ducking: false, runPhase: 0, hurtTimer: 0 },
    farmerGap: CONFIG.farmerStartGap,
    obstacles: [],
    corn: [],
    spawnTimer: 0.9,
    cornTimer: 1.4,
    scroll: 0,
    endReason: '',
    rng,
  };
}

function turkeyBox(t) {
  const h = t.ducking ? 34 : 58;
  return { x: t.x - 26, y: t.y - h, w: 56, h };
}

function obstacleBox(o) {
  if (o.kind === 'knife') return { x: o.x - 30, y: o.y - 8, w: 60, h: 16 };
  if (o.kind === 'oven') return { x: o.x - 34, y: CONFIG.groundY - 72, w: 68, h: 72 };
  return { x: o.x - 30, y: CONFIG.groundY - 46, w: 60, h: 46 };
}

function overlaps(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

function spawnObstacle(run) {
  const kind = run.rng.pick(OBSTACLE_KINDS);
  const o = { kind, x: CONFIG.width + 80, y: CONFIG.groundY, passed: false };
  if (kind === 'knife') o.y = CONFIG.groundY - 64;
  run.obstacles.push(o);
}

function spawnCorn(run) {
  const high = run.rng.next() < 0.4;
  run.corn.push({ x: CONFIG.width + 60, y: CONFIG.groundY - (high ? 120 : 46), taken: false, spin: run.rng.range(0, 6) });
}

function hurtTurkey(run) {
  run.lives -= 1;
  run.turkey.hurtTimer = 0.9;
  run.farmerGap -= CONFIG.farmerHitGain;
  if (run.lives <= 0 || run.farmerGap <= 30) {
    run.mode = 'end';
    run.endReason = 'caught';
  }
}

function updateRun(run, dt) {
  if (run.mode !== 'play') return;
  run.time += dt;
  run.speed = Math.min(CONFIG.maxSpeed, CONFIG.baseSpeed + run.distance * CONFIG.speedRamp);
  const meters = (run.speed * dt) / 26;
  run.distance += meters;
  run.score += meters * CONFIG.meterScore;
  run.scroll += run.speed * dt;

  const t = run.turkey;
  t.ducking = Input.duckHeld && t.y >= CONFIG.groundY;
  if (Input.takeJump() && t.y >= CONFIG.groundY) t.vy = CONFIG.jumpVelocity;
  t.vy += CONFIG.gravity * dt;
  t.y += t.vy * dt;
  if (t.y > CONFIG.groundY) { t.y = CONFIG.groundY; t.vy = 0; }
  t.runPhase += dt * (run.speed / 34);
  if (t.hurtTimer > 0) t.hurtTimer -= dt;

  run.farmerGap = Math.min(CONFIG.farmerStartGap + 60, run.farmerGap + CONFIG.farmerRecoverPerSec * dt);

  run.spawnTimer -= dt;
  if (run.spawnTimer <= 0) {
    spawnObstacle(run);
    run.spawnTimer = run.rng.range(CONFIG.spawnMinGap, CONFIG.spawnMaxGap) * (CONFIG.baseSpeed / run.speed);
  }
  run.cornTimer -= dt;
  if (run.cornTimer <= 0) {
    spawnCorn(run);
    run.cornTimer = run.rng.range(1.1, 2.2);
  }

  const box = turkeyBox(t);
  for (const o of run.obstacles) {
    o.x -= run.speed * dt;
    if (!o.passed && o.x < t.x - 40) { o.passed = true; run.score += 10; }
    if (t.hurtTimer <= 0 && overlaps(box, obstacleBox(o))) hurtTurkey(run);
  }
  run.obstacles = run.obstacles.filter((o) => o.x > -120);

  for (const c of run.corn) {
    c.x -= run.speed * dt;
    c.spin += dt * 4;
    if (!c.taken && overlaps(box, { x: c.x - 14, y: c.y - 18, w: 28, h: 36 })) {
      c.taken = true;
      run.score += CONFIG.cornScore;
    }
  }
  run.corn = run.corn.filter((c) => !c.taken && c.x > -60);

  if (run.distance >= CONFIG.escapeDistance) {
    run.mode = 'end';
    run.endReason = 'escaped';
  }
}
