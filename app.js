const EXPERIMENTS = [
  { id: 0, name: 'Pure White', type: 'Monoclinic', icon: '◇', colors: ['#f8fafc', '#e2e8f0', '#cbd5e1'], glow: false, brittle: false },
  { id: 1, name: 'Ocean Blue', type: 'Cubic', icon: '◆', colors: ['#38bdf8', '#0ea5e9', '#0284c7'], glow: false, brittle: false },
  { id: 2, name: 'Rose Quartz', type: 'Hexagonal', icon: '❀', colors: ['#f9a8d4', '#f472b6', '#ec4899'], glow: false, brittle: false },
  { id: 3, name: 'Emerald Green', type: 'Tetragonal', icon: '⬡', colors: ['#4ade80', '#22c55e', '#16a34a'], glow: false, brittle: false },
  { id: 4, name: 'Amethyst', type: 'Trigonal', icon: '✦', colors: ['#c4b5fd', '#a78bfa', '#7c3aed'], glow: false, brittle: false },
  { id: 5, name: 'Glow Crystal', type: 'Phosphorescent', icon: '☽', colors: ['#a5f3fc', '#67e8f9', '#22d3ee'], glow: true, brittle: false },
  { id: 6, name: 'Crystal Geode', type: 'Cavity Form', icon: '◉', colors: ['#fda4af', '#fb7185', '#e11d48'], glow: false, brittle: true },
];

const state = {
  selectedExp: null,
  temperature: 85,
  waterType: 'distilled',
  seedSize: 'large',
  dustCover: true,
  collection: [],
  growing: false,
  growthProgress: 0,
  day: 1,
  speed: 1,
  integrity: 100,
  quality: 0,
  touches: 0,
  facets: [],
  animFrame: null,
  lastTime: 0,
  growthPhase: 'idle',
};

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

function init() {
  renderExperimentGrid();
  bindEvents();
  updateCollectionCount();
}

function renderExperimentGrid() {
  const grid = $('#experiment-grid');
  grid.innerHTML = EXPERIMENTS.map((exp) => {
    const done = state.collection.includes(exp.id);
    return `
      <div class="experiment-card ${done ? 'done' : ''}" data-id="${exp.id}">
        <div class="exp-icon" style="background: linear-gradient(135deg, ${exp.colors[0]}, ${exp.colors[2]})">${exp.icon}</div>
        <div class="exp-name">${exp.name}</div>
        <div class="exp-type">${exp.type}</div>
      </div>`;
  }).join('');

  $$('.experiment-card').forEach((card) => {
    card.addEventListener('click', () => selectExperiment(+card.dataset.id));
  });
}

function selectExperiment(id) {
  if (state.growing) return;
  state.selectedExp = EXPERIMENTS[id];
  $$('.experiment-card').forEach((c) => c.classList.toggle('selected', +c.dataset.id === id));
  $('#picker-section').classList.add('hidden');
  $('#setup-section').classList.remove('hidden');
  const ideal = NARRATION.experiments[id]?.idealTemp || '~85°C';
  $('#beaker-label').textContent = `Experiment #${id + 1}: ${state.selectedExp.name} — Ideal: ${ideal}`;
  drawBeakerPreview();
  updateSuccessMeter();
  Narrator.narrateExperimentSetup(id);
  Narrator.narrateConditions(calcSuccessChance());
}

function calcSuccessChance() {
  let chance = 100;
  const temp = state.temperature;

  if (temp < 70) chance -= (70 - temp) * 2;
  if (temp > 95) chance -= (temp - 95) * 3;
  if (state.waterType === 'tap') chance -= 25;
  if (state.seedSize === 'granule') chance -= 15;
  if (!state.dustCover) chance -= 20;

  return Math.max(5, Math.min(100, chance));
}

