/* ═══════════════════════════════════════════════
   AAYUSH_ACHARYA_OS — script.js
   ═══════════════════════════════════════════════ */

// ── Mobile menu ──────────────────────────────────
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('mobile-menu').classList.toggle('open');
});
function closeMobileMenu() {
  document.getElementById('mobile-menu').classList.remove('open');
}

// ── Uptime counter ───────────────────────────────
function updateUptime() {
  const start     = new Date('2024-02-01');
  const now       = new Date();
  const diff      = now - start;
  const totalDays = Math.floor(diff / (1000 * 60 * 60 * 24));
  const years     = Math.floor(totalDays / 365);
  const months    = Math.floor((totalDays % 365) / 30);
  const days      = (totalDays % 365) % 30;
  const hours     = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const el        = document.getElementById('uptime-counter');
  if (el) el.textContent = `${years}y ${months}m ${days}d ${hours}h`;
}
updateUptime();
setInterval(updateUptime, 60000);

// ── Terminal log helper ──────────────────────────
const termLog = document.getElementById('terminal-log');
function logMsg(msg, type = 'info') {
  if (!termLog) return;
  const time = new Date().toLocaleTimeString([], { hour12: false });
  const el   = document.createElement('div');
  el.style.fontFamily = 'JetBrains Mono, monospace';
  el.style.fontSize   = '11px';
  el.style.lineHeight = '1.6';
  el.style.color =
    type === 'success' ? '#22C55E' :
    type === 'error'   ? '#ffb4ab' : '#c2c6d6';
  el.innerHTML = `<span style="color:#8B949E">[${time}]</span> ${msg}`;
  termLog.insertBefore(el, termLog.lastElementChild);
  termLog.scrollTop = termLog.scrollHeight;
}

// ════════════════════════════════════════════════
// SPEED GRID
// ════════════════════════════════════════════════
const speedGridEl    = document.getElementById('speed-grid');
const speedTimerEl   = document.getElementById('speed-timer');
const nextTargetEl   = document.getElementById('next-target');
const startSpeedBtn  = document.getElementById('start-speed');
const abortSpeedBtn  = document.getElementById('abort-speed');
const speedResultEl  = document.getElementById('speed-result');
const speedTimeDisp  = document.getElementById('speed-time-display');
const speedPlayAgain = document.getElementById('speed-play-again');
const speedQuit      = document.getElementById('speed-quit');

let speedActive  = false;
let nextNum      = 1;
let timerInt     = null;
let startTime    = null;

function initSpeedGrid() {
  if (!speedGridEl) return;
  speedGridEl.innerHTML = '';
  const nums = Array.from({ length: 16 }, (_, i) => i + 1)
    .sort(() => Math.random() - 0.5);
  nums.forEach(n => {
    const btn = document.createElement('button');
    btn.className   = 'grid-btn';
    btn.textContent = n;
    btn.addEventListener('click', () => handleSpeedClick(n, btn));
    speedGridEl.appendChild(btn);
  });
}

function handleSpeedClick(val, btn) {
  // Start timer on first click
  if (!speedActive && val === 1 && nextNum === 1) {
    startSpeedTimer();
  }
  if (!speedActive) return;

  if (val === nextNum) {
    btn.classList.add('hit');
    btn.disabled = true;
    nextNum++;
    if (nextTargetEl) nextTargetEl.textContent = nextNum > 16 ? '–' : nextNum;
    logMsg(`Button ${val} → VALID`, 'success');

    if (nextNum > 16) {
      finishSpeed();
    }
  } else {
    logMsg(`INVALID: expected ${nextNum}, got ${val}`, 'error');
  }
}

function startSpeedTimer() {
  speedActive = true;
  startTime   = Date.now();
  if (abortSpeedBtn) abortSpeedBtn.style.display = 'inline-flex';
  if (startSpeedBtn) startSpeedBtn.textContent = 'RUNNING...';
  timerInt = setInterval(() => {
    if (speedTimerEl)
      speedTimerEl.textContent = `TIME: ${((Date.now() - startTime) / 1000).toFixed(2)}s`;
  }, 50);
}

function finishSpeed() {
  clearInterval(timerInt);
  speedActive = false;
  const elapsed = ((Date.now() - startTime) / 1000).toFixed(2);
  if (speedTimerEl) speedTimerEl.textContent = `TIME: ${elapsed}s`;
  if (abortSpeedBtn) abortSpeedBtn.style.display = 'none';
  if (startSpeedBtn) startSpeedBtn.textContent = 'INITIATE';
  if (speedTimeDisp) speedTimeDisp.textContent = `${elapsed}s`;
  if (speedResultEl) speedResultEl.classList.add('show');
  logMsg(`GRID_COMPLETE in ${elapsed}s`, 'success');
}

