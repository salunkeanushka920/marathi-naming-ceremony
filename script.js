/**
 * ====================================================================
 * बारसे व नामकरण सोहळा निमंत्रण - मुख्य JavaScript इंजिन (Curtain & Pill Nav)
 * (Marathi Naming Ceremony Main Script & Interactive Engine)
 * ====================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  const config = window.invitationConfig;

  // Devanagari Digit Converter (इंग्रजी अंक मराठीत रूपांतरित करण्यासाठी)
  const toDevanagariDigits = (num) => {
    const digits = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
    return String(num).padStart(2, '0').split('').map(d => digits[parseInt(d)] || d).join('');
  };

  // 1. POPULATE CONFIGURATION DATA INTO DOM
  const populateData = () => {
    if (!config) return;

    // Cover Page
    if (config.event.title) document.getElementById('cover-title').textContent = config.event.title;
    if (config.parents.motherName && config.parents.fatherName) {
      document.getElementById('cover-family-name').textContent = `${config.parents.motherName} व ${config.parents.fatherName}`;
    }

    // Hero Section
    if (document.getElementById('hero-special-phrase') && config.parents.specialPhrase) {
      document.getElementById('hero-special-phrase').textContent = `✨ ${config.parents.specialPhrase} ✨`;
    }
    document.getElementById('hero-invitation-message').textContent = config.parents.invitationGreeting;
    document.getElementById('hero-date-text').textContent = `${config.event.displayDay} | ${config.event.displayDate}`;

    // Details Section
    document.getElementById('detail-day').textContent = config.event.displayDay;
    document.getElementById('detail-date').textContent = config.event.displayDate;
    if (document.getElementById('detail-time')) {
      document.getElementById('detail-time').textContent = config.event.displayTime || "संध्याकाळी ५ वाजल्यापासून";
    }
    document.getElementById('detail-venue').textContent = config.event.venueName;
    document.getElementById('detail-address').textContent = config.event.fullAddress;
    document.getElementById('ceremony-description-text').textContent = config.ceremonyDescription;

    // Location Section
    document.getElementById('loc-venue-name').textContent = config.event.venueName;
    document.getElementById('loc-venue-address').textContent = config.event.fullAddress;
    document.getElementById('btn-get-directions').href = config.event.googleMapsLink;
    if (config.event.googleMapsEmbedSrc) {
      document.getElementById('google-maps-iframe').src = config.event.googleMapsEmbedSrc;
    }

    // Family Section
    document.getElementById('family-parents-title').innerHTML = `${config.parents.motherName}<br>${config.parents.fatherName}`;
    document.getElementById('family-greeting').textContent = config.parents.invitationGreeting;
    if (config.grandparents && config.grandparents.showSection) {
      document.getElementById('gp-paternal').innerHTML = `${config.grandparents.paternalGrandmother || 'सौ. सुरेखा बालकृष्ण सुर्वे'}<br>${config.grandparents.paternalGrandfather || 'श्री. बालकृष्ण सुर्वे'}`;
      document.getElementById('gp-maternal').innerHTML = `${config.grandparents.maternalGrandmother || 'सौ. अनिता हांदे'}<br>${config.grandparents.maternalGrandfather || 'श्री. आनंद हांदे'}`;
    } else {
      document.getElementById('grandparents-container').classList.add('hidden');
    }

    // Contacts Section
    const contactsGrid = document.getElementById('contacts-grid');
    if (contactsGrid && config.contacts) {
      contactsGrid.innerHTML = config.contacts.map(c => `
        <div class="contact-card">
          <div class="contact-icon"><i class="fa-solid fa-phone-volume"></i></div>
          <h3>${c.name}</h3>
          <a href="tel:${c.rawPhone}" class="btn-call">
            <i class="fa-solid fa-phone"></i>
            <span>${c.phone}</span>
          </a>
        </div>
      `).join('');
    }

    // Footer Section
    document.getElementById('footer-closing-msg').textContent = `"${config.closingMessage}"`;
    document.getElementById('footer-signoff').textContent = config.closingSignOff || "सस्नेह शुभेच्छांसह";
    document.getElementById('footer-family-title').textContent = config.parents.familyTitle;
  };

  populateData();


  // 2. LOADING SCREEN FADE OUT
  const loadingScreen = document.getElementById('loading-screen');
  setTimeout(() => {
    loadingScreen.classList.add('fade-out');
  }, 1000);


  // 3. CANVAS FLORAL PETAL SYSTEM (Optimized for Mobile)
  const initPetalCanvas = (canvasId) => {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const petals = [];
    const petalColors = ['#f7d3e6', '#cbe3f5', '#fae1ec', '#d9ebf7', '#ffffff'];
    const petalCount = window.innerWidth < 600 ? 18 : 28;

    for (let i = 0; i < petalCount; i++) {
      petals.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 7 + 5,
        speedY: Math.random() * 0.9 + 0.5,
        speedX: Math.random() * 0.6 - 0.3,
        angle: Math.random() * Math.PI * 2,
        spin: Math.random() * 0.02 - 0.01,
        color: petalColors[Math.floor(Math.random() * petalColors.length)]
      });
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);

      petals.forEach(p => {
        p.y += p.speedY;
        p.x += Math.sin(p.angle) * 0.6;
        p.angle += p.spin;

        if (p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.65;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size / 2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      requestAnimationFrame(animate);
    }
    animate();
  };

  initPetalCanvas('cover-petal-canvas');
  initPetalCanvas('main-petal-canvas');


  // 4. WEB AUDIO AMBIENT SOUND SYNTHESIZER
  let audioCtx = null;
  let isPlayingAudio = false;
  let synthInterval = null;

  const playBansuriHarmonics = () => {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContext();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    const scale = [293.66, 329.63, 369.99, 440.00, 493.88, 587.33, 659.25];
    let noteIdx = 0;

    const playNote = () => {
      if (!isPlayingAudio || !audioCtx) return;

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      const freq = scale[noteIdx % scale.length];
      noteIdx = (noteIdx + Math.floor(Math.random() * 3 + 1)) % scale.length;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

      gain.gain.setValueAtTime(0, audioCtx.currentTime);
      gain.gain.linearRampToValueAtTime(0.07, audioCtx.currentTime + 0.4);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 2.8);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start();
      osc.stop(audioCtx.currentTime + 3.0);
    };

    isPlayingAudio = true;
    playNote();
    synthInterval = setInterval(playNote, 1400);

    const musicBtn = document.getElementById('music-toggle-btn');
    const musicIcon = document.getElementById('music-icon');
    if (musicBtn) {
      musicBtn.classList.add('playing');
      musicIcon.className = 'fa-solid fa-compact-disc fa-spin';
    }
  };

  const stopBansuriHarmonics = () => {
    isPlayingAudio = false;
    if (synthInterval) clearInterval(synthInterval);

    const musicBtn = document.getElementById('music-toggle-btn');
    const musicIcon = document.getElementById('music-icon');
    if (musicBtn) {
      musicBtn.classList.remove('playing');
      musicIcon.className = 'fa-solid fa-volume-xmark';
    }
  };

  document.getElementById('music-toggle-btn').addEventListener('click', () => {
    if (isPlayingAudio) {
      stopBansuriHarmonics();
    } else {
      playBansuriHarmonics();
    }
  });


  // 5. CINEMATIC ROYAL CURTAIN REVEAL & SPARKLE BURST
  const coverOverlay = document.getElementById('invitation-cover');
  const mainApp = document.getElementById('main-invitation-app');
  const btnOpenInvitation = document.getElementById('btn-open-invitation');
  const sparkleContainer = document.getElementById('sparkle-burst-container');

  const createSparkleBurst = () => {
    const rect = btnOpenInvitation.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    for (let i = 0; i < 24; i++) {
      const sparkle = document.createElement('div');
      sparkle.className = 'gold-sparkle-dot';
      
      const angle = (Math.PI * 2 * i) / 24;
      const distance = Math.random() * 120 + 40;
      const dx = `${Math.cos(angle) * distance}px`;
      const dy = `${Math.sin(angle) * distance}px`;

      sparkle.style.left = `${centerX}px`;
      sparkle.style.top = `${centerY}px`;
      sparkle.style.setProperty('--dx', dx);
      sparkle.style.setProperty('--dy', dy);

      sparkleContainer.appendChild(sparkle);
      setTimeout(() => sparkle.remove(), 1200);
    }
  };

  btnOpenInvitation.addEventListener('click', () => {
    // 1. Create golden sparkle explosion
    createSparkleBurst();

    // 2. Part curtains and reveal main site
    coverOverlay.classList.add('opened');
    mainApp.classList.remove('main-app-hidden');
    mainApp.classList.add('main-app-visible');

    // 3. Play audio
    try {
      playBansuriHarmonics();
    } catch (e) {
      console.log('Audio play blocked by browser policy');
    }

    // 4. Scroll smoothly to hero
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // 5. Initialize nav pill indicator position
    setTimeout(updateNavPillPosition, 100);
  });


  // 6. CUTE FLOATING INVITATION NAVIGATION PILL CONTROLLER
  const navPillItems = document.querySelectorAll('.nav-pill-item');
  const navIndicator = document.getElementById('nav-indicator');
  const navPillContainer = document.querySelector('.floating-nav-pill');

  const updateNavPillPosition = () => {
    const activeItem = document.querySelector('.nav-pill-item.active');
    if (!activeItem || !navIndicator) return;

    const offsetLeft = activeItem.offsetLeft;
    const width = activeItem.offsetWidth;

    navIndicator.style.transform = `translateX(${offsetLeft}px)`;
    navIndicator.style.width = `${width}px`;

    // Ensure active pill item is centered horizontally in mobile container
    if (navPillContainer) {
      const scrollLeftTarget = offsetLeft - (navPillContainer.clientWidth / 2) + (width / 2);
      navPillContainer.scrollTo({ left: scrollLeftTarget, behavior: 'smooth' });
    }
  };

  navPillItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = item.getAttribute('data-target');
      const targetSection = document.getElementById(targetId);

      if (targetSection) {
        navPillItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        updateNavPillPosition();

        targetSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  window.addEventListener('resize', updateNavPillPosition);
  setTimeout(updateNavPillPosition, 200);


  // 7. SCROLLSPY INTERSECTION OBSERVER FOR NAV PILL
  const sections = document.querySelectorAll('section[id]');
  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -40% 0px',
    threshold: 0.1
  };

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navPillItems.forEach(item => {
          if (item.getAttribute('data-target') === id) {
            item.classList.add('active');
          } else {
            item.classList.remove('active');
          }
        });
        updateNavPillPosition();
      }
    });
  }, observerOptions);

  sections.forEach(section => navObserver.observe(section));


  // 8. SOPHISTICATED SCROLL ANIMATION OBSERVER (Direction Aware & Reverse Scroll Safe)
  const revealItems = document.querySelectorAll('.reveal-item');
  let lastScrollY = window.scrollY;

  const revealObserverOptions = {
    root: null,
    rootMargin: '0px 0px -8% 0px',
    threshold: 0.08
  };

  const revealObserver = new IntersectionObserver((entries) => {
    const currentScrollY = window.scrollY;
    const isScrollingDown = currentScrollY >= lastScrollY;

    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      } else {
        // Reverse animation when element leaves bottom of screen while scrolling up
        if (!isScrollingDown && entry.boundingClientRect.top > window.innerHeight) {
          entry.target.classList.remove('is-visible');
        }
      }
    });

    lastScrollY = currentScrollY;
  }, revealObserverOptions);

  revealItems.forEach(item => revealObserver.observe(item));


  // 9. SUBTLE SCROLL PARALLAX FOR DECORATIVE ELEMENTS
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const scrolled = window.scrollY;
        const mainCanvas = document.getElementById('main-petal-canvas');
        if (mainCanvas) {
          mainCanvas.style.transform = `translateY(${scrolled * 0.08}px)`;
        }
        ticking = false;
      });
      ticking = true;
    }
  });


  // 9. DYNAMIC LIVE COUNTDOWN TIMER (Second-Last Section)
  const targetDateStr = config.event.isoTargetDate || "2026-09-20T11:30:00";
  const targetTime = new Date(targetDateStr).getTime();

  const updateCountdown = () => {
    const now = new Date().getTime();
    const distance = targetTime - now;

    if (distance < 0) {
      document.getElementById('countdown-grid').classList.add('hidden');
      document.getElementById('countdown-event-day-msg').classList.remove('hidden');
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById('cd-days').textContent = toDevanagariDigits(days);
    document.getElementById('cd-hours').textContent = toDevanagariDigits(hours);
    document.getElementById('cd-minutes').textContent = toDevanagariDigits(minutes);
    document.getElementById('cd-seconds').textContent = toDevanagariDigits(seconds);
  };

  updateCountdown();
  setInterval(updateCountdown, 1000);
});
