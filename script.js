// Email delivery config (Web3Forms) — generate a free Access Key bound to info@yugam.co.in at https://web3forms.com
const WEB3FORMS_ACCESS_KEY = '08e7d293-faa8-4dd4-b55e-06f2c39e0d0e';
const INQUIRY_RECIPIENT = 'info@yugam.co.in';

const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// 0. Sticky Navbar Scroll Morph (scrollY > 50) + Mobile Drawer
const header = document.getElementById('siteHeader');
const syncHeader = () => header.classList.toggle('is-scrolled', window.scrollY > 50);
window.addEventListener('scroll', syncHeader, { passive: true });
syncHeader();

const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileDrawer = document.getElementById('mobileDrawer');
if (mobileMenuBtn && mobileDrawer) {
  mobileMenuBtn.addEventListener('click', () => {
    const open = mobileDrawer.classList.toggle('is-open');
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
  });
  mobileDrawer.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('click', () => {
      mobileDrawer.classList.remove('is-open');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

// 1. Hero Circular 6-Service Orbit Wheel (step-rotate every 3s, labels stay upright via translate3d)
const orbitTitles = [
  'Web & Tech Development',
  'Digital Ads & SEO',
  'Branding & Identity',
  'Business Consultancy',
  'Video & Photo Production',
  'Social Media Management'
];
const orbitBadges = [...document.querySelectorAll('.orbit-badge')];
const orbitRing = document.getElementById('orbitRing');
const orbitTitleEl = document.getElementById('orbitTitle');
let orbitIndex = 0;

function positionOrbit(activeIdx) {
  const radius = 152;
  const rotationOffset = -activeIdx * 60;
  orbitRing.style.transform = `rotate(${rotationOffset}deg)`;

  orbitBadges.forEach((badge, i) => {
    const angleDeg = -90 + i * 60 + rotationOffset;
    const rad = (angleDeg * Math.PI) / 180;
    const x = Math.cos(rad) * radius;
    const y = Math.sin(rad) * radius;
    badge.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    badge.classList.toggle('is-active', i === activeIdx);
  });

  orbitTitleEl.classList.add('is-swapping');
  setTimeout(() => {
    orbitTitleEl.textContent = orbitTitles[activeIdx];
    orbitTitleEl.classList.remove('is-swapping');
  }, 150);
}

positionOrbit(0);
let orbitTimer = null;
const startOrbit = () => {
  if (prefersReduced) return;
  clearInterval(orbitTimer);
  orbitTimer = setInterval(() => {
    orbitIndex = (orbitIndex + 1) % orbitBadges.length;
    positionOrbit(orbitIndex);
  }, 3000);
};
startOrbit();
orbitBadges.forEach(btn => {
  btn.addEventListener('click', () => {
    orbitIndex = Number(btn.dataset.idx);
    positionOrbit(orbitIndex);
    startOrbit();
  });
});
document.getElementById('orbitPrev').addEventListener('click', () => {
  orbitIndex = (orbitIndex - 1 + orbitBadges.length) % orbitBadges.length;
  positionOrbit(orbitIndex);
  startOrbit();
});
document.getElementById('orbitNext').addEventListener('click', () => {
  orbitIndex = (orbitIndex + 1) % orbitBadges.length;
  positionOrbit(orbitIndex);
  startOrbit();
});

// 2. What We Do Dash Slider (Click + Drag + Pause on Hover)
const track = document.getElementById('whatWeDoTrack');
const slider = document.getElementById('whatWeDoSlider');
const dots = [...document.querySelectorAll('.dash-btn')];
let slideIdx = 0;
let slideTimer = null;

function goToSlide(idx) {
  slideIdx = (idx + dots.length) % dots.length;
  track.style.transform = `translateX(-${slideIdx * 100}%)`;
  dots.forEach((d, i) => d.classList.toggle('is-active', i === slideIdx));
}
const startSlider = () => {
  if (prefersReduced) return;
  clearInterval(slideTimer);
  slideTimer = setInterval(() => goToSlide(slideIdx + 1), 4000);
};
startSlider();
slider.addEventListener('mouseenter', () => clearInterval(slideTimer));
slider.addEventListener('mouseleave', startSlider);
dots.forEach(d => d.addEventListener('click', () => { goToSlide(Number(d.dataset.slide)); startSlider(); }));

let dragStartX = 0;
slider.addEventListener('pointerdown', e => { dragStartX = e.clientX; });
slider.addEventListener('pointerup', e => {
  const diff = e.clientX - dragStartX;
  if (Math.abs(diff) > 45) { goToSlide(slideIdx + (diff < 0 ? 1 : -1)); startSlider(); }
});

// 3. Numbered Service Rows Floating Hover Preview w/ Smooth rAF Follow & Mouse Tilt (±4deg)
const preview = document.getElementById('floatingPreview');
const fpTag = document.getElementById('fpTag');
const fpCaption = document.getElementById('fpCaption');
let fpTargetX = 0, fpTargetY = 0, fpCurrX = 0, fpCurrY = 0, fpTilt = 0;
let fpActive = false, fpRaf = 0;

function tickPreview() {
  fpRaf = 0;
  fpCurrX += (fpTargetX - fpCurrX) * 0.28;
  fpCurrY += (fpTargetY - fpCurrY) * 0.28;
  preview.style.transform = `translate3d(${fpCurrX.toFixed(1)}px, ${fpCurrY.toFixed(1)}px, 0)`;
  preview.style.setProperty('--fp-tilt', `${fpTilt}deg`);
  if (fpActive && (Math.abs(fpTargetX - fpCurrX) > 0.4 || Math.abs(fpTargetY - fpCurrY) > 0.4)) {
    fpRaf = requestAnimationFrame(tickPreview);
  }
}

function updatePreviewTarget(row, e, snap = false) {
  const rect = row.getBoundingClientRect();
  const relX = (e.clientX - rect.left) / rect.width - 0.5;
  fpTilt = prefersReduced ? 0 : Number((relX * 8).toFixed(2));
  fpTargetX = e.clientX - 115;
  fpTargetY = e.clientY - 140;
  if (snap) {
    fpCurrX = fpTargetX;
    fpCurrY = fpTargetY;
    preview.style.transform = `translate3d(${fpCurrX.toFixed(1)}px, ${fpCurrY.toFixed(1)}px, 0)`;
    preview.style.setProperty('--fp-tilt', `${fpTilt}deg`);
  } else if (!fpRaf) {
    fpRaf = requestAnimationFrame(tickPreview);
  }
}

document.querySelectorAll('.service-row').forEach(row => {
  row.addEventListener('mouseenter', e => {
    fpTag.textContent = row.dataset.tag;
    fpCaption.textContent = row.dataset.caption;
    fpActive = true;
    updatePreviewTarget(row, e, true);
    preview.classList.add('is-visible');
  });
  row.addEventListener('mousemove', e => updatePreviewTarget(row, e, false));
  row.addEventListener('mouseleave', () => {
    fpActive = false;
    preview.classList.remove('is-visible');
  });
});

// 4. Our Services 3-Slot Center-Focused Jharokha Carousel (5-node smooth transform + z-index)
const jCards = [...document.querySelectorAll('#jStage .j-card')];
const jStage = document.getElementById('jStage');
let jIdx = 3;

function syncJharokhaHeight() {
  let maxH = 0;
  jCards.forEach(c => { maxH = Math.max(maxH, c.offsetHeight); });
  if (maxH > 0) jStage.style.minHeight = `${maxH + 36}px`;
}

function renderJharokha() {
  const total = jCards.length;
  jCards.forEach((card, i) => {
    const diff = (i - jIdx + total) % total;
    let pos = 'off-right';
    if (diff === 0) pos = 'center';
    else if (diff === total - 1) pos = 'left';
    else if (diff === 1) pos = 'right';
    else if (diff === total - 2) pos = 'off-left';
    card.dataset.pos = pos;
    card.classList.toggle('is-center', pos === 'center');
  });
}

renderJharokha();
syncJharokhaHeight();
window.addEventListener('resize', syncJharokhaHeight, { passive: true });

let jTimer = null;
const startJ = () => {
  if (prefersReduced) return;
  clearInterval(jTimer);
  jTimer = setInterval(() => { jIdx = (jIdx + 1) % jCards.length; renderJharokha(); }, 3500);
};
startJ();
document.getElementById('jPrev').addEventListener('click', () => { jIdx = (jIdx - 1 + jCards.length) % jCards.length; renderJharokha(); startJ(); });
document.getElementById('jNext').addEventListener('click', () => { jIdx = (jIdx + 1) % jCards.length; renderJharokha(); startJ(); });
jCards.forEach((card, i) => {
  card.addEventListener('click', () => {
    if (card.dataset.pos === 'left' || card.dataset.pos === 'right') {
      jIdx = i;
      renderJharokha();
      startJ();
    }
  });
});
document.getElementById('jharokhaCarousel').addEventListener('mouseenter', () => clearInterval(jTimer));
document.getElementById('jharokhaCarousel').addEventListener('mouseleave', startJ);

// 5. Technology Product Portfolio — 3-Card Carousel (3-col desktop, 1-col mobile, 4s auto-advance)
const venturesCarousel = document.getElementById('venturesCarousel');
const venturesTrack = document.getElementById('venturesTrack');
const ventureCards = [...venturesTrack.querySelectorAll('.venture-card')];
let vIdx = 0;
let vTimer = null;

function renderVentures() {
  const isMobile = window.matchMedia('(max-width: 960px)').matches;
  ventureCards.forEach((card, i) => card.classList.toggle('is-highlighted', i === vIdx));
  venturesTrack.style.transform = isMobile ? `translateX(-${vIdx * 100}%)` : 'translateX(0)';
}

renderVentures();
window.addEventListener('resize', renderVentures, { passive: true });

const startVentures = () => {
  if (prefersReduced) return;
  clearInterval(vTimer);
  vTimer = setInterval(() => {
    vIdx = (vIdx + 1) % ventureCards.length;
    renderVentures();
  }, 4000);
};
startVentures();
document.getElementById('vPrev').addEventListener('click', () => {
  vIdx = (vIdx - 1 + ventureCards.length) % ventureCards.length;
  renderVentures();
  startVentures();
});
document.getElementById('vNext').addEventListener('click', () => {
  vIdx = (vIdx + 1) % ventureCards.length;
  renderVentures();
  startVentures();
});
venturesCarousel.addEventListener('mouseenter', () => clearInterval(vTimer));
venturesCarousel.addEventListener('mouseleave', startVentures);

// 6. Scroll-Triggered Process Architecture + Closing Jaipur Architecture SVG Draw + Process Count-In
const closingCta = document.getElementById('closingCta');
const processSticky = document.getElementById('processSticky');
const procNums = document.querySelectorAll('.scallop-num');
const obs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    if (entry.target === closingCta) closingCta.classList.add('in-view');
    if (entry.target === processSticky) processSticky.classList.add('in-view');
    if (entry.target.id === 'processGrid' && !prefersReduced) {
      procNums.forEach((el, idx) => {
        el.textContent = '00';
        setTimeout(() => { el.textContent = `0${el.dataset.target}`; }, 120 * (idx + 1));
      });
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });
obs.observe(closingCta);
obs.observe(processSticky);
obs.observe(document.getElementById('processGrid'));

// 7. Exclusive Accordion Fallback (per modern-web-guidance)
if (!Object.hasOwn(HTMLDetailsElement.prototype, 'name')) {
  document.addEventListener('toggle', e => {
    const d = e.target;
    if (!(d instanceof HTMLDetailsElement) || !d.open || !d.hasAttribute('name')) return;
    for (const other of document.querySelectorAll(`details[name="${CSS.escape(d.getAttribute('name'))}"]`)) {
      if (other !== d) other.open = false;
    }
  }, { capture: true });
}

// 8. Inquiry Modal & Callback Strip (with light-dismiss fallback per modern-web-guidance)
const modal = document.getElementById('inquiryModal');
if (!('closedBy' in HTMLDialogElement.prototype)) {
  const outside = (e, d) => {
    const r = d.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  let pressedOutside = false;
  modal.addEventListener('pointerdown', e => { pressedOutside = outside(e, modal); });
  modal.addEventListener('pointerup', e => { if (pressedOutside && outside(e, modal)) modal.close(); });
}
modal.addEventListener('close', () => { modal.returnValue = ''; });
const modalForm = document.getElementById('modalForm');
const modalSubmitBtn = document.getElementById('modalSubmitBtn');
const modalStatus = document.getElementById('modalStatus');
const defaultSubmitLabel = modalSubmitBtn.textContent;
let isSubmitting = false;

const setModalStatus = (type, text) => {
  modalStatus.className = type ? `modal-status is-${type}` : 'modal-status';
  modalStatus.textContent = text;
};

document.querySelectorAll('.js-open-modal').forEach(btn => btn.addEventListener('click', () => {
  if (!isSubmitting) setModalStatus('', '');
  modal.showModal();
}));
document.getElementById('closeModal').addEventListener('click', () => modal.close());

modalForm.addEventListener('submit', async e => {
  e.preventDefault();
  if (isSubmitting) return;

  const formData = new FormData(modalForm);
  const name = String(formData.get('name') || '').trim();
  const contact = String(formData.get('contact') || '').trim();
  const brief = String(formData.get('brief') || '').trim();

  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
  const isPhone = contact.replace(/\D/g, '').length >= 7;
  if (name.length < 2 || (!isEmail && !isPhone) || brief.length < 2) {
    setModalStatus('error', 'Please enter your name, a valid email or phone number, and a brief project note.');
    return;
  }

  const accessKey = window.YUGAM_WEB3FORMS_KEY || WEB3FORMS_ACCESS_KEY;
  if (!accessKey || accessKey === 'YOUR_WEB3FORMS_ACCESS_KEY') {
    setModalStatus('error', `Form key not configured yet. Add your Web3Forms key in script.js or email ${INQUIRY_RECIPIENT} directly.`);
    return;
  }

  isSubmitting = true;
  modalSubmitBtn.disabled = true;
  modalSubmitBtn.setAttribute('aria-busy', 'true');
  modalSubmitBtn.textContent = 'Sending Brief...';
  setModalStatus('', '');

  try {
    const payload = {
      access_key: accessKey,
      subject: `New YUGAM Project Brief from ${name}`,
      from_name: 'YUGAM Website',
      name,
      contact,
      brief,
      message: brief
    };
    if (isEmail) {
      payload.email = contact;
      payload.replyto = contact;
    }

    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload)
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || !result.success) {
      throw new Error(result.message || 'Delivery failed.');
    }

    modalForm.reset();
    setModalStatus('success', `Thank you! Your project brief has been sent to ${INQUIRY_RECIPIENT}.`);
  } catch (err) {
    setModalStatus('error', `Could not send your brief right now (${err.message}). Please try again or email ${INQUIRY_RECIPIENT}.`);
  } finally {
    isSubmitting = false;
    modalSubmitBtn.disabled = false;
    modalSubmitBtn.removeAttribute('aria-busy');
    modalSubmitBtn.textContent = defaultSubmitLabel;
  }
});
document.getElementById('stripForm').addEventListener('submit', e => {
  e.preventDefault();
  document.getElementById('stripSubmitBtn').textContent = 'Callback Requested ✓';
});

// 9. Adaptive Pointer Glow (Light Blue on Light Surfaces, White/Cool-Grey on Dark/Royal Surfaces)
if (!prefersReduced && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const glow = document.createElement('div');
  glow.className = 'pointer-glow';
  glow.setAttribute('aria-hidden', 'true');
  document.body.appendChild(glow);

  const surfaceSelector = [
    '.ua-card', '.ind-card', '.venture-card--light', '.j-card:not(.is-center)',
    '.modal-body', '.sec-white', '.sec-soft', '.closing-cta',
    '.j-card.is-center', '.scallop-badge', '.venture-card:not(.venture-card--light)',
    '.vision-inset', '.reel-card', '.floating-preview', '.orbit-center', '.orbit-badge.is-active',
    '.modal-head', '.hero', '.sec-royal', '.vision-band', '.inquiry-strip', '.site-footer', '.site-header'
  ].join(',');

  const darkMatches = new Set([
    'j-card', 'scallop-badge', 'venture-card', 'vision-inset', 'reel-card',
    'floating-preview', 'orbit-center', 'orbit-badge', 'modal-head',
    'hero', 'sec-royal', 'vision-band', 'inquiry-strip', 'site-footer', 'site-header'
  ]);

  let gx = -999, gy = -999, rafId = 0;
  const updateGlow = () => {
    rafId = 0;
    glow.style.transform = `translate3d(${gx}px, ${gy}px, 0)`;
    const hit = document.elementFromPoint(gx, gy);
    const surface = hit ? hit.closest(surfaceSelector) : null;
    let isDark = false;
    if (surface) {
      if (
        surface.classList.contains('ua-card') ||
        surface.classList.contains('ind-card') ||
        surface.classList.contains('venture-card--light') ||
        (surface.classList.contains('j-card') && !surface.classList.contains('is-center')) ||
        surface.classList.contains('modal-body') ||
        surface.classList.contains('sec-white') ||
        surface.classList.contains('sec-soft') ||
        surface.classList.contains('closing-cta')
      ) {
        isDark = false;
      } else {
        isDark = [...darkMatches].some(cls => surface.classList.contains(cls));
      }
    }
    glow.classList.toggle('is-dark', isDark);
  };

  window.addEventListener('pointermove', e => {
    gx = e.clientX;
    gy = e.clientY;
    glow.classList.add('is-visible');
    if (!rafId) rafId = requestAnimationFrame(updateGlow);
  }, { passive: true });

  document.addEventListener('pointerleave', () => glow.classList.remove('is-visible'));
}