function resetSpeed() {
  clearInterval(timerInt);
  speedActive = false;
  nextNum     = 1;
  startTime   = null;
  if (speedTimerEl)  speedTimerEl.textContent = 'TIME: 0.00s';
  if (nextTargetEl)  nextTargetEl.textContent = '1';
  if (abortSpeedBtn) abortSpeedBtn.style.display = 'none';
  if (startSpeedBtn) startSpeedBtn.textContent = 'INITIATE';
  if (speedResultEl) speedResultEl.classList.remove('show');
  initSpeedGrid();
}

if (startSpeedBtn) {
  startSpeedBtn.addEventListener('click', () => {
    if (!speedActive) {
      resetSpeed();
      logMsg('Speed Grid ready — click 1 to start timer.', 'info');
    }
  });
}
if (abortSpeedBtn) {
  abortSpeedBtn.addEventListener('click', () => {
    clearInterval(timerInt);
    speedActive = false;
    logMsg('Speed Grid aborted.', 'error');
    if (abortSpeedBtn) abortSpeedBtn.style.display = 'none';
    if (startSpeedBtn) startSpeedBtn.textContent = 'INITIATE';
    resetSpeed();
  });
}
if (speedPlayAgain) speedPlayAgain.addEventListener('click', resetSpeed);
if (speedQuit)      speedQuit.addEventListener('click', () => {
  if (speedResultEl) speedResultEl.classList.remove('show');
});

// ════════════════════════════════════════════════
// MEMORY MATCH
// ════════════════════════════════════════════════
const memGridEl     = document.getElementById('memory-grid');
const memScoreEl    = document.getElementById('mem-score-display');
const memPairsEl    = document.getElementById('mem-pairs');
const resetMemBtn   = document.getElementById('reset-memory');
const memResultEl   = document.getElementById('mem-result');
const memMovesDisp  = document.getElementById('mem-moves-display');
const memPlayAgain  = document.getElementById('mem-play-again');
const memQuit       = document.getElementById('mem-quit');

const ICONS = ['database', 'code', 'terminal', 'router', 'memory', 'cpu', 'shield', 'settings'];
let flipped = [], matched = 0, moves = 0, lockMem = false;

function initMemory() {
  if (!memGridEl) return;
  memGridEl.innerHTML = '';
  const cards = [...ICONS, ...ICONS].sort(() => Math.random() - 0.5);
  matched = 0; moves = 0;
  if (memScoreEl)   memScoreEl.textContent = 'MOVES: 0';
  if (memPairsEl)   memPairsEl.textContent = '0/8';
  if (memResultEl)  memResultEl.classList.remove('show');

  cards.forEach(icon => {
    const card = document.createElement('div');
    card.className    = 'mem-card';
    card.dataset.icon = icon;
    card.innerHTML    = `
      <div class="mem-inner">
        <div class="mem-face mem-face-front">
          <span class="material-symbols-outlined" style="color:#8B949E;opacity:0.3;font-size:1.2rem;">help</span>
        </div>
        <div class="mem-face mem-face-back">
          <span class="material-symbols-outlined" style="color:#adc6ff;font-size:1.3rem;">${icon}</span>
        </div>
      </div>`;
    card.addEventListener('click', () => flipMemCard(card));
    memGridEl.appendChild(card);
  });
  logMsg('Memory buffer randomized.', 'info');
}

function flipMemCard(card) {
  if (lockMem || card.classList.contains('matched') || flipped.includes(card)) return;
  card.classList.add('flipped');
  flipped.push(card);

  if (flipped.length === 2) {
    moves++;
    if (memScoreEl) memScoreEl.textContent = `MOVES: ${moves}`;
    lockMem = true;
    const [a, b] = flipped;
    if (a.dataset.icon === b.dataset.icon) {
      a.classList.add('matched');
      b.classList.add('matched');
      matched++;
      if (memPairsEl) memPairsEl.textContent = `${matched}/8`;
      flipped = []; lockMem = false;
      logMsg(`MATCH: [${a.dataset.icon}] verified.`, 'success');
      if (matched === 8) {
        setTimeout(() => {
          if (memMovesDisp) memMovesDisp.textContent = `${moves} moves`;
          if (memResultEl)  memResultEl.classList.add('show');
        }, 400);
        logMsg(`MEMORY_COMPLETE: All pairs in ${moves} moves!`, 'success');
      }
    } else {
      logMsg('MISMATCH: conflict in stack.', 'error');
      setTimeout(() => {
        a.classList.remove('flipped');
        b.classList.remove('flipped');
        flipped = []; lockMem = false;
      }, 1000);
    }
  }
}

if (resetMemBtn)   resetMemBtn.addEventListener('click', initMemory);
if (memPlayAgain)  memPlayAgain.addEventListener('click', initMemory);
if (memQuit)       memQuit.addEventListener('click', () => {
  if (memResultEl) memResultEl.classList.remove('show');
});

