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
  'TURN ATTENTION INTO ENGAGEMENT.',
  'MAKE YOUR BRAND STAND OUT.',
  'TURN VISITORS INTO CUSTOMERS.',
  'REACH MORE. GROW FASTER.',
  'TURN BIG IDEAS INTO ACTION.',
  'BUILD A BRAND THEY REMEMBER.'
];
const orbitBadges = [...document.querySelectorAll('.orbit-badge')];
const orbitRing = document.getElementById('orbitRing');
const orbitTitleEl = document.getElementById('orbitTitle');
let orbitIndex = 0;

function positionOrbit(activeIdx) {
  const radius = 166;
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

// 9. Dual-Element Custom Cursor (Fine Pointer Desktop + Non-Reduced Motion)
if (!prefersReduced && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const dot = document.createElement('div');
  dot.className = 'custom-cursor-dot';
  dot.setAttribute('aria-hidden', 'true');
  dot.innerHTML = '<span class="custom-cursor-dot-core"></span>';

  const ring = document.createElement('div');
  ring.className = 'custom-cursor-ring';
  ring.setAttribute('aria-hidden', 'true');
  ring.innerHTML = '<span class="custom-cursor-ring-core"></span>';

  document.body.append(ring, dot);
  document.documentElement.classList.add('has-custom-cursor');

  const interactiveSelector = 'a, button, [role="button"], input, textarea, select, summary';
  const surfaceSelector = [
    '.move-card--light', '.ind-card', '.venture-card--light',
    '.orbit-badge:not(.is-active)', '.btn--white', '.sec-white', '.sec-soft', '.closing-cta',
    '.move-card--dark', '.scallop-badge', '.venture-card:not(.venture-card--light)',
    '.vision-inset', '.reel-card', '.orbit-center', '.orbit-badge.is-active',
    '.btn--navy', '.btn--royal', '.hero', '.hero-ticker', '.sec-royal', '.vision-band', '.inquiry-strip', '.site-footer', '.site-header'
  ].join(',');
  const lightSurfaceClasses = ['move-card--light', 'ind-card', 'venture-card--light', 'btn--white', 'sec-white', 'sec-soft', 'closing-cta'];
  const DOT_LERP = 0.4;
  const RING_LERP = 0.135;

  let hasMoved = false;
  let targetX = -100;
  let targetY = -100;
  let dotX = -100;
  let dotY = -100;
  let ringX = -100;
  let ringY = -100;
  let cursorRaf = 0;

  const setCursorVisible = visible => {
    dot.classList.toggle('is-visible', visible);
    ring.classList.toggle('is-visible', visible);
  };

  const setCursorHover = hovering => {
    dot.classList.toggle('is-hovering', hovering);
    ring.classList.toggle('is-hovering', hovering);
  };

  const setCursorTone = (target, clientY) => {
    const surface = target instanceof Element ? target.closest(surfaceSelector) : null;
    let isDark = false;
    if (surface) {
      const belowHeroFold = surface.classList.contains('hero') && clientY > surface.getBoundingClientRect().bottom;
      const isLightException =
        belowHeroFold ||
        lightSurfaceClasses.some(cls => surface.classList.contains(cls)) ||
        (surface.classList.contains('orbit-badge') && !surface.classList.contains('is-active'));
      isDark = !isLightException;
    }
    dot.classList.toggle('is-on-dark', isDark);
    ring.classList.toggle('is-on-dark', isDark);
  };

  const renderCursor = () => {
    cursorRaf = 0;
    dotX += (targetX - dotX) * DOT_LERP;
    dotY += (targetY - dotY) * DOT_LERP;
    ringX += (targetX - ringX) * RING_LERP;
    ringY += (targetY - ringY) * RING_LERP;

    dot.style.transform = `translate3d(${dotX.toFixed(2)}px, ${dotY.toFixed(2)}px, 0)`;
    ring.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0)`;

    const dotDone = Math.abs(targetX - dotX) < 0.08 && Math.abs(targetY - dotY) < 0.08;
    const ringDone = Math.abs(targetX - ringX) < 0.08 && Math.abs(targetY - ringY) < 0.08;
    if (!dotDone || !ringDone) {
      cursorRaf = requestAnimationFrame(renderCursor);
    }
  };

  const onMouseMove = e => {
    targetX = e.clientX;
    targetY = e.clientY;
    const insideModal = Boolean(e.target instanceof Element && e.target.closest('dialog:modal'));

    if (!hasMoved) {
      hasMoved = true;
      dotX = targetX;
      dotY = targetY;
      ringX = targetX;
      ringY = targetY;
      dot.style.transform = `translate3d(${dotX}px, ${dotY}px, 0)`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
    }

    setCursorTone(e.target, e.clientY);
    setCursorVisible(!insideModal);
    if (!cursorRaf) cursorRaf = requestAnimationFrame(renderCursor);
  };

  const onMouseOver = e => {
    const isInteractive = Boolean(e.target instanceof Element && e.target.closest(interactiveSelector));
    setCursorHover(isInteractive);
  };

  const onMouseLeave = () => {
    setCursorVisible(false);
    setCursorHover(false);
  };

  const onMouseEnter = () => {
    if (hasMoved) setCursorVisible(true);
  };

  const destroyCustomCursor = () => {
    if (cursorRaf) {
      cancelAnimationFrame(cursorRaf);
      cursorRaf = 0;
    }
    document.removeEventListener('mousemove', onMouseMove);
    document.removeEventListener('mouseover', onMouseOver);
    document.removeEventListener('mouseleave', onMouseLeave);
    document.removeEventListener('mouseenter', onMouseEnter);
    window.removeEventListener('blur', onMouseLeave);
    window.removeEventListener('pagehide', destroyCustomCursor);
    document.documentElement.classList.remove('has-custom-cursor');
    dot.remove();
    ring.remove();
  };

  document.addEventListener('mousemove', onMouseMove, { passive: true });
  document.addEventListener('mouseover', onMouseOver, { passive: true });
  document.addEventListener('mouseleave', onMouseLeave);
  document.addEventListener('mouseenter', onMouseEnter);
  window.addEventListener('blur', onMouseLeave);
  window.addEventListener('pagehide', destroyCustomCursor);
  window.yugamDestroyCustomCursor = destroyCustomCursor;
}
