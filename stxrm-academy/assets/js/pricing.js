/* ============================================================
   STXRM ACADEMY — Pricing / Audience Switcher
   ============================================================ */

function buildStats(stats) {
  document.getElementById('statsBar').innerHTML = stats
    .map(s => `<div class="stat"><div class="stat-num">${s.n}</div><div class="stat-label">${s.l}</div></div>`)
    .join('');
}

function buildPricing(pkgs) {
  document.getElementById('pricingGrid').innerHTML = pkgs.map(p => `
    <div class="pkg ${p.mid ? 'mid' : ''}">
      ${p.tag ? `<div class="pkg-tag">${p.tag}</div>` : ''}
      <div class="pkg-sessions">${p.sessions}</div>
      <div class="pkg-discount">${p.discount || '&nbsp;'}</div>
      <div class="pkg-price-row">
        <span class="pkg-price-currency">€</span>
        <span class="pkg-price-number">${p.price}</span>
      </div>
      <div class="pkg-per">${p.per}</div>
      <div class="pkg-was">${p.was ? `<s>${p.was}</s>` : '&nbsp;'}</div>
      <hr class="pkg-divider">
      ${p.features.map(f => `<div class="pkg-feature">${f}</div>`).join('')}
      <button class="pkg-btn ${p.btnClass}">${p.btnText}</button>
    </div>`).join('');
}

function switchAudience(key, btn) {
  document.querySelectorAll('.aud-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');

  const a = AUDIENCES[key];
  const fadeEls = ['heroName', 'heroSub'];
  fadeEls.forEach(id => document.getElementById(id)?.classList.remove('on'));

  setTimeout(() => {
    const heroTag  = document.getElementById('heroTag');
    const heroName = document.getElementById('heroName');
    const heroSub  = document.getElementById('heroSub');
    const cta1     = document.getElementById('cta1');
    const cta2     = document.getElementById('cta2');
    const ptitle   = document.getElementById('pricingTitle');
    const psub     = document.getElementById('pricingSubtitle');

    if (heroTag)  heroTag.textContent    = a.tag;
    if (heroName) heroName.innerHTML     = a.name;
    if (heroSub)  heroSub.textContent    = a.sub;
    if (cta1)     cta1.textContent       = a.cta1;
    if (cta2)     cta2.textContent       = a.cta2;
    if (ptitle)   ptitle.innerHTML       = a.pricingTitle;
    if (psub)     psub.textContent       = a.pricingSub;

    buildPricing(a.pricing);
    buildStats(a.stats);

    fadeEls.forEach(id => document.getElementById(id)?.classList.add('on'));
  }, 220);
}

// Init on page load
document.addEventListener('DOMContentLoaded', () => {
  buildPricing(AUDIENCES.players.pricing);
  buildStats(AUDIENCES.players.stats);
});