// ── Contact form ─────────────────────────────────
const contactForm = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;
    btn.innerHTML = 'TRANSMITTING...';
    btn.disabled  = true;
    try {
      const res = await fetch(contactForm.action, {
        method:  'POST',
        body:    new FormData(contactForm),
        headers: { 'Accept': 'application/json' },
      });
      if (res.ok) {
        contactForm.reset();
        contactForm.classList.add('hidden');
        if (formSuccess) formSuccess.classList.remove('hidden');
        logMsg('Contact packet delivered.', 'success');
      } else {
        btn.innerHTML = originalText;
        btn.disabled  = false;
        logMsg('Transmission failed. Try again.', 'error');
      }
    } catch {
      btn.innerHTML = originalText;
      btn.disabled  = false;
      logMsg('Network error.', 'error');
    }
  });
}

// ── Mouse glow ───────────────────────────────────
let glowEl = null;
document.addEventListener('mousemove', (e) => {
  if (!glowEl) {
    glowEl    = document.createElement('div');
    glowEl.id = 'mouse-glow';
    document.body.appendChild(glowEl);
  }
  glowEl.style.left = (e.clientX - 150) + 'px';
  glowEl.style.top  = (e.clientY - 150) + 'px';
});

// ── Init ─────────────────────────────────────────
window.addEventListener('load', () => {
  initSpeedGrid();
  initMemory();
  logMsg('Game environments ready.', 'info');
});

/* ═══════════════════════════════════════════════
   v3.1 — Boot sequence & scroll-triggered reveals
   ═══════════════════════════════════════════════ */

const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ── Generic character-by-character typer ─────────
function typeText(el, text, speed, done) {
  let i = 0;
  el.textContent = '';
  const t = setInterval(() => {
    i++;
    el.textContent = text.slice(0, i);
    if (i >= text.length) {
      clearInterval(t);
      if (done) done();
    }
  }, speed);
}

// ── Boot sequence (first visit per session) ──────
function runBootSequence() {
  const html    = document.documentElement;
  const cmdText = document.getElementById('hero-cmd-text');
  const cursor  = document.getElementById('hero-cmd-cursor');
  const output  = document.getElementById('hero-output');
  const panel   = document.getElementById('hero-panel');

  // Not booting (repeat visit / reduced motion / storage blocked) → ensure visible, bail
  if (!html.classList.contains('booting') || !cmdText || !output) {
    html.classList.remove('booting');
    return;
  }

  try { sessionStorage.setItem('os_booted', '1'); } catch (e) {}

  // Safety net: whatever happens, everything is visible after 4s
  const failsafe = setTimeout(() => {
    html.classList.remove('booting');
    output.style.visibility = 'visible';
    output.querySelectorAll('.boot-el').forEach(el => el.classList.add('on'));
  }, 4000);

  // Build the reveal sequence: pixel art → fastfetch rows → trailing prompt → photo
  const seq  = [];
  const kids = Array.from(output.children);          // [pixel art, info col, photo]
  const art  = kids[0], info = kids[1], photo = kids[2];
  if (art) seq.push([art]);
  if (info) {
    Array.from(info.children).forEach(child => {
      if (child.classList.contains('grid')) {
        const spans = Array.from(child.children);
        for (let i = 0; i < spans.length; i += 2) {
          seq.push(spans.slice(i, i + 2));           // label + value as one "line"
        }
      } else {
        seq.push([child]);
      }
    });
  }
  if (photo) seq.push([photo]);

  // Pre-hide every line, then make the container itself visible
  seq.flat().forEach(el => el.classList.add('boot-el'));
  output.style.visibility = 'visible';

  // Type the command, then cascade the output
  cmdText.style.visibility = 'visible';
  if (cursor) cursor.classList.remove('hidden');

  setTimeout(() => {
    typeText(cmdText, 'fastfetch', 65, () => {
      setTimeout(() => {
        if (cursor) cursor.classList.add('hidden');
        if (panel)  panel.classList.add('crt-flicker');
        html.classList.remove('booting');
        seq.forEach((line, i) => {
          setTimeout(() => line.forEach(el => el.classList.add('on')), i * 55);
        });
        clearTimeout(failsafe);
      }, 250);
    });
  }, 400);
}
runBootSequence();

// ── Scroll-triggered "command execution" ─────────
function initScrollReveals() {
  if (REDUCED_MOTION || !('IntersectionObserver' in window)) return;

  document.querySelectorAll('main > section').forEach(section => {
    const cmdEl = section.querySelector('.section-cmd span:not(.prompt)');
    if (!cmdEl) return;                              // hero has no section-cmd — boot owns it

    const targets = Array.from(section.children)
      .filter(c => !c.classList.contains('section-cmd'));
    targets.forEach(t => t.classList.add('reveal'));

    const cmdFull = cmdEl.textContent;
    cmdEl.textContent = '';

    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        cmdEl.classList.add('cmd-typing');
        typeText(cmdEl, cmdFull, 26, () => {
          cmdEl.classList.remove('cmd-typing');
          targets.forEach((t, i) =>
            setTimeout(() => t.classList.add('visible'), i * 90));
        });
      });
    }, { threshold: 0, rootMargin: '0px 0px -12% 0px' });

    io.observe(section);
  });
}
initScrollReveals();


