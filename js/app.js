/* ==========================================================================
   MAHMOOD MARZOOQ — ASTRAL HUD INTERACTIVE ENGINE
   Zero-dependency vanilla JS: Constellation Canvas, SFX Synth, Quest Map,
   Hex Attribute Radar, Skill Resonance, Project Inspector & Command Palette.
   ========================================================================== */

(() => {
  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  // =========================================================================
  // 1. STATE & DOSSIER SYNC TRACKING
  // =========================================================================
  const state = {
    activeQuestIdx: DATA.quests.length - 1, // Start at latest quest (Reboot01)
    visitedQuests: new Set([DATA.quests[DATA.quests.length - 1].id]),
    activeSpec: 'balanced',
    activeFilter: 'all',
    selectedSkill: null,
    inspectedProjects: new Set(),
    sfxEnabled: false
  };

  function updateDossierSync() {
    // 4 quests + 7 projects = 11 total discoverable nodes
    const total = DATA.quests.length + DATA.projects.length;
    const found = state.visitedQuests.size + state.inspectedProjects.size;
    const pct = Math.min(100, Math.round((found / total) * 100));

    const fill = document.getElementById('sync-fill');
    const val = document.getElementById('sync-value');
    const insp = document.getElementById('inspected-counter');
    if (fill) fill.style.width = `${pct}%`;
    if (val) val.textContent = `${pct}%`;
    if (insp) insp.textContent = `INSPECTED: ${state.inspectedProjects.size} / ${DATA.projects.length}`;
  }

  // =========================================================================
  // 2. SUBTLE WEB AUDIO HUD SFX SYNTH (OFF BY DEFAULT)
  // =========================================================================
  let audioCtx = null;

  function playTone(freq = 640, duration = 0.06, type = 'sine', gainVal = 0.035) {
    if (!state.sfxEnabled) return;
    try {
      if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        audioCtx = new Ctx();
      }
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.18, audioCtx.currentTime + duration);

      gain.gain.setValueAtTime(gainVal, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (_) {
      // Gracefully ignore audio restrictions
    }
  }

  const sfxBtn = document.getElementById('btn-sfx');
  const sfxDot = document.getElementById('sfx-dot');
  const sfxLabel = document.getElementById('sfx-label');
  if (sfxBtn) {
    sfxBtn.addEventListener('click', () => {
      state.sfxEnabled = !state.sfxEnabled;
      sfxBtn.setAttribute('aria-pressed', String(state.sfxEnabled));
      sfxDot.classList.toggle('on', state.sfxEnabled);
      sfxLabel.textContent = state.sfxEnabled ? 'ON' : 'OFF';
      if (state.sfxEnabled) {
        playTone(580, 0.08, 'triangle', 0.04);
        showToast('HUD Audio Synthesizer Enabled');
      }
    });
  }

  // =========================================================================
  // 3. HUD TOAST NOTIFICATIONS & CLIPBOARD COPY
  // =========================================================================
  function showToast(message) {
    const container = document.getElementById('hud-toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'hud-toast';
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 2400);
  }

  async function copyEmail() {
    const email = DATA.profile.email;
    try {
      await navigator.clipboard.writeText(email);
      playTone(760, 0.07);
      showToast(`COPIED // ${email}`);
    } catch (_) {
      window.location.href = `mailto:${email}`;
    }
  }

  const btnCopyEmail = document.getElementById('btn-copy-email');
  const btnCommsEmail = document.getElementById('btn-comms-email');
  if (btnCopyEmail) btnCopyEmail.addEventListener('click', copyEmail);
  if (btnCommsEmail) btnCommsEmail.addEventListener('click', copyEmail);

  document.querySelectorAll('[data-request-gitea]').forEach(btn => {
    btn.addEventListener('click', () => {
      playTone(620, 0.06);
      showToast('REBOOT01 GITEA // PRIVATE REPO — EMAIL FOR ACCESS');
      document.getElementById('comms')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  const btnPrint = document.getElementById('btn-print');
  if (btnPrint) {
    btnPrint.addEventListener('click', () => {
      playTone(620, 0.07);
      window.print();
    });
  }

  // =========================================================================
  // 4. INTERACTIVE CONSTELLATION CAREER QUEST MAP
  // =========================================================================
  const nodesGroup = document.getElementById('constellation-nodes');
  const quickPills = document.getElementById('quest-quick-pills');
  const reticle = document.getElementById('quest-reticle');

  function renderConstellation() {
    if (!nodesGroup || !quickPills) return;

    const svgNS = 'http://www.w3.org/2000/svg';
    nodesGroup.innerHTML = '';
    quickPills.innerHTML = '';

    DATA.quests.forEach((q, idx) => {
      // SVG Star Node
      const g = document.createElementNS(svgNS, 'g');
      g.setAttribute('class', 'star-node');
      g.setAttribute('transform', `translate(${q.coords.x}, ${q.coords.y})`);
      g.setAttribute('tabindex', '0');
      g.setAttribute('role', 'button');
      g.setAttribute('aria-label', `${q.title} (${q.dates})`);

      const outer = document.createElementNS(svgNS, 'circle');
      outer.setAttribute('r', idx === state.activeQuestIdx ? '10' : '8');
      outer.setAttribute('fill', '#050711');
      outer.setAttribute('stroke', q.color);
      outer.setAttribute('stroke-width', idx === state.activeQuestIdx ? '2.8' : '2.2');
      outer.setAttribute('filter', 'url(#nodeGlow)');

      const inner = document.createElementNS(svgNS, 'circle');
      inner.setAttribute('r', idx === state.activeQuestIdx ? '4.5' : '3.2');
      inner.setAttribute('fill', q.color);

      const yearTxt = document.createElementNS(svgNS, 'text');
      yearTxt.setAttribute('y', '35');
      yearTxt.setAttribute('text-anchor', 'middle');
      yearTxt.setAttribute('fill', idx === state.activeQuestIdx ? '#c4b5fd' : '#94a3b8');
      yearTxt.setAttribute('font-size', '12');
      yearTxt.setAttribute('font-family', 'JetBrains Mono, monospace');
      if (idx === state.activeQuestIdx) yearTxt.setAttribute('font-weight', '700');
      yearTxt.textContent = q.yearShort;

      const labelTxt = document.createElementNS(svgNS, 'text');
      labelTxt.setAttribute('y', '-28');
      labelTxt.setAttribute('text-anchor', 'middle');
      labelTxt.setAttribute('fill', idx === state.activeQuestIdx ? '#ffffff' : '#cbd5e1');
      labelTxt.setAttribute('font-size', '12');
      labelTxt.setAttribute('font-family', 'Space Grotesk, sans-serif');
      if (idx === state.activeQuestIdx) labelTxt.setAttribute('font-weight', '700');
      labelTxt.textContent = q.shortLabel;

      g.append(outer, inner, yearTxt, labelTxt);
      g.addEventListener('click', () => selectQuest(idx));
      g.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectQuest(idx);
        }
      });
      nodesGroup.appendChild(g);

      // Quick Pill Button underneath
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `quest-pill-btn ${idx === state.activeQuestIdx ? 'active' : ''}`;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(idx === state.activeQuestIdx));
      btn.innerHTML = `<span class="qp-year">${q.yearShort}</span><span class="qp-label">${q.shortLabel}</span>`;
      btn.addEventListener('click', () => selectQuest(idx));
      quickPills.appendChild(btn);
    });
  }

  function selectQuest(idx, silent = false) {
    state.activeQuestIdx = (idx + DATA.quests.length) % DATA.quests.length;
    const q = DATA.quests[state.activeQuestIdx];
    const isNew = !state.visitedQuests.has(q.id);
    state.visitedQuests.add(q.id);

    if (reticle) {
      reticle.setAttribute('transform', `translate(${q.coords.x}, ${q.coords.y})`);
    }

    document.getElementById('brief-code').textContent = q.code;
    document.getElementById('brief-status').textContent = q.status;
    document.getElementById('brief-org').textContent = q.org;
    document.getElementById('brief-title').textContent = q.title;
    document.getElementById('brief-dates').textContent = q.dates;
    document.getElementById('quest-counter').textContent = `0${state.activeQuestIdx + 1} / 0${DATA.quests.length}`;

    const bulletsEl = document.getElementById('brief-bullets');
    bulletsEl.innerHTML = q.bullets.map(b => `<li>${b}</li>`).join('');

    const tagsEl = document.getElementById('brief-tags');
    tagsEl.innerHTML = q.tags.map(t => `<span class="tag-chip">${t}</span>`).join('');

    renderConstellation();
    updateDossierSync();

    if (!silent) {
      playTone(520 + state.activeQuestIdx * 65, 0.06);
      if (isNew) showToast(`LOCKED // ${q.shortLabel}`);
    }
  }

  document.getElementById('btn-quest-prev')?.addEventListener('click', () => selectQuest(state.activeQuestIdx - 1));
  document.getElementById('btn-quest-next')?.addEventListener('click', () => selectQuest(state.activeQuestIdx + 1));

  // =========================================================================
  // 5. HEX ATTRIBUTE RADAR & SKILL MATRIX RESONANCE
  // =========================================================================
  const RADAR_CENTER = { x: 150, y: 134 };
  const RADAR_MAX_R = 106;
  // 6 axes starting from top (-90 deg) clockwise every 60 deg
  const RADAR_ANGLES = [-90, -30, 30, 90, 150, 210].map(d => (d * Math.PI) / 180);

  function computeRadarPoints(values) {
    return values.map((val, i) => {
      const r = (val / 100) * RADAR_MAX_R;
      const x = RADAR_CENTER.x + r * Math.cos(RADAR_ANGLES[i]);
      const y = RADAR_CENTER.y + r * Math.sin(RADAR_ANGLES[i]);
      return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) };
    });
  }

  function highlightSkillChips(skillNames) {
    const set = new Set(skillNames || []);
    document.querySelectorAll('.skill-chip').forEach(chip => {
      chip.classList.toggle('resonating', set.has(chip.dataset.skill));
    });
  }

  function renderSpec(specKey, silent = false) {
    state.activeSpec = specKey;
    const spec = DATA.specs[specKey];
    if (!spec) return;

    document.getElementById('spec-title').textContent = spec.title;

    // Update buttons
    document.querySelectorAll('.spec-btn').forEach(btn => {
      const active = btn.dataset.spec === specKey;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    // Update SVG radar polygon & vertex dots
    const pts = computeRadarPoints(spec.values);
    const polyStr = pts.map(p => `${p.x},${p.y}`).join(' ');
    document.getElementById('radar-polygon')?.setAttribute('points', polyStr);

    const dotsGroup = document.getElementById('radar-dots');
    if (dotsGroup) {
      const svgNS = 'http://www.w3.org/2000/svg';
      dotsGroup.innerHTML = '';
      pts.forEach((p, idx) => {
        const c = document.createElementNS(svgNS, 'circle');
        c.setAttribute('cx', p.x);
        c.setAttribute('cy', p.y);
        c.setAttribute('r', '4');
        c.setAttribute('fill', idx % 2 === 0 ? '#38bdf8' : '#c084fc');
        c.setAttribute('stroke', '#050711');
        c.setAttribute('stroke-width', '1.5');
        dotsGroup.appendChild(c);
      });
    }

    // Update Attribute Bars
    const barsEl = document.getElementById('attribute-bars');
    if (barsEl) {
      barsEl.innerHTML = spec.bars.map(b => `
        <div class="attr-row" data-skills="${b.skills.join('|')}">
          <div class="attr-head">
            <span>${b.label}</span>
            <span class="${b.tone === 'blue' ? 'text-sky' : 'text-violet'}">${b.score}</span>
          </div>
          <div class="stat-track">
            <div class="stat-fill ${b.tone}" style="width: ${b.score}%;"></div>
          </div>
        </div>
      `).join('');

      barsEl.querySelectorAll('.attr-row').forEach(row => {
        const skills = row.dataset.skills.split('|');
        row.addEventListener('mouseenter', () => highlightSkillChips(skills));
        row.addEventListener('mouseleave', () => highlightSkillChips([]));
        row.addEventListener('click', () => {
          highlightSkillChips(skills);
          playTone(660, 0.05);
        });
      });
    }

    if (!silent) playTone(600, 0.06);
  }

  document.querySelectorAll('.spec-btn').forEach(btn => {
    btn.addEventListener('click', () => renderSpec(btn.dataset.spec));
  });

  function renderSkillMatrix() {
    const matrix = document.getElementById('skills-matrix');
    if (!matrix) return;

    matrix.innerHTML = DATA.skillGroups.map(group => `
      <div>
        <div class="skill-group-title">${group.title}</div>
        <div class="skill-chips">
          ${group.items.map(item => `
            <button type="button" class="skill-chip ${state.selectedSkill === item ? 'selected' : ''}" data-skill="${item}">
              ${item}
            </button>
          `).join('')}
        </div>
      </div>
    `).join('');

    matrix.querySelectorAll('.skill-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const skill = chip.dataset.skill;
        state.selectedSkill = state.selectedSkill === skill ? null : skill;
        playTone(state.selectedSkill ? 720 : 480, 0.05);
        renderSkillMatrix();
        renderProjects();
        if (state.selectedSkill) {
          document.getElementById('loadout')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    const clearBtn = document.getElementById('btn-clear-skill');
    if (clearBtn) clearBtn.classList.toggle('hidden', !state.selectedSkill);
  }

  function clearSkillSelection() {
    state.selectedSkill = null;
    renderSkillMatrix();
    renderProjects();
  }
  document.getElementById('btn-clear-skill')?.addEventListener('click', clearSkillSelection);
  document.getElementById('btn-reset-skill-filter')?.addEventListener('click', clearSkillSelection);

  // =========================================================================
  // 6. EQUIPPED PROJECTS LOADOUT & INSPECTOR MODAL
  // =========================================================================
  function renderProjects() {
    const grid = document.getElementById('projects-grid');
    const banner = document.getElementById('active-skill-banner');
    const bannerName = document.getElementById('active-skill-name');
    if (!grid) return;

    if (banner && bannerName) {
      banner.classList.toggle('hidden', !state.selectedSkill);
      bannerName.textContent = state.selectedSkill || '';
    }

    const filtered = DATA.projects.filter(p => {
      if (state.activeFilter === 'all') return true;
      return p.categories.includes(state.activeFilter);
    });

    grid.innerHTML = filtered.map(p => {
      const inspected = state.inspectedProjects.has(p.id);
      const matchesSkill = !state.selectedSkill || p.stack.includes(state.selectedSkill);
      const isRequest = p.repoAccess === 'request';
      return `
        <button type="button" class="hud-frame project-card ${inspected ? 'inspected' : ''} ${matchesSkill ? '' : 'dimmed'}" data-project="${p.id}">
          <div class="proj-top">
            <span class="proj-slot">${p.slot}</span>
            <span class="proj-access-badge ${isRequest ? '' : 'public'}">${isRequest ? 'On Request' : 'GitHub'} &middot; ${p.year}</span>
          </div>
          <h3 class="proj-title">${p.title}</h3>
          <p class="proj-summary">${p.summary}</p>
          <div class="proj-stack">
            ${p.stack.slice(0, 4).map(s => `<span class="proj-tag">${s}</span>`).join('')}
          </div>
          <div class="proj-foot">
            <span>${inspected ? '✓ INSPECTED' : 'INSPECT DOSSIER'}</span>
            <span>&rarr;</span>
          </div>
        </button>
      `;
    }).join('');

    grid.querySelectorAll('.project-card').forEach(card => {
      card.addEventListener('click', () => openProjectModal(card.dataset.project));
    });
  }

  document.querySelectorAll('.filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      state.activeFilter = chip.dataset.filter;
      document.querySelectorAll('.filter-chip').forEach(c => c.classList.toggle('active', c === chip));
      playTone(540, 0.05);
      renderProjects();
    });
  });

  // Project Modal
  const projectModal = document.getElementById('project-modal');
  function openProjectModal(projectId) {
    const p = DATA.projects.find(item => item.id === projectId);
    if (!p || !projectModal) return;

    const firstTime = !state.inspectedProjects.has(p.id);
    state.inspectedProjects.add(p.id);

    document.getElementById('modal-slot').textContent = `${p.slot} // MISSION DOSSIER`;
    document.getElementById('modal-title').textContent = p.title;
    document.getElementById('modal-year').textContent = p.year;
    document.getElementById('modal-subtitle').textContent = p.subtitle;
    document.getElementById('modal-bullets').innerHTML = p.bullets.map(b => `<li>${b}</li>`).join('');
    document.getElementById('modal-stack').innerHTML = p.stack.map(s => `<span class="tag-chip">${s}</span>`).join('');

    const accessNoteEl = document.getElementById('modal-access-note');
    const repoLink = document.getElementById('modal-repo-link');
    if (p.repoAccess === 'request') {
      if (accessNoteEl) {
        accessNoteEl.textContent = p.accessNote || 'Private Reboot01 repository — source code & walkthrough available on request.';
        accessNoteEl.classList.remove('hidden');
      }
      const subject = encodeURIComponent(`Source Code Request — ${p.title}`);
      const body = encodeURIComponent(`Hi Mahmood,\n\nI saw "${p.title}" on your portfolio and would love to request access to the source code or a quick walkthrough.\n`);
      repoLink.href = `mailto:${DATA.profile.email}?subject=${subject}&body=${body}`;
      repoLink.removeAttribute('target');
      repoLink.textContent = 'Request Source Access ✉';
    } else {
      if (accessNoteEl) accessNoteEl.classList.add('hidden');
      repoLink.href = p.repoUrl;
      repoLink.setAttribute('target', '_blank');
      repoLink.textContent = `${p.repoLabel} ↗`;
    }

    projectModal.classList.remove('hidden');
    playTone(700, 0.07);
    renderProjects();
    updateDossierSync();

    if (firstTime && state.inspectedProjects.size === DATA.projects.length) {
      showToast('ACHIEVEMENT // ALL 7 PROJECTS INSPECTED');
    }
  }

  function closeProjectModal() {
    projectModal?.classList.add('hidden');
  }
  document.getElementById('btn-close-modal')?.addEventListener('click', closeProjectModal);
  document.getElementById('btn-modal-done')?.addEventListener('click', closeProjectModal);
  projectModal?.addEventListener('click', (e) => {
    if (e.target === projectModal) closeProjectModal();
  });

  // =========================================================================
  // 7. QUICK JUMP COMMAND PALETTE (/ or Ctrl+K)
  // =========================================================================
  const paletteModal = document.getElementById('palette-modal');
  const paletteInput = document.getElementById('palette-input');
  const paletteList = document.getElementById('palette-list');

  const PALETTE_ACTIONS = [
    { label: 'Jump to Career Constellation Quest Map', tag: 'SECTION', run: () => document.getElementById('quest-map')?.scrollIntoView({ behavior: 'smooth' }) },
    { label: 'Jump to Attributes Radar & Skill Matrix', tag: 'SECTION', run: () => document.getElementById('attributes')?.scrollIntoView({ behavior: 'smooth' }) },
    { label: 'Jump to Selected Engineering Projects', tag: 'SECTION', run: () => document.getElementById('loadout')?.scrollIntoView({ behavior: 'smooth' }) },
    { label: 'Jump to Education, Languages & Leadership', tag: 'SECTION', run: () => document.getElementById('perks')?.scrollIntoView({ behavior: 'smooth' }) },
    { label: 'Play Astral Pong vs AI', tag: 'ARCADE', run: () => document.getElementById('arcade')?.scrollIntoView({ behavior: 'smooth' }) },
    { label: 'Jump to Contact / Comms', tag: 'SECTION', run: () => document.getElementById('comms')?.scrollIntoView({ behavior: 'smooth' }) },
    { label: 'Switch Attributes: Go & Distributed Systems', tag: 'LOADOUT', run: () => { renderSpec('systems'); document.getElementById('attributes')?.scrollIntoView({ behavior: 'smooth' }); } },
    { label: 'Switch Attributes: Frontend & Interactive UI', tag: 'LOADOUT', run: () => { renderSpec('frontend'); document.getElementById('attributes')?.scrollIntoView({ behavior: 'smooth' }); } },
    { label: 'Copy Email (mahmood.marzooq@gmail.com)', tag: 'ACTION', run: copyEmail },
    { label: 'Export / Print Clean CV', tag: 'ACTION', run: () => window.print() },
    ...DATA.projects.map(p => ({
      label: `Inspect Project: ${p.title}`,
      tag: p.slot,
      run: () => openProjectModal(p.id)
    }))
  ];

  function renderPaletteItems(query = '') {
    if (!paletteList) return;
    const q = query.trim().toLowerCase();
    const matches = PALETTE_ACTIONS.filter(a => a.label.toLowerCase().includes(q) || a.tag.toLowerCase().includes(q));
    paletteList.innerHTML = matches.map((a, idx) => `
      <button type="button" class="palette-item" data-idx="${idx}">
        <span>${a.label}</span>
        <span class="mono text-sky" style="font-size:11px;">${a.tag}</span>
      </button>
    `).join('') || `<div class="palette-item text-muted">No matching commands found.</div>`;

    paletteList.querySelectorAll('.palette-item[data-idx]').forEach((btn, i) => {
      btn.addEventListener('click', () => {
        closePalette();
        matches[i].run();
      });
    });
  }

  function openPalette() {
    if (!paletteModal) return;
    paletteModal.classList.remove('hidden');
    paletteInput.value = '';
    renderPaletteItems('');
    paletteInput.focus();
    playTone(640, 0.05);
  }

  function closePalette() {
    paletteModal?.classList.add('hidden');
  }

  document.getElementById('btn-palette')?.addEventListener('click', openPalette);
  paletteInput?.addEventListener('input', () => renderPaletteItems(paletteInput.value));
  paletteModal?.addEventListener('click', (e) => {
    if (e.target === paletteModal) closePalette();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProjectModal();
      closePalette();
      return;
    }
    const inField = ['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName);
    if ((e.key === '/' && !inField) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) {
      e.preventDefault();
      if (paletteModal?.classList.contains('hidden')) openPalette();
      else closePalette();
    }
  });

  // =========================================================================
  // 8. SUBTLE INTERACTIVE ASTRAL STARFIELD CANVAS
  // =========================================================================
  function initAstralCanvas() {
    const canvas = document.getElementById('astral-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let stars = [];
    const mouse = { x: -9999, y: -9999 };

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      const count = Math.min(70, Math.max(28, Math.floor((width * height) / 24000)));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        r: Math.random() * 1.5 + 0.6,
        hue: Math.random() > 0.45 ? '56, 189, 248' : '168, 85, 247',
        alpha: Math.random() * 0.5 + 0.2
      }));
    }

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }, { passive: true });
    window.addEventListener('pointerleave', () => {
      mouse.x = -9999;
      mouse.y = -9999;
    });

    function draw() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        if (!prefersReduced) {
          s.x += s.vx;
          s.y += s.vy;
          if (s.x < 0) s.x = width;
          if (s.x > width) s.x = 0;
          if (s.y < 0) s.y = height;
          if (s.y > height) s.y = 0;
        }

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.hue}, ${s.alpha})`;
        ctx.fill();

        // Subtle constellation line near pointer
        const dx = s.x - mouse.x;
        const dy = s.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 145) {
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(129, 140, 248, ${(1 - dist / 145) * 0.22})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }

      if (!prefersReduced) requestAnimationFrame(draw);
    }

    resize();
    draw();
  }

  // Expose shared HUD hooks for mini-game modules
  window.ASTRAL_HUD = { playTone, showToast };

  // =========================================================================
  // BOOT
  // =========================================================================
  selectQuest(DATA.quests.length - 1, true);
  renderSpec('balanced', true);
  renderSkillMatrix();
  renderProjects();
  updateDossierSync();
  initAstralCanvas();
})();
