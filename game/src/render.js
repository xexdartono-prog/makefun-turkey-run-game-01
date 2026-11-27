// Canvas rendering: autumn barnyard, turkey, farmer, hazards, corn and HUD.
function drawBackground(ctx, run) {
  const sky = ctx.createLinearGradient(0, 0, 0, CONFIG.height);
  sky.addColorStop(0, '#f9d976');
  sky.addColorStop(0.55, '#f7b267');
  sky.addColorStop(1, '#e07a4f');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, CONFIG.width, CONFIG.height);

  ctx.fillStyle = '#fff3b0';
  ctx.beginPath();
  ctx.arc(880, 96, 46, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(146,64,14,0.35)';
  for (let i = 0; i < 5; i++) {
    const hx = ((i * 280 - (run.scroll * 0.25) % 280) + CONFIG.width) % (CONFIG.width + 280) - 140;
    ctx.beginPath();
    ctx.ellipse(hx, CONFIG.groundY + 6, 190, 74, 0, Math.PI, 0);
    ctx.fill();
  }

  const barnX = CONFIG.width - ((run.scroll * 0.4) % (CONFIG.width + 320)) + 60;
  ctx.fillStyle = '#a63d2a';
  ctx.fillRect(barnX, CONFIG.groundY - 128, 150, 128);
  ctx.fillStyle = '#7c2d1e';
  ctx.beginPath();
  ctx.moveTo(barnX - 12, CONFIG.groundY - 128);
  ctx.lineTo(barnX + 75, CONFIG.groundY - 182);
  ctx.lineTo(barnX + 162, CONFIG.groundY - 128);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#f3d9b0';
  ctx.fillRect(barnX + 52, CONFIG.groundY - 74, 46, 74);

  ctx.fillStyle = '#8a5a2b';
  ctx.fillRect(0, CONFIG.groundY, CONFIG.width, CONFIG.height - CONFIG.groundY);
  ctx.fillStyle = '#a06a33';
  ctx.fillRect(0, CONFIG.groundY, CONFIG.width, 10);
  ctx.fillStyle = 'rgba(60,35,10,0.35)';
  for (let i = 0; i < 14; i++) {
    const gx = ((i * 90 - run.scroll % 90) + CONFIG.width) % CONFIG.width;
    ctx.fillRect(gx, CONFIG.groundY + 26 + (i % 3) * 22, 34, 5);
  }
}

