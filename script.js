/* ─────────────── NAVBAR SCROLL ─────────────── */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});


/* ─────────────── SCROLL REVEAL (IntersectionObserver) ─────────────── */
const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target); // fire once then stop watching
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => revealObserver.observe(el));


/* ─────────────── SERVICES TAB SWITCHING ─────────────── */
const serviceItems = document.querySelectorAll('#serviceList li');
const bgLayers     = document.querySelectorAll('.services-bg-layer');
const svcTitle     = document.getElementById('svcTitle');
const svcSub       = document.getElementById('svcSub');

serviceItems.forEach(li => {
  li.addEventListener('click', () => {
    const idx = parseInt(li.dataset.idx);

    // 1. Switch active tab highlight
    serviceItems.forEach(x => x.classList.remove('active'));
    li.classList.add('active');

    // 2. Crossfade background image to the matching layer
    bgLayers.forEach(bg => bg.classList.remove('active'));
    bgLayers[idx].classList.add('active');

    // 3. Fade caption text out, swap content, fade back in
    svcTitle.style.opacity = '0';
    svcSub.style.opacity   = '0';

    setTimeout(() => {
      svcTitle.textContent = li.dataset.cap;
      svcSub.textContent   = li.dataset.sub;

      svcTitle.style.transition = 'opacity .35s';
      svcSub.style.transition   = 'opacity .35s';
      svcTitle.style.opacity    = '1';
      svcSub.style.opacity      = '1';
    }, 220);
  });
});


/* ─────────────── COUNTER ANIMATION ─────────────── */
function animateCounter(el, target) {
  const duration = 1800; // ms
  const startTime = performance.now();

  function update(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased    = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    const value    = Math.round(eased * target);

    // Display as "8K+" for numbers >= 1000, otherwise plain number
    el.textContent = (target >= 1000 ? (value / 1000).toFixed(0) + 'K' : value) + '+';

    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

// Trigger counters once the stats section enters the viewport
const statsSection = document.querySelector('.stats');
let counted = false;

const statsObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !counted) {
    counted = true; // only run once
    document.querySelectorAll('.stat-num[data-target]').forEach(el => {
      animateCounter(el, parseInt(el.dataset.target));
    });
  }
}, { threshold: 0.4 });

statsObserver.observe(statsSection);