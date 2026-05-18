/* ============================================================
   STXRM ACADEMY — Flat Carousel with Infinite Loop
   Depends on: Chart.js (CDN), data.js (PLAYERS array)
   ============================================================ */

const DOT_COLOURS = ['#374151', '#00b4cc', '#00e5ff'];
const CARD_W = 280, GAP = 24, STEP = CARD_W + GAP;

function initCarousel() {
  const track    = document.getElementById('track');
  const viewport = document.getElementById('viewport');
  const dotsEl   = document.getElementById('dots');
  if (!track || !viewport || !dotsEl) return;

  const N = PLAYERS.length;
  const allCards = [];

  // Build 3 sets: [left-clone | real | right-clone]
  for (let set = 0; set < 3; set++) {
    PLAYERS.forEach((p, i) => {
      const card = document.createElement('div');
      card.className = 'player-card';
      const cid = `c_${set}_${i}`;
      const avatarInner = p.photo ? `<img src="${p.photo}" alt="${p.name}">` : p.initials;
      card.innerHTML = `
        <div class="pc-top">
          <div class="pc-avatar" style="background:${p.color}">${avatarInner}</div>
          <div class="pc-info"><div class="pc-name">${p.name}</div><div class="pc-role">${p.role}</div></div>
        </div>
        <div class="pc-milestones">
          ${p.milestones.map((m, mi) => `
            <div style="display:flex;flex-direction:column;">
              <div class="milestone-row">
                <div class="ms-dot" style="background:${DOT_COLOURS[mi]}"></div>
                <div class="ms-session">${m.s}</div>
                <div class="ms-rank">${m.r}</div>
              </div>${mi < 2 ? '<div class="ms-connector"></div>' : ''}
            </div>`).join('')}
        </div>
        <div class="pc-chart-wrap"><canvas id="${cid}"></canvas></div>
        <div class="pc-quote">"${p.quote}"</div>
        <div class="pc-sessions-badge">${p.sessions}</div>`;
      track.appendChild(card);
      allCards.push(card);
    });
  }

  // Dots
  PLAYERS.forEach((_, i) => {
    const d = document.createElement('div');
    d.className = 'dot';
    d.onclick = () => goTo(N + i, true);
    dotsEl.appendChild(d);
  });

  let current = N;
  let transitioning = false;

  function vpW() { return viewport.offsetWidth || 900; }

  function updateStyles(animated) {
    const offset = (vpW() / 2) - (current * STEP) - (CARD_W / 2);
    track.style.transition = animated ? 'margin-left 0.5s cubic-bezier(0.25, 0.1, 0.25, 1)' : 'none';
    track.style.marginLeft = offset + 'px';
    allCards.forEach((card, i) => {
      const dist = Math.abs(i - current);
      card.style.transform   = `scale(${dist === 0 ? 1 : dist === 1 ? 0.87 : 0.76})`;
      card.style.opacity     = dist === 0 ? 1 : dist === 1 ? 0.45 : dist === 2 ? 0.2 : 0.06;
      card.style.borderColor = dist === 0 ? '#00e5ff' : '#1f2937';
      card.style.boxShadow   = dist === 0 ? '0 0 36px #00e5ff1a' : 'none';
    });
    const realIdx = (current - N + N * 100) % N;
    dotsEl.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === realIdx));
  }

  function goTo(idx, animated) {
    current = idx;
    updateStyles(animated !== false);
    if (animated !== false) {
      transitioning = true;
      setTimeout(() => {
        const realIdx = ((current - N) % N + N) % N;
        current = N + realIdx;
        updateStyles(false);
        transitioning = false;
      }, 520);
    }
  }

  updateStyles(false);

  // Charts
  setTimeout(() => {
    if (typeof Chart === 'undefined') return;
    for (let set = 0; set < 3; set++) {
      PLAYERS.forEach((p, i) => {
        const ctx = document.getElementById(`c_${set}_${i}`);
        if (!ctx) return;
        new Chart(ctx, {
          type: 'line',
          data: {
            labels: p.data.map((_, j) => j),
            datasets: [{ data: p.data, borderColor: '#00e5ff', borderWidth: 2, pointRadius: 0, tension: 0.4, fill: true, backgroundColor: 'rgba(0,229,255,0.07)' }]
          },
          options: { responsive: true, maintainAspectRatio: false, animation: false, plugins: { legend: { display: false }, tooltip: { enabled: false } }, scales: { x: { display: false }, y: { display: false } } }
        });
      });
    }
  }, 200);

  document.getElementById('prev')?.addEventListener('click', () => { if (!transitioning) goTo(current - 1, true); });
  document.getElementById('next')?.addEventListener('click', () => { if (!transitioning) goTo(current + 1, true); });

  let dragStartX = 0, dragging = false, lastX = 0, lastDx = 0;

  function startDrag(x) {
    if (transitioning) return;
    dragging = true;
    dragStartX = lastX = x;
    lastDx = 0;
    document.body.style.userSelect = 'none';
    document.body.style.webkitUserSelect = 'none';
    viewport.style.cursor = 'grabbing';
  }
  function moveDrag(x) {
    if (!dragging) return;
    lastDx = x - lastX;
    lastX = x;
    const offset = (vpW() / 2) - (current * STEP) - (CARD_W / 2) + (x - dragStartX);
    track.style.transition = 'none';
    track.style.marginLeft = offset + 'px';
  }
  function endDrag(x) {
    if (!dragging) return;
    dragging = false;
    document.body.style.userSelect = '';
    document.body.style.webkitUserSelect = '';
    viewport.style.cursor = 'grab';
    const steps    = -Math.round((x - dragStartX) / STEP);
    const momentum = Math.round(lastDx / -60);
    goTo(current + steps + momentum, true);
  }

  viewport.addEventListener('mousedown',  e => { e.preventDefault(); startDrag(e.clientX); });
  window.addEventListener('mousemove',    e => moveDrag(e.clientX));
  window.addEventListener('mouseup',      e => endDrag(e.clientX));
  viewport.addEventListener('touchstart', e => startDrag(e.touches[0].clientX),          { passive: true });
  viewport.addEventListener('touchmove',  e => moveDrag(e.touches[0].clientX),           { passive: true });
  viewport.addEventListener('touchend',   e => endDrag(e.changedTouches[0].clientX));
  window.addEventListener('resize', () => updateStyles(false));
}

document.addEventListener('DOMContentLoaded', initCarousel);