// ════════════════════════════════════════════════
// RACK STACKER — datacenter stacking game
// ════════════════════════════════════════════════
(function () {
  const canvas = document.getElementById('rack-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const W = canvas.width, H = canvas.height;
  const UNIT_H = 26;            // pixel height of one rack unit
  const BASE_W = 150;           // starting unit width
  const SPEED_BASE = 2.2;       // px/frame at start
  const ADMIN_SCORE = 12;       // BEAT_THE_ADMIN target

  const scoreEl  = document.getElementById('rack-score');
  const bestEl   = document.getElementById('rack-best');
  const comboEl  = document.getElementById('rack-combo');
  const startOv  = document.getElementById('rack-start');
  const overOv   = document.getElementById('rack-over');
  const finalEl  = document.getElementById('rack-final');
  const beatEl   = document.getElementById('rack-beat');
  const verdictEl= document.getElementById('rack-over').querySelector('#rack-verdict');

  let best = 0;
  try { best = parseInt(localStorage.getItem('rack_best') || '0', 10) || 0; } catch (e) {}
  bestEl.textContent = best;

  let stack, current, score, speed, dir, state, raf, shake;
  let combo, bestCombo, mult;        // perfect-streak combo system
  // state: 'idle' | 'sliding' | 'dropping' | 'over'

  // Server-unit colours cycle for visual variety
  const HUES = ['#22C55E', '#3B82F6', '#06B6D4', '#8B5CF6', '#EAB308'];
  const PERFECT_REGROW = 14;         // px width recovered on a perfect drop
  const BONUS_GOLD = '#f4c542';      // colour of the bonus "blade server"

  function reset() {
    score = 0;
    speed = SPEED_BASE;
    shake = 0;
    combo = 0; bestCombo = 0; mult = 1;
    stack = [{ x: (W - BASE_W) / 2, w: BASE_W, hue: HUES[0] }];
    spawn();
    scoreEl.textContent = '0';
    if (comboEl) comboEl.textContent = '';
    state = 'sliding';
  }

  function spawn() {
    const top = stack[stack.length - 1];
    dir = Math.random() < 0.5 ? 1 : -1;
    // ~12% chance of a bonus golden blade server (worth 3x, glows)
    const bonus = stack.length > 2 && Math.random() < 0.12;
    current = {
      x: dir === 1 ? -top.w : W,
      w: top.w,
      hue: bonus ? BONUS_GOLD : HUES[stack.length % HUES.length],
      bonus
    };
  }

  // y-position (top-left) of the Nth unit from bottom (0 = base)
  function unitY(indexFromBottom) {
    return H - UNIT_H - indexFromBottom * UNIT_H;
  }

  function drop() {
    if (state !== 'sliding') return;
    const top = stack[stack.length - 1];
    const overlapL = Math.max(current.x, top.x);
    const overlapR = Math.min(current.x + current.w, top.x + top.w);
    const overlap  = overlapR - overlapL;

    if (overlap <= 0) {            // total miss → game over
      gameOver(false);
      return;
    }

    const perfect = Math.abs(current.x - top.x) < 4;
    if (perfect) {
      current.x = top.x;                          // snap
      // reward streak: grow width back a touch, raise multiplier
      combo++;
      bestCombo = Math.max(bestCombo, combo);
      mult = 1 + Math.floor(combo / 3);           // x2 at 3 perfects, x3 at 6...
      current.w = Math.min(current.w + PERFECT_REGROW, BASE_W);
      flashPerfect();
    } else {
      current.x = overlapL;
      current.w = overlap;                        // slice overhang
      combo = 0; mult = 1;                        // streak broken
    }

    stack.push({ x: current.x, w: current.w, hue: current.hue });

    // scoring: base 1, ×combo multiplier, ×3 for a bonus blade
    let gain = 1 * mult * (current.bonus ? 3 : 1);
    score += gain;
    scoreEl.textContent = score;
    if (comboEl) comboEl.textContent = combo >= 2 ? `x${mult} · ${combo} PERFECT` : '';
    if (current.bonus) logMsg(`rack_stacker: <span style="color:${BONUS_GOLD}">BLADE SERVER</span> bonus +${gain}`, 'success');
    shake = perfect ? 6 : 3;

    if (score >= ADMIN_SCORE && score - gain < ADMIN_SCORE)
      logMsg('rack_stacker: passed the ADMIN baseline (12U) &mdash; impressive', 'success');

    speed = SPEED_BASE + stack.length * 0.16;     // ramp by height, not score
    spawn();
    state = 'sliding';
  }

  let perfectFlash = 0;
  function flashPerfect() { perfectFlash = 12; }

  function gameOver(deployed) {
    state = 'over';
    cancelAnimationFrame(raf);
    finalEl.textContent = score;

    if (score > best) {
      best = score;
      bestEl.textContent = best;
      try { localStorage.setItem('rack_best', String(best)); } catch (e) {}
    }

    // Verdict + funny IT-flavoured copy gated on score
    let verdict, beat;
    if (score >= 20)      { verdict = 'SENIOR_INFRA_ENGINEER'; beat = 'Flawless. Change management would be proud.'; }
    else if (score >= ADMIN_SCORE) { verdict = 'ADMIN_BEATEN';   beat = `You beat the admin (${ADMIN_SCORE}U). Respect.`; }
    else if (score >= 6)  { verdict = 'RACK_DEPLOYED';           beat = `${ADMIN_SCORE - score}U short of the admin. Try again.`; }
    else if (score >= 1)  { verdict = 'CABLE_MANAGEMENT_NIGHTMARE'; beat = 'That rack is a fire hazard. Restack.'; }
    else                  { verdict = 'TICKET_ESCALATED';        beat = 'Dropped the very first unit. Bold.'; }

    verdictEl.textContent = verdict;
    beatEl.textContent = bestCombo >= 3 ? `${beat}  (best streak: ${bestCombo} perfect)` : beat;
    if (comboEl) comboEl.textContent = '';
    overOv.classList.remove('hidden');
    overOv.classList.add('flex');
    logMsg(`rack_stacker: run ended &mdash; ${score}U deployed`, score >= ADMIN_SCORE ? 'success' : 'info');
  }

  function loop() {
    // update
    if (state === 'sliding') {
      current.x += dir * speed;
      const top = stack[stack.length - 1];
      // bounce within a generous bound so it's always catchable
      if (current.x + current.w > W + 40) dir = -1;
      if (current.x < -40) dir = 1;
    }
    if (perfectFlash > 0) perfectFlash--;
    if (shake > 0) shake--;

    // draw
    ctx.clearRect(0, 0, W, H);
    const sx = shake > 0 ? (Math.random() - 0.5) * shake : 0;
    const sy = shake > 0 ? (Math.random() - 0.5) * shake : 0;
    ctx.save();
    ctx.translate(sx, sy);

    // rack rails (subtle side posts)
    ctx.strokeStyle = 'rgba(139,148,158,0.15)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 12; i++) {
      const y = H - i * UNIT_H;
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }

    // camera: if stack is tall, shift everything down so top stays visible
    const visibleRows = Math.floor(H / UNIT_H) - 2;
    const offset = Math.max(0, stack.length - visibleRows) * UNIT_H;

    // stacked units
    for (let i = 0; i < stack.length; i++) {
      drawUnit(stack[i], unitY(i) + offset);
    }
    // moving unit
    if (state === 'sliding') {
      drawUnit(current, unitY(stack.length) + offset, true);
    }

    // perfect flash text
    if (perfectFlash > 0) {
      ctx.fillStyle = `rgba(34,197,94,${perfectFlash / 12})`;
      ctx.font = 'bold 14px JetBrains Mono, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('PERFECT', W / 2, unitY(stack.length - 1) + offset - 8);
    }

    ctx.restore();
    if (state !== 'over') raf = requestAnimationFrame(loop);
  }

  function drawUnit(u, y, moving) {
    // bonus blade servers glow
    if (u.bonus) {
      ctx.save();
      ctx.shadowColor = u.hue;
      ctx.shadowBlur = moving ? 16 : 8;
    }
    // body
    ctx.fillStyle = moving ? u.hue : u.hue + 'cc';
    ctx.fillRect(u.x, y, u.w, UNIT_H - 3);
    // face detail: slots + LED
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    for (let v = u.x + 8; v < u.x + u.w - 8; v += 12) {
      ctx.fillRect(v, y + 6, 6, UNIT_H - 15);
    }
    ctx.fillStyle = u.bonus ? '#fff7d6' : (moving ? '#fff' : '#9be59b');
    ctx.fillRect(u.x + u.w - 7, y + 5, 3, 3);   // status LED
    // outline
    ctx.strokeStyle = u.bonus ? 'rgba(244,197,66,0.7)' : 'rgba(255,255,255,0.18)';
    ctx.lineWidth = 1;
    ctx.strokeRect(u.x + 0.5, y + 0.5, u.w - 1, UNIT_H - 4);
    if (u.bonus) ctx.restore();
  }

  // ── input ──
  function handleDrop() {
    if (state === 'sliding') drop();
  }
  canvas.addEventListener('click', handleDrop);
  document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && state === 'sliding') { e.preventDefault(); drop(); }
  });

  function startGame() {
    startOv.classList.add('hidden');
    overOv.classList.add('hidden');
    overOv.classList.remove('flex');
    reset();
    logMsg('rack_stacker: deployment started', 'info');
    cancelAnimationFrame(raf);
    loop();
  }

  document.getElementById('rack-start-btn').addEventListener('click', startGame);
  document.getElementById('rack-again').addEventListener('click', startGame);
  document.getElementById('rack-quit').addEventListener('click', () => {
    overOv.classList.add('hidden');
    overOv.classList.remove('flex');
    startOv.classList.remove('hidden');
    state = 'idle';
    ctx.clearRect(0, 0, W, H);
  });
})();


