// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
    // Hide loading screen
    setTimeout(() => {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            loadingScreen.style.opacity = '0';
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 800);
        }
    }, 1500);

    // Initialize everything
    initParticleSystem();
    initRevealAnimation();
    initCandles();
    initMusicPlayer();
    initCustomCursor();
    initNameTagsEffect();
    initGiftCardsEffect();
    initHeartGalleryEffect();
    createFloatingHearts();
});

// Particle System
let particles = [];
let canvas, ctx, W, H;

function initParticleSystem() {
    canvas = document.getElementById('particle-canvas');
    if (!canvas) return;
    ctx = canvas.getContext('2d');
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Create ambient particles
    for (let i = 0; i < 50; i++) {
        particles.push(createParticle());
    }
    
    animateParticles();
    
    // Add more particles periodically
    setInterval(() => {
        if (particles.length < 100) {
            particles.push(createParticle());
        }
    }, 500);
}

function resizeCanvas() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
}

function createParticle() {
    return {
        x: Math.random() * W,
        y: Math.random() * H,
        size: Math.random() * 4 + 1,
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: Math.random() * 0.8 + 0.2,
        color: ['#e8315b', '#d4a942', '#f5d98b', '#ffb6c1'][Math.floor(Math.random() * 4)],
        opacity: Math.random() * 0.5 + 0.2,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.05
    };
}

function animateParticles() {
    if (!ctx) return;
    ctx.clearRect(0, 0, W, H);
    
    for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.speedX;
        p.y -= p.speedY;
        p.angle += p.spin;
        
        if (p.y < -50 || p.x > W + 50 || p.x < -50) {
            particles[i] = createParticle();
            particles[i].y = H + 10;
            particles[i].x = Math.random() * W;
        }
        
        ctx.save();
        ctx.globalAlpha = p.opacity;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size * 0.6, p.size, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
    
    requestAnimationFrame(animateParticles);
}

// Reveal Animation with Intersection Observer
function initRevealAnimation() {
    const revealElements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.15 });
    
    revealElements.forEach(el => observer.observe(el));
}

// Candle System with Fireworks
let blownCount = 0;
let wishRevealed = false;

function initCandles() {
    const candles = document.querySelectorAll('.candle');
    candles.forEach((candle, index) => {
        candle.addEventListener('click', () => blowCandle(index));
        candle.addEventListener('touchstart', (e) => {
            e.preventDefault();
            blowCandle(index);
        });
    });
}

function blowCandle(index) {
    const flame = document.getElementById(`flame-${index}`);
    if (!flame || flame.classList.contains('out')) return;
    
    flame.classList.add('out');
    blownCount++;
    
    // Create mini confetti effect
    createConfetti(15);
    
    if (blownCount === 3 && !wishRevealed) {
        wishRevealed = true;
        const wishDiv = document.getElementById('wish-reveal');
        wishDiv.classList.add('show');
        
        const hint = document.getElementById('blow-hint');
        if (hint) {
            hint.innerHTML = '🎉 Your wish has ascended to the stars! 🎉';
        }
        
        // Grand fireworks
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                createFirework();
            }, i * 300);
        }
        
        // Create floating hearts
        createFloatingHeartsBurst();
    }
}

function createConfetti(count) {
    for (let i = 0; i < count; i++) {
        const confetti = document.createElement('div');
        confetti.innerHTML = ['✨', '💖', '⭐', '🌹', '💫'][Math.floor(Math.random() * 5)];
        confetti.style.position = 'fixed';
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.top = window.innerHeight / 2 + 'px';
        confetti.style.fontSize = Math.random() * 20 + 15 + 'px';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '9999';
        confetti.style.transition = 'all 1s ease-out';
        document.body.appendChild(confetti);
        
        setTimeout(() => {
            confetti.style.transform = `translateY(-${Math.random() * 200 + 100}px) translateX(${(Math.random() - 0.5) * 100}px)`;
            confetti.style.opacity = '0';
        }, 10);
        
        setTimeout(() => confetti.remove(), 1000);
    }
}

function createFirework() {
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight * 0.5 + 50;
    
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.innerHTML = ['✨', '💖', '⭐', '🌹', '💫', '🎆'][Math.floor(Math.random() * 6)];
        particle.style.position = 'fixed';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.fontSize = Math.random() * 18 + 12 + 'px';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '9999';
        particle.style.transition = 'all 1s ease-out';
        document.body.appendChild(particle);
        
        const angle = (i / 30) * Math.PI * 2;
        const velocity = Math.random() * 100 + 50;
        const dx = Math.cos(angle) * velocity;
        const dy = Math.sin(angle) * velocity;
        
        setTimeout(() => {
            particle.style.transform = `translate(${dx}px, ${dy}px)`;
            particle.style.opacity = '0';
        }, 10);
        
        setTimeout(() => particle.remove(), 1000);
    }
}

function createFloatingHeartsBurst() {
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerHTML = '❤️';
            heart.style.position = 'fixed';
            heart.style.left = Math.random() * window.innerWidth + 'px';
            heart.style.bottom = '-50px';
            heart.style.fontSize = Math.random() * 25 + 15 + 'px';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '9998';
            heart.style.transition = 'all 3s ease-out';
            document.body.appendChild(heart);
            
            setTimeout(() => {
                heart.style.transform = `translateY(-${Math.random() * 500 + 300}px)`;
                heart.style.opacity = '0';
            }, 10);
            
            setTimeout(() => heart.remove(), 3000);
        }, i * 50);
    }
}

// Music Player
let audio = null;
let isPlaying = false;