function drawTurkey(ctx, t, time) {
  const hurt = t.hurtTimer > 0 && Math.floor(time * 14) % 2 === 0;
  const bob = t.y >= CONFIG.groundY ? Math.abs(Math.sin(t.runPhase)) * 4 : 0;
  const baseY = t.y - bob;
  ctx.save();
  ctx.translate(t.x, baseY);
  if (hurt) ctx.globalAlpha = 0.45;

  const featherColors = ['#b5522d', '#d97b36', '#8c3b1f', '#e8a04c', '#a34a24'];
  for (let i = 0; i < 5; i++) {
    const a = -0.9 + i * 0.34;
    ctx.save();
    ctx.rotate(a);
    ctx.fillStyle = featherColors[i];
    ctx.beginPath();
    ctx.ellipse(-30, -26, 12, 34, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  ctx.fillStyle = '#7a4a21';
  ctx.beginPath();
  ctx.ellipse(0, -26, 34, t.ducking ? 18 : 25, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#96602c';
  ctx.beginPath();
  ctx.ellipse(6, -22, 22, 14, -0.3, 0, Math.PI * 2);
  ctx.fill();

  const headY = t.ducking ? -34 : -56;
  ctx.fillStyle = '#c98d5a';
  ctx.beginPath();
  ctx.arc(30, headY, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8a04c';
  ctx.beginPath();
  ctx.moveTo(41, headY - 3);
  ctx.lineTo(56, headY + 2);
  ctx.lineTo(41, headY + 7);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#c0392b';
  ctx.beginPath();
  ctx.ellipse(38, headY + 10, 5, 9, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#241407';
  ctx.beginPath();
  ctx.arc(34, headY - 3, 2.6, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#d97b36';
  ctx.lineWidth = 4;
  const legSwing = t.y >= CONFIG.groundY ? Math.sin(t.runPhase * 2) * 10 : 4;
  ctx.beginPath();
  ctx.moveTo(-6, -6); ctx.lineTo(-6 + legSwing, 0);
  ctx.moveTo(10, -6); ctx.lineTo(10 - legSwing, 0);
  ctx.stroke();
  ctx.restore();
}

function drawFarmer(ctx, run) {
  const x = run.turkey.x - run.farmerGap;
  const y = CONFIG.groundY;
  const swing = Math.sin(run.time * 11) * 8;
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = '#33526e';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(0, -44); ctx.lineTo(swing, 0);
  ctx.moveTo(0, -44); ctx.lineTo(-swing, 0);
  ctx.stroke();
  ctx.fillStyle = '#b5522d';
  ctx.fillRect(-13, -86, 27, 46);
  ctx.fillStyle = '#e8b08a';
  ctx.beginPath();
  ctx.arc(2, -96, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8c832';
  ctx.fillRect(-16, -110, 36, 7);
  ctx.fillRect(-8, -122, 20, 13);
  ctx.strokeStyle = '#6b4a1f';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(16, -70); ctx.lineTo(46, -38);
  ctx.stroke();
  ctx.strokeStyle = '#9aa5ad';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(46, -38); ctx.lineTo(56, -52);
  ctx.moveTo(46, -38); ctx.lineTo(60, -40);
  ctx.moveTo(46, -38); ctx.lineTo(58, -28);
  ctx.stroke();
  ctx.restore();
}

function drawObstacle(ctx, o) {
  ctx.save();
  ctx.translate(o.x, CONFIG.groundY);
  if (o.kind === 'oven') {
    ctx.fillStyle = '#4a4a52';
    ctx.fillRect(-34, -72, 68, 72);
    ctx.fillStyle = '#2e2e35';
    ctx.fillRect(-26, -58, 52, 40);
    ctx.fillStyle = '#f39c3c';
    ctx.fillRect(-26, -58, 52, 10);
    ctx.fillStyle = '#c9ced6';
    ctx.fillRect(-30, -68, 60, 5);
    ctx.fillStyle = '#e74c3c';
    ctx.beginPath(); ctx.arc(-18, -66, 3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(0, -66, 3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(18, -66, 3, 0, Math.PI * 2); ctx.fill();
  } else if (o.kind === 'fence') {
    ctx.fillStyle = '#7c4a21';
    ctx.fillRect(-30, -46, 8, 46);
    ctx.fillRect(22, -46, 8, 46);
    ctx.fillRect(-32, -40, 64, 8);
    ctx.fillRect(-32, -18, 64, 8);
  } else {
    ctx.translate(0, -64);
    ctx.rotate(-0.12);
    ctx.fillStyle = '#d7dde3';
    ctx.beginPath();
    ctx.moveTo(-30, 0); ctx.lineTo(12, -7); ctx.lineTo(30, 0); ctx.lineTo(12, 7);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#5d3a17';
    ctx.fillRect(28, -4, 18, 8);
  }
  ctx.restore();
}

function drawCorn(ctx, c) {
  ctx.save();
  ctx.translate(c.x, c.y);
  ctx.rotate(Math.sin(c.spin) * 0.3);
  ctx.fillStyle = '#f2c531';
  ctx.beginPath();
  ctx.ellipse(0, 0, 10, 17, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#c99a1b';
  ctx.lineWidth = 1.6;
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath(); ctx.moveTo(i * 6, -14); ctx.lineTo(i * 6, 14); ctx.stroke();
  }
  ctx.fillStyle = '#5da244';
  ctx.beginPath();
  ctx.moveTo(-8, 10); ctx.quadraticCurveTo(-18, 22, -4, 24); ctx.quadraticCurveTo(-2, 16, -8, 10);
  ctx.fill();
  ctx.restore();
}

function drawHud(ctx, run) {
  ctx.fillStyle = 'rgba(43,26,18,0.72)';
  ctx.fillRect(18, 16, 330, 86);
  ctx.strokeStyle = '#f3d9b0';
  ctx.lineWidth = 2;
  ctx.strokeRect(18, 16, 330, 86);
  ctx.fillStyle = '#ffe9c4';
  ctx.font = 'bold 24px Georgia, serif';
  ctx.fillText('Score ' + Math.floor(run.score), 34, 50);
  ctx.font = '20px Georgia, serif';
  ctx.fillText('Distance ' + Math.floor(run.distance) + 'm / ' + CONFIG.escapeDistance + 'm', 34, 80);
  for (let i = 0; i < CONFIG.startLives; i++) {
    ctx.fillStyle = i < run.lives ? '#e74c3c' : 'rgba(255,255,255,0.25)';
    ctx.beginPath();
    const hx = 920 + i * 34;
    ctx.arc(hx, 38, 9, Math.PI, 0);
    ctx.arc(hx + 16, 38, 9, Math.PI, 0);
    ctx.lineTo(hx + 8, 56);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(43,26,18,0.72)';
  ctx.fillRect(700, 16, 200, 34);
  ctx.fillStyle = '#ffe9c4';
  ctx.font = '17px Georgia, serif';
  ctx.fillText('Farmer gap ' + Math.max(0, Math.floor(run.farmerGap)) + 'px', 712, 39);
}

function drawPanel(ctx, title, lines) {
  ctx.fillStyle = 'rgba(43,26,18,0.82)';
  ctx.fillRect(212, 150, 600, 330);
  ctx.strokeStyle = '#f3d9b0';
  ctx.lineWidth = 3;
  ctx.strokeRect(212, 150, 600, 330);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffe9c4';
  ctx.font = 'bold 52px Georgia, serif';
  ctx.fillText(title, 512, 232);
  ctx.font = '22px Georgia, serif';
  lines.forEach((line, i) => ctx.fillText(line, 512, 292 + i * 34));
  ctx.textAlign = 'left';
}

function drawGame(ctx, run) {
  drawBackground(ctx, run);
  for (const c of run.corn) drawCorn(ctx, c);
  for (const o of run.obstacles) drawObstacle(ctx, o);
  drawFarmer(ctx, run);
  drawTurkey(ctx, run.turkey, run.time);
  drawHud(ctx, run);
  if (run.mode === 'title') {
    drawPanel(ctx, 'GOBBLE DASH', [
      'Barnyard Breakout',
      'The farmer wants Thanksgiving dinner. You are dinner.',
      'Jump the ovens and fences, duck the carving knives,',
      'grab corn, and reach 500m to escape!',
      'Press Enter or click to run',
    ]);
  } else if (run.mode === 'end') {
    const escaped = run.endReason === 'escaped';
    drawPanel(ctx, escaped ? 'ESCAPED!' : 'CAUGHT!', [
      escaped ? 'The turkey outran the farmer and skipped dinner.' : 'The farmer caught the turkey. Dinner is served.',
      'Score ' + Math.floor(run.score) + ' · Distance ' + Math.floor(run.distance) + 'm',
      'Press R, Enter or click to restart',
    ]);
  }
}