// ════════════════════════════════════════════════
// HERO TERMINAL CUBE (Three.js) — replaces pixel art
// Falls back to pixel Aa art if WebGL/Three is unavailable.
// ════════════════════════════════════════════════
(function () {
  const wrap = document.getElementById('hero-cube');
  const canvas = document.getElementById('hero-cube-canvas');
  const fallback = document.getElementById('hero-cube-fallback');
  if (!wrap || !canvas) return;

  function showFallback() {
    if (canvas) canvas.style.display = 'none';
    if (fallback) { fallback.classList.remove('hidden'); fallback.classList.add('flex'); }
  }

  // WebGL support check
  function webglOK() {
    try {
      const c = document.createElement('canvas');
      return !!(window.WebGLRenderingContext &&
        (c.getContext('webgl') || c.getContext('experimental-webgl')));
    } catch (e) { return false; }
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Three.js may still be loading (deferred). Wait for it, then init — or fall back.
  function whenReady(attempt) {
    if (typeof THREE !== 'undefined') return init();
    if (attempt > 40) return showFallback();          // ~4s grace then give up gracefully
    setTimeout(() => whenReady(attempt + 1), 100);
  }

  if (!webglOK()) { showFallback(); return; }
  // kick off once the page has loaded (so the deferred Three.js script is in)
  if (document.readyState === 'complete') whenReady(0);
  else window.addEventListener('load', () => whenReady(0));

  function init() {
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    } catch (e) { return showFallback(); }

    const SIZE = 200;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(SIZE, SIZE, false);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 5.2);

    // ── Build a terminal-window texture for a cube face ──
    function faceTexture(drawFn) {
      const c = document.createElement('canvas');
      c.width = c.height = 256;
      const g = c.getContext('2d');
      // panel bg
      g.fillStyle = '#0b0e0d';
      g.fillRect(0, 0, 256, 256);
      // subtle inner border
      g.strokeStyle = 'rgba(34,197,94,0.35)';
      g.lineWidth = 4;
      g.strokeRect(8, 8, 240, 240);
      // window title bar
      g.fillStyle = 'rgba(34,197,94,0.10)';
      g.fillRect(8, 8, 240, 34);
      const dots = ['#ff5f56', '#ffbd2e', '#27c93f'];
      dots.forEach((col, i) => { g.fillStyle = col; g.beginPath(); g.arc(28 + i * 18, 25, 5, 0, Math.PI * 2); g.fill(); });
      g.fillStyle = 'rgba(139,148,158,0.8)';
      g.font = '13px "JetBrains Mono", monospace';
      g.textAlign = 'right';
      g.fillText('aayush_os', 240, 30);
      g.textAlign = 'left';
      drawFn(g);
      const tex = new THREE.CanvasTexture(c);
      tex.anisotropy = 4;
      return tex;
    }

    const green = '#22C55E', dim = '#7ee2a8', mut = '#8B949E';
    const faces = [
      // +X
      faceTexture(g => { g.fillStyle = green; g.font = 'bold 30px "JetBrains Mono",monospace';
        g.fillText('root@', 26, 96); g.fillText('aayush', 26, 132);
        g.fillStyle = dim; g.font = '20px "JetBrains Mono",monospace'; g.fillText(':~$ _', 26, 176); }),
      // -X
      faceTexture(g => { g.fillStyle = green; g.font = 'bold 104px "JetBrains Mono",monospace';
        g.fillText('Aa', 60, 178); }),
      // +Y
      faceTexture(g => { g.fillStyle = dim; g.font = '17px "JetBrains Mono",monospace';
        const rows = [['OS', 'AAYUSH_OS'], ['SHELL', 'zsh'], ['ROLE', 'IT /DevOps'], ['STACK', 'M365·Azure']];
        rows.forEach((r, i) => { g.fillStyle = green; g.fillText(r[0], 26, 86 + i * 30);
          g.fillStyle = mut; g.fillText(': ' + r[1], 120, 86 + i * 30); }); }),
      // -Y
      faceTexture(g => { g.fillStyle = green; g.font = 'bold 64px "JetBrains Mono",monospace';
        g.fillText('</>', 56, 150); g.font = '18px "JetBrains Mono",monospace';
        g.fillStyle = dim; g.fillText('build · ship · fix', 40, 190); }),
      // +Z
      faceTexture(g => { g.fillStyle = green; g.font = '16px "JetBrains Mono",monospace';
        const lines = ['> whoami', 'aayush acharya', '> uptime', 'always learning', '> _'];
        lines.forEach((l, i) => g.fillText(l, 24, 80 + i * 26)); }),
      // -Z
      faceTexture(g => { g.fillStyle = green; g.font = 'bold 22px "JetBrains Mono",monospace';
        g.fillText('AAYUSH', 60, 110); g.fillText('_ACHARYA', 40, 140);
        g.fillStyle = dim; g.font = '16px "JetBrains Mono",monospace'; g.fillText('_OS', 100, 168); }),
    ];

    const materials = faces.map(t => new THREE.MeshBasicMaterial({ map: t }));
    const cube = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.2, 2.2), materials);
    scene.add(cube);

    // glowing green wireframe edges
    const edges = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(2.22, 2.22, 2.22)),
      new THREE.LineBasicMaterial({ color: 0x22C55E, transparent: true, opacity: 0.9 })
    );
    cube.add(edges);

    cube.rotation.set(-0.5, 0.6, 0);

    // ── Grab-and-drag rotation with inertia ──
    let dragging = false, lastX = 0, lastY = 0;
    let velX = 0, velY = 0;          // angular velocity (radians/frame)
    let idleSpin = reduceMotion ? 0 : 0.0035;
    let lastInteract = 0;

    function pointerDown(e) {
      dragging = true;
      const p = e.touches ? e.touches[0] : e;
      lastX = p.clientX; lastY = p.clientY;
      velX = velY = 0;
      wrap.style.cursor = 'grabbing';
      lastInteract = Date.now();
    }
    function pointerMove(e) {
      if (!dragging) return;
      const p = e.touches ? e.touches[0] : e;
      const dx = p.clientX - lastX, dy = p.clientY - lastY;
      lastX = p.clientX; lastY = p.clientY;
      // drag maps to rotation; record as velocity for inertia
      velY = dx * 0.008;
      velX = dy * 0.008;
      cube.rotation.y += velY;
      cube.rotation.x += velX;
      lastInteract = Date.now();
      if (e.cancelable) e.preventDefault();
    }
    function pointerUp() {
      if (!dragging) return;
      dragging = false;
      wrap.style.cursor = 'grab';
    }

    wrap.style.cursor = 'grab';
    canvas.addEventListener('mousedown', pointerDown);
    window.addEventListener('mousemove', pointerMove, { passive: false });
    window.addEventListener('mouseup', pointerUp);
    canvas.addEventListener('touchstart', pointerDown, { passive: false });
    window.addEventListener('touchmove', pointerMove, { passive: false });
    window.addEventListener('touchend', pointerUp);

    // pause when off-screen or tab hidden (perf)
    let visible = true, running = true, raf;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible && running) loop(); })
        .observe(wrap);
    }
    document.addEventListener('visibilitychange', () => {
      running = !document.hidden; if (running && visible) loop();
    });

    function loop() {
      if (!running || !visible) return;
      raf = requestAnimationFrame(loop);

      if (!dragging) {
        // apply inertia from the throw
        cube.rotation.y += velY;
        cube.rotation.x += velX;
        velX *= 0.94; velY *= 0.94;                 // friction
        if (Math.abs(velX) < 0.0002) velX = 0;
        if (Math.abs(velY) < 0.0002) velY = 0;
        // resume gentle auto-spin only after a short idle (so it doesn't fight the user)
        const idle = Date.now() - lastInteract > 1500;
        if (idle && velX === 0 && velY === 0) {
          cube.rotation.y += idleSpin;
          cube.rotation.x += idleSpin * 0.3;
          // ease x back toward a pleasant tilt
          cube.rotation.x += (-0.5 - cube.rotation.x) * 0.01;
        }
      }
      renderer.render(scene, camera);
    }
    loop();
  }
})();