function initMusicPlayer() {
    audio = document.getElementById('bg-music');
    const musicBtn = document.getElementById('music-toggle');
    
    if (!audio || !musicBtn) return;
    
    audio.volume = 0.5;
    
    // Try to autoplay (browsers may block)
    const playPromise = audio.play();
    if (playPromise !== undefined) {
        playPromise.then(() => {
            isPlaying = true;
            musicBtn.classList.add('playing');
            musicBtn.querySelector('.music-text').textContent = 'Playing';
        }).catch(() => {
            isPlaying = false;
            musicBtn.classList.remove('playing');
            musicBtn.querySelector('.music-text').textContent = 'Play Music';
        });
    }
    
    musicBtn.addEventListener('click', () => {
        if (isPlaying) {
            audio.pause();
            isPlaying = false;
            musicBtn.classList.remove('playing');
            musicBtn.querySelector('.music-text').textContent = 'Play Music';
        } else {
            audio.play().then(() => {
                isPlaying = true;
                musicBtn.classList.add('playing');
                musicBtn.querySelector('.music-text').textContent = 'Playing';
            }).catch(e => console.log('Audio play failed:', e));
        }
    });
}

// Custom Cursor Enhancement
function initCustomCursor() {
    const cursor = document.getElementById('cursor');
    const cursorDot = document.getElementById('cursor-dot');
    
    if (!cursor || !cursorDot) return;
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
        cursorDot.style.left = e.clientX + 'px';
        cursorDot.style.top = e.clientY + 'px';
    });
    
    // Add hover effect on clickable elements
    const clickables = document.querySelectorAll('button, .candle, .gift-card, .name-tag, .heart-card');
    clickables.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('active');
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('active');
        });
    });
}

// Name Tags Effect
function initNameTagsEffect() {
    const nameTags = document.querySelectorAll('.name-tag');
    nameTags.forEach(tag => {
        tag.addEventListener('click', () => {
            const text = tag.textContent;
            createFloatingMessage(`I love my ${text} ❤️`, tag);
        });
    });
}

// Gift Cards Effect
function initGiftCardsEffect() {
    const giftCards = document.querySelectorAll('.gift-card');
    giftCards.forEach(card => {
        card.addEventListener('click', () => {
            const title = card.querySelector('.gift-title')?.textContent || 'Gift';
            createFloatingMessage(`${title} for my love! 💝`, card);
            createConfetti(8);
        });
    });
}

// Heart Gallery Effect
function initHeartGalleryEffect() {
    const heartCards = document.querySelectorAll('.heart-card');
    heartCards.forEach(card => {
        card.addEventListener('click', () => {
            const text = card.querySelector('span:not(.heart-icon)')?.textContent || 'Love';
            createFloatingMessage(`You are my ${text}! 💖`, card);
        });
    });
}

function createFloatingMessage(message, element) {
    const rect = element.getBoundingClientRect();
    const msg = document.createElement('div');
    msg.textContent = message;
    msg.style.position = 'fixed';
    msg.style.left = rect.left + rect.width / 2 + 'px';
    msg.style.top = rect.top + 'px';
    msg.style.transform = 'translate(-50%, -50%)';
    msg.style.fontFamily = 'Great Vibes, cursive';
    msg.style.fontSize = '1.2rem';
    msg.style.color = '#f5d98b';
    msg.style.textShadow = '0 0 10px #e8315b';
    msg.style.pointerEvents = 'none';
    msg.style.zIndex = '10000';
    msg.style.whiteSpace = 'nowrap';
    msg.style.transition = 'all 1s ease-out';
    document.body.appendChild(msg);
    
    setTimeout(() => {
        msg.style.transform = 'translate(-50%, -80px)';
        msg.style.opacity = '0';
    }, 10);
    
    setTimeout(() => msg.remove(), 1000);
}

// Floating Hearts Background
function createFloatingHearts() {
    setInterval(() => {
        const heart = document.createElement('div');
        heart.innerHTML = ['❤️', '💖', '💗', '💓', '💝'][Math.floor(Math.random() * 5)];
        heart.style.position = 'fixed';
        heart.style.left = Math.random() * window.innerWidth + 'px';
        heart.style.bottom = '-30px';
        heart.style.fontSize = Math.random() * 20 + 15 + 'px';
        heart.style.opacity = Math.random() * 0.5 + 0.3;
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '1';
        heart.style.transition = 'all 6s linear';
        document.body.appendChild(heart);
        
        setTimeout(() => {
            heart.style.transform = `translateY(-${window.innerHeight + 50}px)`;
            heart.style.opacity = '0';
        }, 10);
        
        setTimeout(() => heart.remove(), 6000);
    }, 2000);
}

// Add floating roses animation
setInterval(() => {
    const rose = document.createElement('div');
    rose.innerHTML = ['🌹', '🌷', '🌸', '🌺'][Math.floor(Math.random() * 4)];
    rose.style.position = 'fixed';
    rose.style.left = Math.random() * window.innerWidth + 'px';
    rose.style.top = window.innerHeight + 'px';
    rose.style.fontSize = Math.random() * 20 + 20 + 'px';
    rose.style.opacity = Math.random() * 0.4 + 0.2;
    rose.style.pointerEvents = 'none';
    rose.style.zIndex = '1';
    rose.style.transition = 'all 8s linear';
    document.body.appendChild(rose);
    
    setTimeout(() => {
        rose.style.transform = `translateY(-${window.innerHeight + 100}px)`;
        rose.style.opacity = '0';
    }, 10);
    
    setTimeout(() => rose.remove(), 8000);
}, 3000);