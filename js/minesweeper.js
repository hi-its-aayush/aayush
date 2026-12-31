/* ═══════════════════════════════════════════════
   MINESWEEPER — AAYUSH_ACHARYA_OS Arcade Module
   Beginner 9x9/10 mines, Intermediate 16x16/40 mines
   First click safe, flood-fill, Flag Mode, keyboard nav
   ═══════════════════════════════════════════════ */
(function () {
  const boardEl = document.getElementById('ms-board');
  if (!boardEl) return;

  const minesEl = document.getElementById('ms-mines');
  const timerEl = document.getElementById('ms-timer');
  const bestEl = document.getElementById('ms-best');
  const statusEl = document.getElementById('ms-status');
  const flagBtn = document.getElementById('ms-flag-mode');
  const restartBtn = document.getElementById('ms-restart');
  const diffBtns = Array.from(document.querySelectorAll('[data-ms-diff]'));

  const CONFIGS = {
    beginner: { rows: 9, cols: 9, mines: 10, key: 'ms_best_beginner' },
    intermediate: { rows: 16, cols: 16, mines: 40, key: 'ms_best_intermediate' },
  };

  let difficulty = 'beginner';
  let rows = 9, cols = 9, totalMines = 10;
  let grid = [];
  let firstClick = true;
  let gameOver = false;
  let won = false;
  let flagMode = false;
  let flagsPlaced = 0;
  let revealedCount = 0;
  let seconds = 0;
  let timerId = null;

  function getBest(diff) {
    try {
      const v = parseInt(localStorage.getItem(CONFIGS[diff].key) || '', 10);
      return Number.isFinite(v) && v >= 0 ? v : null;
    } catch (e) {
      return null;
    }
  }

  function saveBest(diff, sec) {
    const prev = getBest(diff);
    if (prev === null || sec < prev) {
      try { localStorage.setItem(CONFIGS[diff].key, String(sec)); } catch (e) {}
      return sec;
    }
    return prev;
  }

  function updateBestUI() {
    const b = getBest(difficulty);
    bestEl.textContent = b !== null ? `${b}s` : '--';
  }

  function formatTime(s) {
    return String(Math.min(999, s)).padStart(3, '0') + 's';
  }

  function stopTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function startTimer() {
    if (timerId) return;
    timerId = setInterval(() => {
      seconds++;
      timerEl.textContent = formatTime(seconds);
    }, 1000);
  }

  function inBounds(r, c) {
    return r >= 0 && r < rows && c >= 0 && c < cols;
  }

  function neighbors(r, c) {
    const out = [];
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (dr === 0 && dc === 0) continue;
        const nr = r + dr, nc = c + dc;
        if (inBounds(nr, nc)) out.push([nr, nc]);
      }
    }
    return out;
  }

  function placeMinesSafe(safeR, safeC) {
    const excluded = new Set([`${safeR},${safeC}`]);
    neighbors(safeR, safeC).forEach(([nr, nc]) => excluded.add(`${nr},${nc}`));

    const candidates = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (!excluded.has(`${r},${c}`)) candidates.push([r, c]);
      }
    }
    // Fisher-Yates shuffle
    for (let i = candidates.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
    }
    const count = Math.min(totalMines, candidates.length);
    for (let i = 0; i < count; i++) {
      const [mr, mc] = candidates[i];
      grid[mr][mc].mine = true;
    }
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (grid[r][c].mine) continue;
        let adj = 0;
        neighbors(r, c).forEach(([nr, nc]) => { if (grid[nr][nc].mine) adj++; });
        grid[r][c].adj = adj;
      }
    }
  }

  function renderCell(r, c) {
    const cell = grid[r][c];
    const btn = cell.el;
    btn.className = 'ms-cell';
    btn.textContent = '';

    if (cell.revealed) {
      btn.classList.add('revealed');
      if (cell.mine) {
        btn.classList.add(cell.hit ? 'mine-hit' : 'mine');
        btn.textContent = '*';
        btn.setAttribute('aria-label', `Row ${r + 1} Col ${c + 1}: mine`);
      } else if (cell.adj > 0) {
        btn.classList.add(`ms-n${cell.adj}`);
        btn.textContent = String(cell.adj);
        btn.setAttribute('aria-label', `Row ${r + 1} Col ${c + 1}: ${cell.adj} adjacent mines`);
      } else {
        btn.setAttribute('aria-label', `Row ${r + 1} Col ${c + 1}: empty`);
      }
    } else if (cell.flagged) {
      btn.classList.add('flagged');
      btn.textContent = 'F';
      btn.setAttribute('aria-label', `Row ${r + 1} Col ${c + 1}: flagged`);
    } else {
      btn.setAttribute('aria-label', `Row ${r + 1} Col ${c + 1}: hidden`);
    }
  }

  function revealFlood(startR, startC) {
    const queue = [[startR, startC]];
    while (queue.length) {
      const [r, c] = queue.shift();
      const cell = grid[r][c];
      if (cell.revealed || cell.flagged || cell.mine) continue;
      cell.revealed = true;
      revealedCount++;
      renderCell(r, c);
      if (cell.adj === 0) {
        neighbors(r, c).forEach(([nr, nc]) => {
          const n = grid[nr][nc];
          if (!n.revealed && !n.flagged && !n.mine) queue.push([nr, nc]);
        });
      }
    }
  }

  function checkWin() {
    const safeCells = rows * cols - totalMines;
    if (revealedCount >= safeCells) {
      gameOver = true;
      won = true;
      stopTimer();
      // Auto-flag remaining mines
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (grid[r][c].mine && !grid[r][c].flagged) {
            grid[r][c].flagged = true;
            flagsPlaced++;
            renderCell(r, c);
          }
        }
      }
      minesEl.textContent = '0';
      const best = saveBest(difficulty, seconds);
      bestEl.textContent = `${best}s`;
      statusEl.textContent = `SYSTEM_CLEARED // ${seconds}s (BEST: ${best}s)`;
      statusEl.className = 'ms-status win font-mono text-xs';
      if (typeof logMsg === 'function') logMsg(`minesweeper: SYSTEM_CLEARED in ${seconds}s`, 'success');
    }
  }

  function triggerLose(hitR, hitC) {
    gameOver = true;
    won = false;
    stopTimer();
    grid[hitR][hitC].hit = true;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (grid[r][c].mine) {
          grid[r][c].revealed = true;
          renderCell(r, c);
        }
      }
    }
    statusEl.textContent = 'BOOM // GAME_OVER — click RESTART to try again';
    statusEl.className = 'ms-status lose font-mono text-xs';
    if (typeof logMsg === 'function') logMsg('minesweeper: BOOM // GAME_OVER', 'error');
  }

  function toggleFlag(r, c) {
    if (gameOver) return;
    const cell = grid[r][c];
    if (cell.revealed) return;
    cell.flagged = !cell.flagged;
    flagsPlaced += cell.flagged ? 1 : -1;
    minesEl.textContent = String(totalMines - flagsPlaced);
    renderCell(r, c);
  }

  function handleReveal(r, c) {
    if (gameOver) return;
    const cell = grid[r][c];
    if (cell.revealed || cell.flagged) return;

    if (firstClick) {
      firstClick = false;
      placeMinesSafe(r, c);
      startTimer();
    }

    if (cell.mine) {
      triggerLose(r, c);
      return;
    }

    revealFlood(r, c);
    checkWin();
  }

  function initGame(diff) {
    difficulty = diff || difficulty;
    const cfg = CONFIGS[difficulty];
    rows = cfg.rows;
    cols = cfg.cols;
    totalMines = cfg.mines;
    firstClick = true;
    gameOver = false;
    won = false;
    flagsPlaced = 0;
    revealedCount = 0;
    seconds = 0;
    stopTimer();

    minesEl.textContent = String(totalMines);
    timerEl.textContent = '000s';
    updateBestUI();
    statusEl.className = 'ms-status hidden font-mono text-xs';
    statusEl.textContent = '';

    diffBtns.forEach(b => {
      b.setAttribute('aria-pressed', b.getAttribute('data-ms-diff') === difficulty ? 'true' : 'false');
    });

    boardEl.className = 'ms-board' + (difficulty === 'intermediate' ? ' ms-intermediate' : '');
    boardEl.style.gridTemplateColumns = `repeat(${cols}, auto)`;
    boardEl.innerHTML = '';

    grid = [];
    for (let r = 0; r < rows; r++) {
      const rowArr = [];
      for (let c = 0; c < cols; c++) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ms-cell';
        btn.dataset.r = String(r);
        btn.dataset.c = String(c);
        btn.setAttribute('role', 'gridcell');
        btn.setAttribute('aria-label', `Row ${r + 1} Col ${c + 1}: hidden`);

        btn.addEventListener('click', () => {
          if (flagMode) toggleFlag(r, c);
          else handleReveal(r, c);
        });
        btn.addEventListener('contextmenu', (e) => {
          e.preventDefault();
          toggleFlag(r, c);
        });
        btn.addEventListener('keydown', (e) => {
          const k = e.key;
          if (k === 'f' || k === 'F') {
            e.preventDefault();
            toggleFlag(r, c);
          } else if (k === 'ArrowRight' && inBounds(r, c + 1)) {
            e.preventDefault();
            grid[r][c + 1].el.focus();
          } else if (k === 'ArrowLeft' && inBounds(r, c - 1)) {
            e.preventDefault();
            grid[r][c - 1].el.focus();
          } else if (k === 'ArrowDown' && inBounds(r + 1, c)) {
            e.preventDefault();
            grid[r + 1][c].el.focus();
          } else if (k === 'ArrowUp' && inBounds(r - 1, c)) {
            e.preventDefault();
            grid[r - 1][c].el.focus();
          }
        });

        boardEl.appendChild(btn);
        rowArr.push({ mine: false, adj: 0, revealed: false, flagged: false, hit: false, el: btn });
      }
      grid.push(rowArr);
    }
  }

  flagBtn.addEventListener('click', () => {
    flagMode = !flagMode;
    flagBtn.setAttribute('aria-pressed', flagMode ? 'true' : 'false');
    flagBtn.textContent = flagMode ? '[ FLAG_MODE: ON ]' : '[ FLAG_MODE: OFF ]';
  });

  restartBtn.addEventListener('click', () => initGame(difficulty));

  diffBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      initGame(btn.getAttribute('data-ms-diff'));
    });
  });

  // Expose minimal state helper for automated QA (read-only mine coords check)
  window.__msDebug = () => ({
    difficulty,
    rows,
    cols,
    totalMines,
    firstClick,
    gameOver,
    won,
    flagMode,
    revealedCount,
    mines: grid.flatMap((row, r) => row.map((cell, c) => (cell.mine ? [r, c] : null)).filter(Boolean)),
  });

  initGame('beginner');
})();