// ════════════════════════════════════════════════
// GAME_ROOM TERMINAL FX — Matrix Rain + CRT Mode
// ════════════════════════════════════════════════
(function () {
  const MATRIX_KEY = 'aayush_matrix_rain';
  const CRT_KEY = 'aayush_crt_mode';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const matrixBtns = Array.from(document.querySelectorAll('[data-fx-toggle="matrix"]'));
  const crtBtns = Array.from(document.querySelectorAll('[data-fx-toggle="crt"]'));

  // CRT overlay element (pure CSS, pointer-events: none)
  let crtOverlay = document.getElementById('crt-mode-overlay');
  if (!crtOverlay) {
    crtOverlay = document.createElement('div');
    crtOverlay.id = 'crt-mode-overlay';
    crtOverlay.setAttribute('aria-hidden', 'true');
    document.body.appendChild(crtOverlay);
  }

  // Matrix rain canvas behind content
  let canvas = document.getElementById('matrix-rain-canvas');
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.id = 'matrix-rain-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.insertBefore(canvas, document.body.firstChild);
  }
  const ctx = canvas.getContext('2d');
  const CHARS = 'アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789AAYUSH';
  const FONT_SIZE = 15;
  let cols = 0;
  let drops = [];
  let matrixOn = false;
  let crtOn = false;
  let rafId = null;
  let lastFrame = 0;
  const FRAME_MS = 1000 / 30; // ~30fps cap for battery & smoothness

  function resizeMatrix() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w;
    canvas.height = h;
    cols = Math.max(1, Math.floor(w / FONT_SIZE));
    drops = Array.from({ length: cols }, () => Math.floor(Math.random() * (h / FONT_SIZE)));
    if (matrixOn && reducedMotion) drawMatrixFrame(true);
  }

  function drawMatrixFrame(staticPass) {
    if (!ctx) return;
    if (staticPass) {
      ctx.fillStyle = '#0b0d0b';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    } else {
      ctx.fillStyle = 'rgba(13, 13, 13, 0.12)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    ctx.fillStyle = '#22C55E';
    ctx.font = `${FONT_SIZE}px "JetBrains Mono", monospace`;
    for (let i = 0; i < cols; i++) {
      const ch = CHARS[Math.floor(Math.random() * CHARS.length)];
      const x = i * FONT_SIZE;
      const y = drops[i] * FONT_SIZE;
      ctx.fillText(ch, x, y);
      if (y > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      } else {
        drops[i]++;
      }
    }
  }

  function matrixLoop(ts) {
    if (!matrixOn || document.hidden || reducedMotion) {
      rafId = null;
      return;
    }
    rafId = requestAnimationFrame(matrixLoop);
    if (ts - lastFrame < FRAME_MS) return;
    lastFrame = ts;
    drawMatrixFrame(false);
  }

  function setMatrix(on) {
    matrixOn = !!on;
    document.documentElement.classList.toggle('matrix-rain-on', matrixOn);
    try { localStorage.setItem(MATRIX_KEY, matrixOn ? '1' : '0'); } catch (e) {}
    matrixBtns.forEach(btn => {
      btn.setAttribute('aria-pressed', matrixOn ? 'true' : 'false');
      btn.textContent = matrixOn ? '[ MATRIX_RAIN: ON ]' : '[ MATRIX_RAIN: OFF ]';
    });
    if (matrixOn) {
      resizeMatrix();
      if (reducedMotion) {
        drawMatrixFrame(true);
      } else if (!rafId) {
        lastFrame = 0;
        rafId = requestAnimationFrame(matrixLoop);
      }
    } else {
      if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
      if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  function setCrt(on) {
    crtOn = !!on;
    document.documentElement.classList.toggle('crt-mode-on', crtOn);
    try { localStorage.setItem(CRT_KEY, crtOn ? '1' : '0'); } catch (e) {}
    crtBtns.forEach(btn => {
      btn.setAttribute('aria-pressed', crtOn ? 'true' : 'false');
      btn.textContent = crtOn ? '[ CRT_MODE: ON ]' : '[ CRT_MODE: OFF ]';
    });
  }

  matrixBtns.forEach(btn => btn.addEventListener('click', () => setMatrix(!matrixOn)));
  crtBtns.forEach(btn => btn.addEventListener('click', () => setCrt(!crtOn)));

  window.addEventListener('resize', () => {
    if (matrixOn) resizeMatrix();
  });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && matrixOn && !reducedMotion && !rafId) {
      lastFrame = 0;
      rafId = requestAnimationFrame(matrixLoop);
    }
  });

  // Restore saved states (default OFF)
  let savedMatrix = false, savedCrt = false;
  try {
    savedMatrix = localStorage.getItem(MATRIX_KEY) === '1';
    savedCrt = localStorage.getItem(CRT_KEY) === '1';
  } catch (e) {}
  setMatrix(savedMatrix);
  setCrt(savedCrt);
})();


