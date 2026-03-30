/**
 * Iman Shehzadi Birthday Page
 * Enhanced with Music, 3D Cake, Gift Animation, Floating Hearts
 */

(function() {
  'use strict';

  // ========================================
  // DOM Elements
  // ========================================
  const particleCanvas = document.getElementById('particleCanvas');
  const heartsCanvas = document.getElementById('heartsCanvas');
  const musicControl = document.getElementById('musicControl');
  const openGiftBtn = document.getElementById('openGiftBtn');
  const giftModal = document.getElementById('giftModal');
  const closeGiftModal = document.getElementById('closeGiftModal');
  const giftBox3d = document.getElementById('giftBox3d');
  const cake3d = document.getElementById('cake3d');
  const blowHint = document.getElementById('blowHint');
  const wishReveal = document.getElementById('wishReveal');
  const flames = document.querySelectorAll('.flame-3d');

  // ========================================
  // Audio Setup with Auto-repeat
  // ========================================
  let audio = null;
  let isPlaying = false;
  let audioInitialized = false;

  function initAudio() {
    if (audioInitialized) return;
    try {
      audio = new Audio('assets/music/Jy-Karan-Perpose.mp3');
      audio.loop = true;
      audio.volume = 0.4;
      audioInitialized = true;
    } catch(e) {
      console.log('Audio file not found');
    }
  }

  function playAudio() {
    if (audio && !isPlaying) {
      audio.play().then(() => {
        isPlaying = true;
        const musicIcon = musicControl.querySelector('.music-icon');
        const musicText = musicControl.querySelector('.music-text');
        if (musicIcon) musicIcon.textContent = '🎵';
        if (musicText) musicText.textContent = 'Playing';
      }).catch(e => console.log('Audio play requires user interaction'));
    }
  }

  function toggleAudio() {
    if (audio && isPlaying) {
      audio.pause();
      isPlaying = false;
      const musicIcon = musicControl.querySelector('.music-icon');
      const musicText = musicControl.querySelector('.music-text');
      if (musicIcon) musicIcon.textContent = '🔇';
      if (musicText) musicText.textContent = 'Play Music';
    } else if (audio) {
      audio.play().then(() => {
        isPlaying = true;
        const musicIcon = musicControl.querySelector('.music-icon');
        const musicText = musicControl.querySelector('.music-text');
        if (musicIcon) musicIcon.textContent = '🎵';
        if (musicText) musicText.textContent = 'Playing';
      }).catch(e => console.log('Error playing audio'));
    }
  }

  musicControl.addEventListener('click', toggleAudio);

  // Auto-play on first user interaction
  const startAudioOnInteraction = () => {
    initAudio();
    playAudio();
    document.removeEventListener('click', startAudioOnInteraction);
    document.removeEventListener('touchstart', startAudioOnInteraction);
  };
  document.addEventListener('click', startAudioOnInteraction);
  document.addEventListener('touchstart', startAudioOnInteraction);

  // ========================================
  // Particle System (Background Sparkles)
  // ========================================
  let pCtx, pWidth, pHeight;
  let particles = [];

  function resizeParticleCanvas() {
    pWidth = particleCanvas.width = window.innerWidth;
    pHeight = particleCanvas.height = window.innerHeight;
  }
  resizeParticleCanvas();
  window.addEventListener('resize', resizeParticleCanvas);

  class Particle {
    constructor(x, y, type) {
      this.x = x || Math.random() * pWidth;
      this.y = y || Math.random() * pHeight;
      this.type = type || (Math.random() > 0.6 ? 'petal' : 'star');
      this.vx = (Math.random() - 0.5) * 0.6;
      this.vy = -Math.random() * 1 - 0.3;
      this.life = 1;
      this.decay = Math.random() * 0.004 + 0.002;
      this.color = ['#e8315b', '#d4a942', '#f5d98b', '#ffb6c1', '#ff8c69'][Math.floor(Math.random() * 5)];
      this.size = Math.random() * 4 + 2;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.vy += 0.008;
      this.life -= this.decay;
    }

    draw(ctx) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, this.life);
      ctx.fillStyle = this.color;
      ctx.beginPath();
      if (this.type === 'star') {
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      } else {
        ctx.ellipse(this.x, this.y, this.size * 0.6, this.size, 0, 0, Math.PI * 2);
      }
      ctx.fill();
      ctx.restore();
    }
  }

  function addSparkles(x, y, count = 12) {
    for (let i = 0; i < count; i++) {
      const p = new Particle(x, y, 'star');
      p.vx = (Math.random() - 0.5) * 5;
      p.vy = (Math.random() - 0.5) * 5 - 2;
      p.decay = 0.018;
      particles.push(p);
    }
  }

  function ambientSpawn() {
    if (particles.length < 80) {
      particles.push(new Particle(Math.random() * pWidth, pHeight + 5));
    }
  }
  setInterval(ambientSpawn, 400);

  function animateParticles() {
    if (!particleCanvas) return;
    const ctx = particleCanvas.getContext('2d');
    ctx.clearRect(0, 0, pWidth, pHeight);
    particles = particles.filter(p => p.life > 0 && p.y < pHeight + 100);
    particles.forEach(p => p.draw(ctx));
    requestAnimationFrame(animateParticles);
  }
  animateParticles();

  // ========================================
  // Floating Hearts System
  // ========================================
  let hCtx, hWidth, hHeight;
  let hearts = [];

  function resizeHeartsCanvas() {
    hWidth = heartsCanvas.width = window.innerWidth;
    hHeight = heartsCanvas.height = window.innerHeight;
  }
  resizeHeartsCanvas();
  window.addEventListener('resize', resizeHeartsCanvas);

  class FloatingHeart {
    constructor() {
      this.x = Math.random() * hWidth;
      this.y = hHeight + Math.random() * 100;
      this.size = Math.random() * 18 + 12;
      this.speed = Math.random() * 1.2 + 0.6;
      this.opacity = Math.random() * 0.5 + 0.3;
      this.wobble = Math.random() * Math.PI * 2;
      this.wobbleSpeed = Math.random() * 0.03 + 0.01;
    }

    update() {
      this.y -= this.speed;
      this.wobble += this.wobbleSpeed;
      this.x += Math.sin(this.wobble) * 0.8;
      return this.y > -50;
    }

    draw(ctx) {
      ctx.save();
      ctx.globalAlpha = this.opacity;
      ctx.font = `${this.size}px "Segoe UI Emoji"`;
      ctx.fillStyle = `hsl(${Math.random() * 30 + 340}, 70%, 65%)`;
      ctx.fillText('❤️', this.x, this.y);
      ctx.restore();
    }
  }

  function addHeart() {
    if (hearts.length < 40) {
      hearts.push(new FloatingHeart());
    }
  }
  setInterval(addHeart, 500);

  function animateHearts() {
    if (!heartsCanvas) return;
    const ctx = heartsCanvas.getContext('2d');
    ctx.clearRect(0, 0, hWidth, hHeight);
    hearts = hearts.filter(heart => heart.update());
    hearts.forEach(heart => heart.draw(ctx));
    requestAnimationFrame(animateHearts);
  }
  animateHearts();

  // ========================================
  // 3D Cake - Candle Blow Effect
  // ========================================
  let cakeBlown = false;

  function blowCandles() {
    if (cakeBlown) return;
    cakeBlown = true;
    
    flames.forEach(flame => {
      flame.style.opacity = '0';
      flame.style.animation = 'none';
    });
    
    addSparkles(window.innerWidth / 2, window.innerHeight / 2.5, 50);
    blowHint.innerHTML = '🎉 Your wish has been sent to the stars! 🎉';
    wishReveal.classList.add('show');
    
    // Launch multiple confetti bursts
    for (let i = 0; i < 5; i++) {
      setTimeout(() => {
        addSparkles(window.innerWidth / 2 + (Math.random() - 0.5) * 200, window.innerHeight / 2, 15);
      }, i * 150);
    }
  }

  if (cake3d) {
    cake3d.addEventListener('click', blowCandles);
    cake3d.addEventListener('touchstart', (e) => {
      e.preventDefault();
      blowCandles();
    });
  }

  // ========================================
  // Gift Modal with 3D Box and Balloon Pop
  // ========================================
  let giftOpened = false;

  function openGiftModal() {
    giftModal.classList.add('active');
    addSparkles(window.innerWidth / 2, window.innerHeight / 2, 30);
  }

  function closeGiftModalFunc() {
    giftModal.classList.remove('active');
    giftBox3d.classList.remove('open');
    giftOpened = false;
  }

  openGiftBtn.addEventListener('click', openGiftModal);
  closeGiftModal.addEventListener('click', closeGiftModalFunc);
  giftModal.addEventListener('click', (e) => {
    if (e.target === giftModal) closeGiftModalFunc();
  });

  function openGiftBox() {
    if (giftOpened) return;
    giftOpened = true;
    giftBox3d.classList.add('open');
    addSparkles(window.innerWidth / 2, window.innerHeight / 2, 60);
    
    // Pop balloons with "I Love You" effect
    const balloons = document.querySelectorAll('.balloon-pop');
    balloons.forEach((balloon, index) => {
      setTimeout(() => {
        balloon.style.transform = 'scale(1.4)';
        balloon.style.opacity = '0';
        addSparkles(window.innerWidth / 2 + (index - 4) * 35, window.innerHeight / 2 - 60, 10);
      }, index * 180);
    });
    
    // Repeated "I Love You" sparkles
    let msgCount = 0;
    const msgInterval = setInterval(() => {
      addSparkles(window.innerWidth / 2, window.innerHeight / 2 - 100, 18);
      msgCount++;
      if (msgCount > 6) clearInterval(msgInterval);
    }, 450);
  }

  giftBox3d.addEventListener('click', openGiftBox);

  // ========================================
  // Click/Touch Sparkles Everywhere
  // ========================================
  document.addEventListener('click', (e) => {
    addSparkles(e.clientX, e.clientY, 6);
  });
  
  document.addEventListener('touchstart', (e) => {
    const touch = e.touches[0];
    addSparkles(touch.clientX, touch.clientY, 5);
  });

  // ========================================
  // Scroll Reveal Animation
  // ========================================
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.2, rootMargin: '0px 0px -30px 0px' });
  
  revealElements.forEach(el => revealObserver.observe(el));

  // Initial reveal for elements already in view
  setTimeout(() => {
    revealElements.forEach(el => {
      if (el.getBoundingClientRect().top < window.innerHeight) {
        el.classList.add('visible');
      }
    });
  }, 200);

  // ========================================
  // Desktop Cursor Movement
  // ========================================
  const cursor = document.getElementById('cursor');
  const cursorDot = document.getElementById('cursor-dot');
  
  if (window.innerWidth >= 1024 && cursor && cursorDot) {
    document.addEventListener('mousemove', (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
      cursorDot.style.left = e.clientX + 'px';
      cursorDot.style.top = e.clientY + 'px';
    });
  }

  // ========================================
  // Name Tags Interactive Effect
  // ========================================
  const nameTags = document.querySelectorAll('.name-tag');
  nameTags.forEach(tag => {
    tag.addEventListener('click', (e) => {
      addSparkles(e.clientX, e.clientY, 8);
    });
    tag.addEventListener('touchstart', (e) => {
      const touch = e.touches[0];
      addSparkles(touch.clientX, touch.clientY, 6);
    });
  });

  // Gift cards interactive
  const giftCards = document.querySelectorAll('.gift-card');
  giftCards.forEach(card => {
    card.addEventListener('click', (e) => {
      addSparkles(e.clientX, e.clientY, 10);
    });
  });

  // Heart cards interactive
  const heartCards = document.querySelectorAll('.heart-card');
  heartCards.forEach(card => {
    card.addEventListener('click', (e) => {
      addSparkles(e.clientX, e.clientY, 8);
    });
  });

  console.log('🎉 Happy Birthday Iman Shehzadi! 🎉');
})();