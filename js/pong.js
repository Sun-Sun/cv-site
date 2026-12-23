/* ==========================================================================
   ASTRAL PONG — MINIMALIST SCI-FI PONG VS AI
   Zero-dependency HTML5 Canvas game with delta-time physics, plasma trail,
   impact sparks, 3 AI tiers, mouse/touch/keyboard controls & Web Audio SFX.
   ========================================================================== */

(() => {
  const canvas = document.getElementById('pong-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const hud = () => window.ASTRAL_HUD || { playTone() {}, showToast() {} };

  // Logical court resolution (scales cleanly via CSS while staying crisp)
  const W = 760;
  const H = 400;
  canvas.width = W;
  canvas.height = H;

  const WIN_SCORE = 5;
  const PADDLE_W = 11;
  const PADDLE_H = 74;
  const PADDLE_MARGIN = 26;
  const BALL_R = 6.5;

  const DIFFICULTIES = {
    easy:   { label: 'EASY',   aiSpeed: 240, reaction: 0.055, error: 34, baseBallSpeed: 330, maxBallSpeed: 540 },
    medium: { label: 'MEDIUM', aiSpeed: 340, reaction: 0.095, error: 18, baseBallSpeed: 380, maxBallSpeed: 640 },
    hard:   { label: 'HARD',   aiSpeed: 455, reaction: 0.16,  error: 6,  baseBallSpeed: 430, maxBallSpeed: 740 }
  };

  const game = {
    mode: 'idle', // 'idle' | 'playing' | 'paused' | 'gameover'
    difficulty: 'medium',
    playerScore: 0,
    aiScore: 0,
    rally: 0,
    bestRally: 0,
    firstPointAwarded: false,
    victoryAwarded: false,
    servePause: 0,
    screenFlash: 0,

    player: { y: H / 2 - PADDLE_H / 2, targetY: null, vy: 0, speed: 460, flash: 0 },
    ai:     { y: H / 2 - PADDLE_H / 2, aimOffset: 0, flash: 0 },
    ball:   { x: W / 2, y: H / 2, vx: 0, vy: 0, speed: 380 },

    trail: [],
    sparks: [],
    keys: { up: false, down: false }
  };

  // UI elements
  const elPlayerScore = document.getElementById('pong-score-player');
  const elAiScore = document.getElementById('pong-score-ai');
  const elRally = document.getElementById('pong-rally');
  const elBestRally = document.getElementById('pong-best-rally');
  const elOverlay = document.getElementById('pong-overlay');
  const elOverlayKicker = document.getElementById('pong-overlay-kicker');
  const elOverlayTitle = document.getElementById('pong-overlay-title');
  const elOverlaySub = document.getElementById('pong-overlay-sub');
  const btnStart = document.getElementById('btn-pong-start');
  const btnPause = document.getElementById('btn-pong-pause');
  const btnReset = document.getElementById('btn-pong-reset');
  const diffBtns = document.querySelectorAll('.pong-diff-btn');

  function updateScoreboard() {
    if (elPlayerScore) elPlayerScore.textContent = String(game.playerScore);
    if (elAiScore) elAiScore.textContent = String(game.aiScore);
    if (elRally) elRally.textContent = String(game.rally).padStart(2, '0');
    if (elBestRally) elBestRally.textContent = String(game.bestRally).padStart(2, '0');
  }

  function showOverlay(kicker, title, sub, btnText) {
    if (!elOverlay) return;
    elOverlayKicker.textContent = kicker;
    elOverlayTitle.textContent = title;
    elOverlaySub.textContent = sub;
    btnStart.textContent = btnText;
    elOverlay.classList.remove('hidden');
  }

  function hideOverlay() {
    elOverlay?.classList.add('hidden');
  }

  function spawnSparks(x, y, color, count = 10) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const spd = 60 + Math.random() * 190;
      game.sparks.push({
        x,
        y,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd,
        life: 0.35 + Math.random() * 0.25,
        maxLife: 0.6,
        size: 1.5 + Math.random() * 2.2,
        color
      });
    }
  }

  function resetServe(towardsRight = true) {
    const cfg = DIFFICULTIES[game.difficulty];
    game.ball.x = W / 2;
    game.ball.y = H / 2 + (Math.random() - 0.5) * 90;
    game.ball.speed = cfg.baseBallSpeed;
    const angle = (Math.random() - 0.5) * 0.62;
    const dir = towardsRight ? 1 : -1;
    game.ball.vx = Math.cos(angle) * game.ball.speed * dir;
    game.ball.vy = Math.sin(angle) * game.ball.speed;
    game.trail = [];
    game.rally = 0;
    game.servePause = 0.45;
    game.ai.aimOffset = (Math.random() - 0.5) * 2 * cfg.error;
    updateScoreboard();
  }

  function startMatch() {
    game.playerScore = 0;
    game.aiScore = 0;
    game.rally = 0;
    game.player.y = H / 2 - PADDLE_H / 2;
    game.player.targetY = null;
    game.ai.y = H / 2 - PADDLE_H / 2;
    game.sparks = [];
    game.mode = 'playing';
    if (btnPause) btnPause.textContent = 'Pause';
    hideOverlay();
    resetServe(Math.random() > 0.5);
    hud().playTone(540, 0.08, 'triangle', 0.04);
  }

  function togglePause() {
    if (game.mode === 'playing') {
      game.mode = 'paused';
      if (btnPause) btnPause.textContent = 'Resume';
      showOverlay('SIMULATION PAUSED', 'Match On Hold', 'Press Resume or Space to jump back in.', 'Resume Match');
      hud().playTone(420, 0.06);
    } else if (game.mode === 'paused') {
      game.mode = 'playing';
      if (btnPause) btnPause.textContent = 'Pause';
      hideOverlay();
      hud().playTone(620, 0.06);
    }
  }

  function finishMatch(playerWon) {
    game.mode = 'gameover';
    if (playerWon) {
      showOverlay(
        'SIMULATION COMPLETE // VICTORY',
        'You Defeated Astral AI',
        `Final Score ${game.playerScore} – ${game.aiScore} · Best Rally: ${game.bestRally}`,
        'Play Again'
      );
      hud().playTone(740, 0.14, 'triangle', 0.05);
      if (!game.victoryAwarded) {
        game.victoryAwarded = true;
        hud().showToast(`ACHIEVEMENT // DEFEATED ASTRAL AI (${DIFFICULTIES[game.difficulty].label})`);
      }
    } else {
      showOverlay(
        'SIMULATION COMPLETE // AI WINS',
        'Astral AI Took This Round',
        `Final Score ${game.playerScore} – ${game.aiScore} · Try edge hits for sharper angles!`,
        'Rematch'
      );
      hud().playTone(300, 0.14, 'sawtooth', 0.03);
    }
  }

  // Controls: Buttons & Difficulty
  btnStart?.addEventListener('click', () => {
    if (game.mode === 'paused') togglePause();
    else startMatch();
  });

  btnPause?.addEventListener('click', () => {
    if (game.mode === 'idle' || game.mode === 'gameover') startMatch();
    else togglePause();
  });

  btnReset?.addEventListener('click', () => {
    startMatch();
  });

  diffBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      game.difficulty = btn.dataset.diff;
      diffBtns.forEach(b => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      hud().playTone(580, 0.05);
      if (game.mode === 'playing') startMatch();
    });
  });

  // Pointer / Touch Controls directly on canvas
  function pointerToCanvasY(clientY) {
    const rect = canvas.getBoundingClientRect();
    if (!rect.height) return H / 2;
    return ((clientY - rect.top) / rect.height) * H;
  }

  canvas.addEventListener('pointermove', (e) => {
    if (game.mode !== 'playing') return;
    game.player.targetY = pointerToCanvasY(e.clientY) - PADDLE_H / 2;
  });

  canvas.addEventListener('pointerdown', (e) => {
    if (game.mode === 'playing') {
      game.player.targetY = pointerToCanvasY(e.clientY) - PADDLE_H / 2;
    }
  });

  // Keyboard Controls (W/S or Up/Down while playing)
  window.addEventListener('keydown', (e) => {
    const inField = ['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName);
    if (inField) return;

    if (e.key === 'w' || e.key === 'W' || e.key === 'ArrowUp') {
      game.keys.up = true;
      game.player.targetY = null;
      if (game.mode === 'playing' && e.key === 'ArrowUp') e.preventDefault();
    } else if (e.key === 's' || e.key === 'S' || e.key === 'ArrowDown') {
      game.keys.down = true;
      game.player.targetY = null;
      if (game.mode === 'playing' && e.key === 'ArrowDown') e.preventDefault();
    } else if (e.key === ' ' && (game.mode === 'playing' || game.mode === 'paused')) {
      const rect = canvas.getBoundingClientRect();
      const visible = rect.top < window.innerHeight && rect.bottom > 0;
      if (visible) {
        e.preventDefault();
        togglePause();
      }
    }
  });

  window.addEventListener('keyup', (e) => {
    if (e.key === 'w' || e.key === 'W' || e.key === 'ArrowUp') game.keys.up = false;
    if (e.key === 's' || e.key === 'S' || e.key === 'ArrowDown') game.keys.down = false;
  });

  // =========================================================================
  // PHYSICS & AI UPDATE
  // =========================================================================
  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function update(dt) {
    // Update sparks even when paused/idle for smooth dissipation
    for (let i = game.sparks.length - 1; i >= 0; i--) {
      const s = game.sparks[i];
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.vx *= 0.96;
      s.vy *= 0.96;
      s.life -= dt;
      if (s.life <= 0) game.sparks.splice(i, 1);
    }

    game.player.flash = Math.max(0, game.player.flash - dt * 3.5);
    game.ai.flash = Math.max(0, game.ai.flash - dt * 3.5);
    game.screenFlash = Math.max(0, game.screenFlash - dt * 2.4);

    if (game.mode !== 'playing') return;

    const cfg = DIFFICULTIES[game.difficulty];

    // 1. Player Paddle Movement
    if (game.keys.up) {
      game.player.y -= game.player.speed * dt;
    } else if (game.keys.down) {
      game.player.y += game.player.speed * dt;
    } else if (game.player.targetY !== null) {
      const diff = game.player.targetY - game.player.y;
      game.player.y += diff * Math.min(1, dt * 18);
    }
    game.player.y = clamp(game.player.y, 10, H - PADDLE_H - 10);

    // 2. AI Paddle Movement (tracks ball when approaching, drifts gently toward center otherwise)
    let desiredAiCenter = H / 2;
    if (game.ball.vx > 0) {
      desiredAiCenter = game.ball.y + game.ai.aimOffset;
    } else {
      desiredAiCenter = H / 2 + (game.ball.y - H / 2) * 0.25;
    }
    const aiTargetY = clamp(desiredAiCenter - PADDLE_H / 2, 10, H - PADDLE_H - 10);
    const aiDelta = aiTargetY - game.ai.y;
    const maxStep = cfg.aiSpeed * dt;
    game.ai.y += clamp(aiDelta * (cfg.reaction * 60 * dt), -maxStep, maxStep);
    game.ai.y = clamp(game.ai.y, 10, H - PADDLE_H - 10);

    // Serve pause countdown
    if (game.servePause > 0) {
      game.servePause -= dt;
      return;
    }

    // 3. Ball Movement & Trail
    game.trail.push({ x: game.ball.x, y: game.ball.y });
    if (game.trail.length > 9) game.trail.shift();

    game.ball.x += game.ball.vx * dt;
    game.ball.y += game.ball.vy * dt;

    // Top & Bottom Wall Collisions
    if (game.ball.y - BALL_R <= 6) {
      game.ball.y = 6 + BALL_R;
      game.ball.vy = Math.abs(game.ball.vy);
      spawnSparks(game.ball.x, 8, '#818cf8', 6);
      hud().playTone(380, 0.04, 'sine', 0.025);
    } else if (game.ball.y + BALL_R >= H - 6) {
      game.ball.y = H - 6 - BALL_R;
      game.ball.vy = -Math.abs(game.ball.vy);
      spawnSparks(game.ball.x, H - 8, '#818cf8', 6);
      hud().playTone(380, 0.04, 'sine', 0.025);
    }

    // Left Paddle (Player) Collision
    const pLeft = PADDLE_MARGIN;
    const pRight = PADDLE_MARGIN + PADDLE_W;
    if (
      game.ball.vx < 0 &&
      game.ball.x - BALL_R <= pRight &&
      game.ball.x + BALL_R >= pLeft &&
      game.ball.y + BALL_R >= game.player.y &&
      game.ball.y - BALL_R <= game.player.y + PADDLE_H
    ) {
      const rel = ((game.ball.y - (game.player.y + PADDLE_H / 2)) / (PADDLE_H / 2));
      const clampedRel = clamp(rel, -1, 1);
      const bounceAngle = clampedRel * (Math.PI / 3.2);
      game.ball.speed = Math.min(cfg.maxBallSpeed, game.ball.speed + 20);
      game.ball.vx = Math.cos(bounceAngle) * game.ball.speed;
      game.ball.vy = Math.sin(bounceAngle) * game.ball.speed;
      game.ball.x = pRight + BALL_R + 1;

      game.player.flash = 1;
      game.rally += 1;
      if (game.rally > game.bestRally) game.bestRally = game.rally;
      game.ai.aimOffset = (Math.random() - 0.5) * 2 * cfg.error;
      updateScoreboard();
      spawnSparks(pRight, game.ball.y, '#38bdf8', 12);
      hud().playTone(580 + Math.min(260, game.rally * 18), 0.055, 'triangle', 0.035);
    }

    // Right Paddle (AI) Collision
    const aLeft = W - PADDLE_MARGIN - PADDLE_W;
    const aRight = W - PADDLE_MARGIN;
    if (
      game.ball.vx > 0 &&
      game.ball.x + BALL_R >= aLeft &&
      game.ball.x - BALL_R <= aRight &&
      game.ball.y + BALL_R >= game.ai.y &&
      game.ball.y - BALL_R <= game.ai.y + PADDLE_H
    ) {
      const rel = ((game.ball.y - (game.ai.y + PADDLE_H / 2)) / (PADDLE_H / 2));
      const clampedRel = clamp(rel, -1, 1);
      const bounceAngle = clampedRel * (Math.PI / 3.3);
      game.ball.speed = Math.min(cfg.maxBallSpeed, game.ball.speed + 18);
      game.ball.vx = -Math.cos(bounceAngle) * game.ball.speed;
      game.ball.vy = Math.sin(bounceAngle) * game.ball.speed;
      game.ball.x = aLeft - BALL_R - 1;

      game.ai.flash = 1;
      game.rally += 1;
      if (game.rally > game.bestRally) game.bestRally = game.rally;
      updateScoreboard();
      spawnSparks(aLeft, game.ball.y, '#c084fc', 12);
      hud().playTone(480 + Math.min(240, game.rally * 16), 0.055, 'sine', 0.035);
    }

    // Scoring
    if (game.ball.x < -BALL_R * 2) {
      // AI scores
      game.aiScore += 1;
      game.screenFlash = 0.6;
      spawnSparks(12, clamp(game.ball.y, 20, H - 20), '#a855f7', 18);
      updateScoreboard();
      hud().playTone(280, 0.12, 'sawtooth', 0.03);
      if (game.aiScore >= WIN_SCORE) finishMatch(false);
      else resetServe(false);
    } else if (game.ball.x > W + BALL_R * 2) {
      // Player scores
      game.playerScore += 1;
      game.screenFlash = 0.6;
      spawnSparks(W - 12, clamp(game.ball.y, 20, H - 20), '#38bdf8', 18);
      updateScoreboard();
      hud().playTone(720, 0.11, 'triangle', 0.045);
      if (!game.firstPointAwarded) {
        game.firstPointAwarded = true;
        hud().showToast('SIMULATION // FIRST POINT SCORED');
      }
      if (game.playerScore >= WIN_SCORE) finishMatch(true);
      else resetServe(true);
    }
  }

  // =========================================================================
  // RENDERING (MINIMALIST ASTRAL HUD COURT)
  // =========================================================================
  function draw() {
    // Deep court surface
    ctx.fillStyle = '#040712';
    ctx.fillRect(0, 0, W, H);

    // Subtle radial court vignette
    const grad = ctx.createRadialGradient(W / 2, H / 2, 30, W / 2, H / 2, W * 0.6);
    grad.addColorStop(0, 'rgba(56, 189, 248, 0.05)');
    grad.addColorStop(0.55, 'rgba(139, 92, 246, 0.03)');
    grad.addColorStop(1, 'rgba(4, 7, 18, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Top & bottom subtle rails
    ctx.fillStyle = 'rgba(96, 165, 250, 0.2)';
    ctx.fillRect(14, 5, W - 28, 1.5);
    ctx.fillRect(14, H - 6.5, W - 28, 1.5);

    // Center dashed meridian & geometric reticle
    ctx.save();
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.18)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([7, 9]);
    ctx.beginPath();
    ctx.moveTo(W / 2, 14);
    ctx.lineTo(W / 2, H - 14);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.strokeStyle = 'rgba(129, 140, 248, 0.16)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(W / 2, H / 2, 46, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = 'rgba(56, 189, 248, 0.25)';
    ctx.beginPath();
    ctx.arc(W / 2, H / 2, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Subtle score watermark
    ctx.save();
    ctx.font = '700 44px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(56, 189, 248, 0.08)';
    ctx.fillText(String(game.playerScore), W * 0.26, 72);
    ctx.fillStyle = 'rgba(168, 85, 247, 0.09)';
    ctx.fillText(String(game.aiScore), W * 0.74, 72);
    ctx.restore();

    // Ball plasma trail
    for (let i = 0; i < game.trail.length; i++) {
      const pt = game.trail[i];
      const frac = (i + 1) / game.trail.length;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, BALL_R * (0.35 + frac * 0.55), 0, Math.PI * 2);
      ctx.fillStyle = `rgba(96, 165, 250, ${frac * 0.28})`;
      ctx.fill();
    }

    // Player Paddle (Left — Sapphire Blue)
    ctx.save();
    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = 12 + game.player.flash * 14;
    ctx.fillStyle = game.player.flash > 0.2 ? '#e0f2fe' : '#38bdf8';
    ctx.fillRect(PADDLE_MARGIN, game.player.y, PADDLE_W, PADDLE_H);
    ctx.restore();

    // AI Paddle (Right — Astral Violet)
    ctx.save();
    ctx.shadowColor = '#a855f7';
    ctx.shadowBlur = 12 + game.ai.flash * 14;
    ctx.fillStyle = game.ai.flash > 0.2 ? '#f3e8ff' : '#a855f7';
    ctx.fillRect(W - PADDLE_MARGIN - PADDLE_W, game.ai.y, PADDLE_W, PADDLE_H);
    ctx.restore();

    // Ball Core
    if (game.mode !== 'idle') {
      ctx.save();
      ctx.shadowColor = '#7dd3fc';
      ctx.shadowBlur = 14;
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.arc(game.ball.x, game.ball.y, BALL_R, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Impact Sparks
    for (const s of game.sparks) {
      const alpha = Math.max(0, s.life / s.maxLife);
      ctx.fillStyle = s.color;
      ctx.globalAlpha = alpha;
      ctx.fillRect(s.x - s.size / 2, s.y - s.size / 2, s.size, s.size);
    }
    ctx.globalAlpha = 1;

    // Subtle score flash tint
    if (game.screenFlash > 0) {
      ctx.fillStyle = `rgba(129, 140, 248, ${game.screenFlash * 0.12})`;
      ctx.fillRect(0, 0, W, H);
    }
  }

  // Main Loop
  let lastTime = performance.now();
  function loop(now) {
    const dt = Math.min(0.035, (now - lastTime) / 1000);
    lastTime = now;
    update(dt);
    draw();
    requestAnimationFrame(loop);
  }

  updateScoreboard();
  requestAnimationFrame(loop);
})();