// ════════════════════════════════════════════════
// KONAMI CODE EASTER EGG (↑↑↓↓←→←→BA)
// ════════════════════════════════════════════════
(function () {
  const SEQ = [
    'arrowup', 'arrowup', 'arrowdown', 'arrowdown',
    'arrowleft', 'arrowright', 'arrowleft', 'arrowright',
    'b', 'a'
  ];
  const MSG = 'CHEAT_CODE_ACCEPTED // +30 LIVES';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let pos = 0;
  let activeTimer = null;

  let toast = document.getElementById('konami-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'konami-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }

  function triggerKonami() {
    const out = document.getElementById('konami-output');
    const targetBox = document.querySelector('#game-room .glass') || document.getElementById('arcade');
    if (activeTimer) clearTimeout(activeTimer);

    if (targetBox) {
      targetBox.classList.remove('konami-glitch');
      void targetBox.offsetWidth;
      targetBox.classList.add('konami-glitch');
    }

    toast.textContent = '';
    toast.classList.add('show');

    if (reducedMotion) {
      toast.textContent = MSG;
      if (out) out.textContent = MSG;
    } else {
      typeText(toast, MSG, 28);
      if (out) typeText(out, MSG, 28);
    }

    if (typeof logMsg === 'function') {
      logMsg(MSG, 'success');
    }

    activeTimer = setTimeout(() => {
      if (targetBox) targetBox.classList.remove('konami-glitch');
      toast.classList.remove('show');
    }, 2600);
  }

  document.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    const key = (e.key || '').toLowerCase();
    if (key === SEQ[pos]) {
      pos++;
      if (pos === SEQ.length) {
        pos = 0;
        triggerKonami();
      }
    } else {
      pos = key === SEQ[0] ? 1 : 0;
    }
  });
})();