function updateSuccessMeter() {
  const chance = calcSuccessChance();
  $('#success-meter').style.width = `${chance}%`;
  const text = $('#success-text');

  if (chance >= 85) {
    text.textContent = 'Excellent conditions! High chance of beautiful crystals.';
    text.style.color = 'var(--success)';
  } else if (chance >= 60) {
    text.textContent = 'Decent conditions. Some imperfections likely.';
    text.style.color = 'var(--warning)';
  } else if (chance >= 35) {
    text.textContent = 'Poor conditions. Growth may fail or be tiny.';
    text.style.color = 'var(--warning)';
  } else {
    text.textContent = 'Very poor conditions. Likely no crystal growth!';
    text.style.color = 'var(--danger)';
  }
}

function drawBeakerPreview() {
  const canvas = $('#beaker-canvas');
  const ctx = canvas.getContext('2d');
  const exp = state.selectedExp;
  if (!exp) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const cx = canvas.width / 2;
  const temp = state.temperature;
  const waterColor = state.waterType === 'distilled'
    ? `rgba(110, 231, 247, ${0.3 + (temp - 40) / 200})`
    : `rgba(180, 160, 120, ${0.4 + (temp - 40) / 200})`;

  ctx.strokeStyle = 'rgba(255,255,255,0.3)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - 70, 60);
  ctx.lineTo(cx - 80, 300);
  ctx.quadraticCurveTo(cx - 80, 330, cx - 50, 330);
  ctx.lineTo(cx + 50, 330);
  ctx.quadraticCurveTo(cx + 80, 330, cx + 80, 300);
  ctx.lineTo(cx + 70, 60);
  ctx.stroke();

  ctx.fillStyle = waterColor;
  ctx.beginPath();
  ctx.moveTo(cx - 75, 120);
  ctx.lineTo(cx - 78, 300);
  ctx.quadraticCurveTo(cx - 78, 320, cx - 50, 320);
  ctx.lineTo(cx + 50, 320);
  ctx.quadraticCurveTo(cx + 78, 320, cx + 78, 300);
  ctx.lineTo(cx + 75, 120);
  ctx.fill();

  if (state.dustCover) {
    ctx.fillStyle = 'rgba(255,255,255,0.1)';
    ctx.fillRect(cx - 85, 50, 170, 15);
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    ctx.fillRect(cx - 90, 45, 180, 25);
  }

  const seedY = 310;
  const seedR = state.seedSize === 'large' ? 8 : 3;
  ctx.fillStyle = exp.colors[1];
  if (state.seedSize === 'large') {
    ctx.beginPath();
    ctx.moveTo(cx, seedY - seedR * 2);
    ctx.lineTo(cx + seedR, seedY);
    ctx.lineTo(cx, seedY + seedR);
    ctx.lineTo(cx - seedR, seedY);
    ctx.closePath();
    ctx.fill();
  } else {
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.arc(cx + (i - 2) * 6, seedY, 2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.fillStyle = 'var(--text-muted)';
  ctx.font = '11px JetBrains Mono';
  ctx.textAlign = 'center';
  ctx.fillText(`${temp}°C`, cx, 350);
}

function generateFacets(exp, count, maxSize) {
  const facets = [];
  const isGeode = exp.brittle;

  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 + Math.random() * 0.3;
    const dist = Math.random() * maxSize * 0.6;
    facets.push({
      x: Math.cos(angle) * dist,
      y: Math.sin(angle) * dist - maxSize * 0.1,
      size: 8 + Math.random() * 20 * (maxSize / 80),
      rotation: angle + Math.random(),
      color: exp.colors[Math.floor(Math.random() * exp.colors.length)],
      opacity: 0.6 + Math.random() * 0.4,
      layer: Math.floor(Math.random() * 3),
      isGeode,
    });
  }
  return facets;
}

function drawCrystal(canvas, progress, integrity, exp, glowPhase = 0) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  const cx = w / 2;
  const cy = h / 2 + 30;
  const maxSize = 30 + progress * 120;
  const facetCount = Math.floor(3 + progress * 40);

  if (state.facets.length < facetCount) {
    state.facets = generateFacets(exp, facetCount, maxSize);
  }

  ctx.save();
  ctx.translate(cx, cy);

  if (exp.brittle && progress > 0.3) {
    ctx.fillStyle = '#4a3728';
    ctx.beginPath();
    ctx.ellipse(0, 20, maxSize * 0.9, maxSize * 0.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#3d2e1f';
    ctx.beginPath();
    ctx.ellipse(0, 15, maxSize * 0.7, maxSize * 0.35, 0, Math.PI, 0);
    ctx.fill();
  }

  const sorted = [...state.facets].slice(0, facetCount).sort((a, b) => a.layer - b.layer);

  sorted.forEach((f) => {
    const scale = Math.min(1, progress * 2);
    const fx = f.x * scale;
    const fy = f.y * scale;
    const fs = f.size * scale;

    ctx.save();
    ctx.translate(fx, fy);
    ctx.rotate(f.rotation);
    ctx.globalAlpha = f.opacity * integrity / 100;

    if (exp.glow) {
      const glow = 0.4 + 0.3 * Math.sin(glowPhase);
      ctx.shadowColor = f.color;
      ctx.shadowBlur = 15 + glow * 10;
    }

    ctx.fillStyle = f.color;
    ctx.beginPath();
    if (f.isGeode) {
      ctx.moveTo(0, -fs);
      ctx.lineTo(fs * 0.6, 0);
      ctx.lineTo(0, fs * 0.3);
      ctx.lineTo(-fs * 0.6, 0);
    } else {
      ctx.moveTo(0, -fs);
      ctx.lineTo(fs * 0.7, -fs * 0.3);
      ctx.lineTo(fs * 0.5, fs * 0.5);
      ctx.lineTo(-fs * 0.5, fs * 0.5);
      ctx.lineTo(-fs * 0.7, -fs * 0.3);
    }
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = 'rgba(255,255,255,0.3)';
    ctx.lineWidth = 0.5;
    ctx.stroke();
    ctx.restore();
  });

  if (integrity < 100) {
    ctx.globalAlpha = 1;
    ctx.strokeStyle = 'rgba(248, 113, 113, 0.8)';
    ctx.lineWidth = 2;
    const cracks = Math.floor((100 - integrity) / 15);
    for (let i = 0; i < cracks; i++) {
      const a = (i / cracks) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * maxSize, Math.sin(a) * maxSize * 0.7);
      ctx.stroke();
    }
  }

  ctx.restore();

  if (exp.glow && progress > 0.5) {
    ctx.fillStyle = `rgba(103, 232, 249, ${0.05 + 0.03 * Math.sin(glowPhase)})`;
    ctx.fillRect(0, 0, w, h);
  }
}

