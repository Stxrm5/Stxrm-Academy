/* ============================================================
   STXRM ACADEMY — 3D Spinning Carousel
   Depends on: Chart.js (CDN), data.js (PLAYERS array)
   ============================================================ */

const DOT_COLOURS = ['#374151', '#00b4cc', '#00e5ff'];

function initCarousel() {
  const carousel = document.getElementById('carousel3d');
  const wrap     = document.getElementById('carouselWrap');
  const dotsEl   = document.getElementById('dots');
  if (!carousel || !wrap || !dotsEl) return;

  const N         = PLAYERS.length;
  const angleStep = 360 / N;
  const radius    = 360;
  let totalAngle  = 0;

  // Build cards
  PLAYERS.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'player-card';
    const cid = 'pc_' + i;

    const avatarInner = p.photo
      ? `<img src="${p.photo}" alt="${p.name}">`
      : p.initials;

    card.innerHTML = `
      <div class="pc-top">
        <div class="pc-avatar" style="background:${p.color}">${avatarInner}</div>
        <div class="pc-info">
          <div class="pc-name">${p.name}</div>
          <div class="pc-role">${p.role}</div>
        </div>
      </div>
      <div class="pc-milestones">
        ${p.milestones.map((m, mi) => `
          <div style="display:flex;flex-direction:column;">
            <div class="milestone-row">
              <div class="ms-dot" style="background:${DOT_COLOURS[mi]}"></div>
              <div class="ms-session">${m.s}</div>
              <div class="ms-rank">${m.r}</div>
            </div>
            ${mi < 2 ? '<div class="ms-connector"></div>' : ''}
          </div>`).join('')}
      </div>
      <div class="pc-chart-wrap"><canvas id="${cid}"></canvas></div>
      <div class="pc-quote">"${p.quote}"</div>
      <div class="pc-sessions-badge">${p.sessions}</div>`;

    card.style.transform = `rotateY(${angleStep * i}deg) translateZ(${radius}px)`;
    carousel.appendChild(card);
  });

  // Build dots
  for (let i = 0; i < N; i++) {
    const d = document.createElement('div');
    d.className = 'dot';
    d.onclick = () => spinTo(i);
    dotsEl.appendChild(d);
  }

  function getActive() {
    return (Math.round((-totalAngle / angleStep) % N) + N) % N;
  }

  function updateVisuals(animated) {
    carousel.style.transition = animated
      ? 'transform 0.55s cubic-bezier(0.25,0.46,0.45,0.94)'
      : 'none';
    carousel.style.transform = `rotateY(${totalAngle}deg)`;

    const active = getActive();
    carousel.querySelectorAll('.player-card').forEach((c, i) => {
      const diff   = ((i - active) % N + N) % N;
      const facing = diff <= N / 2 ? diff : N - diff;
      c.style.opacity     = facing === 0 ? 1 : facing === 1 ? 0.5 : facing === 2 ? 0.15 : 0.03;
      c.style.borderColor = facing === 0 ? '#00e5ff' : '#1f2937';
      c.style.boxShadow   = facing === 0 ? '0 0 28px #00e5ff1a' : 'none';
    });

    dotsEl.querySelectorAll('.dot')
      .forEach((d, i) => d.classList.toggle('active', i === active));
  }

  function spinTo(idx) {
    const cur = getActive();
    let delta = idx - cur;
    if (delta >  N / 2) delta -= N;
    if (delta < -N / 2) delta += N;
    totalAngle -= delta * angleStep;
    updateVisuals(true);
  }

  function spinBy(delta) {
    totalAngle -= delta * angleStep;
    updateVisuals(true);
  }

  updateVisuals(false);

  // Charts
  setTimeout(() => {
    if (typeof Chart === 'undefined') return;
    PLAYERS.forEach((p, i) => {
      const ctx = document.getElementById('pc_' + i);
      if (!ctx) return;
      new Chart(ctx, {
        type: 'line',
        data: {
          labels: p.data.map((_, j) => j),
          datasets: [{
            data: p.data,
            borderColor: '#00e5ff',
            borderWidth: 1.5,
            pointRadius: 0,
            tension: 0.4,
            fill: true,
            backgroundColor: 'rgba(0,229,255,0.06)'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          animation: false,
          plugins: { legend: { display: false }, tooltip: { enabled: false } },
          scales:  { x: { display: false }, y: { display: false } }
        }
      });
    });
  }, 200);

  // Arrow buttons
  document.getElementById('prev')?.addEventListener('click', () => spinBy(-1));
  document.getElementById('next')?.addEventListener('click', () => spinBy(1));

  // Drag (mouse)
  let dragStartX = 0, dragging = false, lastAngle = 0, lastX = 0, velocity = 0;

  wrap.addEventListener('mousedown', e => {
    dragging = true; dragStartX = e.clientX; lastAngle = totalAngle; lastX = e.clientX; velocity = 0;
    wrap.classList.add('dragging');
    carousel.style.transition = 'none';
  });
  window.addEventListener('mousemove', e => {
    if (!dragging) return;
    velocity = e.clientX - lastX; lastX = e.clientX;
    totalAngle = lastAngle + (e.clientX - dragStartX) * 0.35;
    updateVisuals(false);
  });
  window.addEventListener('mouseup', () => {
    if (!dragging) return;
    dragging = false;
    wrap.classList.remove('dragging');
    const m = Math.round(velocity * 0.12);
    totalAngle = -(Math.round(-totalAngle / angleStep) - m) * angleStep;
    updateVisuals(true);
  });

  // Drag (touch)
  wrap.addEventListener('touchstart', e => {
    dragStartX = e.touches[0].clientX; lastAngle = totalAngle;
    lastX = e.touches[0].clientX; velocity = 0;
    carousel.style.transition = 'none';
  }, { passive: true });
  wrap.addEventListener('touchmove', e => {
    velocity = e.touches[0].clientX - lastX; lastX = e.touches[0].clientX;
    totalAngle = lastAngle + (e.touches[0].clientX - dragStartX) * 0.35;
    updateVisuals(false);
  }, { passive: true });
  wrap.addEventListener('touchend', () => {
    const m = Math.round(velocity * 0.12);
    totalAngle = -(Math.round(-totalAngle / angleStep) - m) * angleStep;
    updateVisuals(true);
  });
}

document.addEventListener('DOMContentLoaded', initCarousel);