function drawMiniCrystal(canvas, exp, quality) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  const cx = w / 2;
  const cy = h / 2;
  const size = 20 + quality * 0.3;

  ctx.save();
  ctx.translate(cx, cy);

  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2;
    ctx.fillStyle = exp.colors[i % exp.colors.length];
    ctx.globalAlpha = 0.8;
    ctx.beginPath();
    ctx.moveTo(0, -size);
    ctx.lineTo(size * 0.5, 0);
    ctx.lineTo(0, size * 0.5);
    ctx.lineTo(-size * 0.5, 0);
    ctx.closePath();
    ctx.fill();
    ctx.rotate(Math.PI / 3);
  }

  if (exp.glow) {
    ctx.shadowColor = exp.colors[0];
    ctx.shadowBlur = 10;
    ctx.fillStyle = exp.colors[0];
    ctx.globalAlpha = 0.5;
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.3, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function setGrowthPhase(phase, day) {
  state.growthPhase = phase;
  const el = $('#growth-phase');
  if (!el) return;

  const labels = {
    intro: '🎙️ Voice guide introducing growth…',
    narrating: `🎙️ Day ${day} — listen, crystal paused`,
    animating: `🔬 Day ${day} — crystal growing (synced)`,
    done: '✓ Growth complete',
  };
  el.textContent = labels[phase] || '';
  el.classList.toggle('phase-narrating', phase === 'narrating' || phase === 'intro');
  el.classList.toggle('phase-animating', phase === 'animating');
}

function getEffectiveProgress() {
  return state.growthProgress * (state.quality / 100);
}

function updateGrowthUI(now = performance.now()) {
  $('#day-num').textContent = state.day;

  const effectiveProgress = getEffectiveProgress();
  const sizePct = Math.min(100, Math.floor(effectiveProgress * 100));
  $('#size-stat').textContent = `${sizePct}%`;
  $('#quality-stat').textContent = state.quality >= 80 ? 'High' : state.quality >= 50 ? 'Medium' : 'Low';
  $('#integrity-stat').textContent = `${Math.floor(state.integrity)}%`;
  $('#integrity-stat').style.color = state.integrity < 70 ? 'var(--danger)' : 'var(--accent)';

  drawCrystal($('#crystal-canvas'), effectiveProgress, state.integrity, state.selectedExp, now / 500);
}

function easeInOut(t) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function animateDayProgress(from, to) {
  return new Promise((resolve) => {
    const duration = (3000 / state.speed);
    const startTime = performance.now();

    function frame(now) {
      if (!state.growing) {
        cancelAnimationFrame(state.animFrame);
        resolve();
        return;
      }

      const t = Math.min(1, (now - startTime) / duration);
      state.growthProgress = from + (to - from) * easeInOut(t);
      updateGrowthUI(now);

      if (t < 1) {
        state.animFrame = requestAnimationFrame(frame);
      } else {
        resolve();
      }
    }

    state.animFrame = requestAnimationFrame(frame);
  });
}

async function runGrowthSequence() {
  const exp = state.selectedExp;

  setGrowthPhase('intro', 1);
  await Narrator.narrateGrowthStart();

  for (let day = 1; day <= 7; day++) {
    if (!state.growing) {
      Narrator.endGrowthSync();
      return;
    }

    state.day = day;
    const dayStart = (day - 1) / 7;
    const dayEnd = day / 7;
    state.growthProgress = dayStart;
    updateGrowthUI();

    setGrowthPhase('narrating', day);
    showCoach(`Day ${day}: Lab guide is describing this stage — watch the caption bar.`);

    await Narrator.narrateGrowthDay(exp.id, day);

    if (!state.growing) {
      Narrator.endGrowthSync();
      return;
    }

    setGrowthPhase('animating', day);
    const coachMsgs = [
      'Seeds nucleating — keep the container still!',
      'Micro-crystals forming on the seed…',
      'First facets appearing!',
      'Crystal faces sharpening…',
      'Growth accelerating — looking great!',
      'Final layers depositing…',
      'Almost complete — last stage!',
    ];
    showCoach(`Day ${day}: ${coachMsgs[day - 1]}${state.touches > 0 ? ' Damage detected!' : ''}`);

    await animateDayProgress(dayStart, dayEnd);
  }

  if (!state.growing) {
    Narrator.endGrowthSync();
    return;
  }

  state.growthProgress = 1;
  state.growing = false;
  setGrowthPhase('done', 7);
  updateGrowthUI();
  Narrator.endGrowthSync();
  showResults();
}

function startGrowth() {
  const chance = calcSuccessChance();
  state.growing = true;
  state.growthProgress = 0;
  state.day = 1;
  state.integrity = 100;
  state.quality = chance;
  state.touches = 0;
  state.facets = [];
  state.growthPhase = 'intro';

  $('#setup-section').classList.add('hidden');
  $('#growth-section').classList.remove('hidden');
  $('#growth-title').textContent = `Growing ${state.selectedExp.name}...`;

  if (chance < 30) {
    showCoach('⚠️ Conditions are poor. You may get no growth — adjust settings and try again for better results!');
  } else if (chance < 60) {
    showCoach('Conditions are okay. Keep the container completely still for best results.');
  } else {
    showCoach('Perfect setup! Growth is synced to the voice guide — listen first, then watch it grow.');
  }

  runGrowthSequence();
}

function onCrystalTouch() {
  if (!state.growing) return;

  state.touches++;
  const damage = state.selectedExp.brittle ? 25 : 12;
  state.integrity = Math.max(0, state.integrity - damage);

  const flash = $('#touch-flash');
  flash.classList.remove('hidden');
  flash.textContent = state.selectedExp.brittle ? 'SHATTERED!' : 'CRACK!';
  setTimeout(() => flash.classList.add('hidden'), 500);

  Narrator.narrateTouch(state.selectedExp.brittle);

  if (state.selectedExp.brittle) {
    showCoach('💔 Geodes are extremely brittle! Real kit reviews say they break when touched.');
  } else {
    showCoach('👆 You touched it! Real kit instructions say: do NOT disturb for 7 days.');
  }

  if (state.integrity <= 0) {
    state.growing = false;
    cancelAnimationFrame(state.animFrame);
    Narrator.skip();
    Narrator.endGrowthSync();
    showResults(true);
  }
}

function showResults(destroyed = false) {
  $('#growth-section').classList.add('hidden');
  $('#results-section').classList.remove('hidden');

  const exp = state.selectedExp;
  const finalQuality = destroyed ? 0 : Math.floor(state.quality * (state.integrity / 100) * (state.growthProgress >= 0.8 ? 1 : 0.5));
  const stars = destroyed ? 0 : finalQuality >= 80 ? 5 : finalQuality >= 60 ? 4 : finalQuality >= 40 ? 3 : finalQuality >= 20 ? 2 : 1;

  $('#star-rating').textContent = '★'.repeat(stars) + '☆'.repeat(5 - stars);

  drawMiniCrystal($('#result-canvas'), exp, finalQuality);

  if (destroyed) {
    $('#result-title').textContent = 'Crystal Destroyed!';
    $('#result-description').textContent =
      'You touched the crystal during growth — just like the #1 complaint about the real 4M kit. Patience is key!';
  } else if (finalQuality < 20) {
    $('#result-title').textContent = 'Growth Failed';
    $('#result-description').textContent =
      'No crystal formed. This is the most common 1-star review complaint — "sometimes nothing grows." Check your conditions!';
  } else if (finalQuality < 50) {
    $('#result-title').textContent = 'Small Crystal';
    $('#result-description').textContent =
      'A tiny crystal formed, but nothing like the box photo. Reviewers say results rarely match expectations.';
  } else {
    $('#result-title').textContent = 'Beautiful Crystal!';
    $('#result-description').textContent =
      `Your ${exp.name} crystal grew successfully! In the real kit this would have taken ${state.day} days.`;
  }

  const tips = [];
  if (state.temperature < 70) tips.push('🌡️ Water was too cool — the real kit needs near-boiling (~85°C) water');
  if (state.temperature > 95) tips.push('🌡️ Water was too hot — excessive heat can prevent proper crystallization');
  if (state.waterType === 'tap') tips.push('💧 Use distilled water — tap water minerals cause cloudy/failed growth');
  if (state.seedSize === 'granule') tips.push('🌱 One large seed works better than granules (common review tip)');
  if (!state.dustCover) tips.push('🫧 Dust landed on the solution — always cover the container');
  if (state.touches > 0) tips.push('👆 Never touch during growth — wait the full 7 days');
  if (exp.brittle && state.touches > 0) tips.push('💔 Geodes are extra fragile — handle only after fully dry');
  if (tips.length === 0) tips.push('✨ Perfect technique! You beat the odds that 20% of reviewers complain about.');

  $('#result-tips').innerHTML = tips.map((t) => `<li>${t}</li>`).join('');

  state.lastResult = { exp, finalQuality, stars, destroyed };
  Narrator.narrateComplete(exp.id, !destroyed && finalQuality >= 20);
}

function addToCollection() {
  const { exp, finalQuality, destroyed } = state.lastResult;
  if (destroyed || finalQuality < 20) {
    showCoach('Need a better crystal first — improve your conditions!');
    return;
  }
  if (state.collection.includes(exp.id)) {
    resetToPicker();
    return;
  }

  state.collection.push(exp.id);
  updateCollectionCount();
  updateDisplayCase();
  resetToPicker();
}

function updateCollectionCount() {
  $('#collection-count').textContent = state.collection.length;
}

function updateDisplayCase() {
  const slots = $$('.case-slot');
  state.collection.forEach((id, i) => {
    const exp = EXPERIMENTS[id];
    const slot = slots[i];
    slot.classList.remove('empty');
    slot.classList.add('filled');
    slot.innerHTML = '';
    const canvas = document.createElement('canvas');
    canvas.width = 80;
    canvas.height = 80;
    slot.appendChild(canvas);
    drawMiniCrystal(canvas, exp, 90);
  });

  if (state.collection.length === 7) {
    $('#case-complete').classList.remove('hidden');
  }

  renderExperimentGrid();
}

function resetToPicker() {
  state.growing = false;
  cancelAnimationFrame(state.animFrame);
  Narrator.stop();
  $('#results-section').classList.add('hidden');
  $('#growth-section').classList.add('hidden');
  $('#setup-section').classList.add('hidden');
  $('#picker-section').classList.remove('hidden');
  state.selectedExp = null;
  state.growthPhase = 'idle';
  $$('.experiment-card').forEach((c) => c.classList.remove('selected'));
  Narrator.setCaption('Select an experiment to hear growing conditions and tips.');
}

function showCoach(msg) {
  $('#coach-message').textContent = msg;
}

function bindEvents() {
  let conditionNarrateTimer = null;
  function scheduleConditionNarration() {
    clearTimeout(conditionNarrateTimer);
    conditionNarrateTimer = setTimeout(() => {
      if (state.selectedExp && !state.growing) {
        Narrator.narrateConditions(calcSuccessChance());
      }
    }, 1500);
  }

  $('#temperature').addEventListener('input', (e) => {
    state.temperature = +e.target.value;
    $('#temp-display').textContent = `${state.temperature}°C`;
    drawBeakerPreview();
    updateSuccessMeter();
    scheduleConditionNarration();
  });

  $$('[data-water]').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('[data-water]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.waterType = btn.dataset.water;
      drawBeakerPreview();
      updateSuccessMeter();
      scheduleConditionNarration();
    });
  });

  $$('[data-seed]').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('[data-seed]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.seedSize = btn.dataset.seed;
      drawBeakerPreview();
      updateSuccessMeter();
      scheduleConditionNarration();
    });
  });

  $('#dust-cover').addEventListener('change', (e) => {
    state.dustCover = e.target.checked;
    drawBeakerPreview();
    updateSuccessMeter();
    scheduleConditionNarration();
  });

  $('#start-growth').addEventListener('click', startGrowth);

  $$('.speed-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('.speed-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.speed = +btn.dataset.speed;
    });
  });

  $('#crystal-stage').addEventListener('click', onCrystalTouch);

  $('#add-to-case').addEventListener('click', addToCollection);
  $('#try-again').addEventListener('click', () => {
    state.growing = false;
    cancelAnimationFrame(state.animFrame);
    Narrator.stop();
    $('#results-section').classList.add('hidden');
    $('#setup-section').classList.remove('hidden');
    setGrowthPhase('idle', 0);
  });

  const tooltip = $('#tooltip');
  $$('.complaint').forEach((item) => {
    item.addEventListener('mouseenter', (e) => {
      tooltip.textContent = item.dataset.tip;
      tooltip.classList.add('visible');
    });
    item.addEventListener('mousemove', (e) => {
      tooltip.style.left = `${e.clientX + 12}px`;
      tooltip.style.top = `${e.clientY + 12}px`;
    });
    item.addEventListener('mouseleave', () => tooltip.classList.remove('visible'));
  });
}

init();