/* =====================================================
   AANYA'S BIRTHDAY WEBSITE — SCRIPT.JS
   Beginner-friendly comments throughout.
   Sections are labelled so you can find & edit things easily.
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ============================================
     1. LOADING SCREEN
     Fake progress bar, then fade the loader away.
  ============================================ */
  const loadingScreen = document.getElementById('loading-screen');
  const progressFill = document.getElementById('progressBarFill');

  let progress = 0;
  const progressInterval = setInterval(() => {
    progress += Math.random() * 18;
    if (progress >= 100) {
      progress = 100;
      clearInterval(progressInterval);
      setTimeout(() => {
        loadingScreen.classList.add('fade-out');
      }, 300);
    }
    progressFill.style.width = progress + '%';
  }, 200);


  /* ============================================
     2. CUSTOM CURSOR
     Follows the mouse. Skipped automatically on touch
     devices via CSS (see style.css @media hover:none).
  ============================================ */
  const cursor = document.getElementById('customCursor');
  const cursorDot = document.getElementById('customCursorDot');

  window.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    cursorDot.style.left = e.clientX + 'px';
    cursorDot.style.top = e.clientY + 'px';
  });

  // Grow cursor slightly on clickable elements
  document.querySelectorAll('button, .polaroid, .envelope, .secret-sunflower, a').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.style.width = cursor.style.height = '50px');
    el.addEventListener('mouseleave', () => cursor.style.width = cursor.style.height = '30px');
  });


  /* ============================================
     3. LANDING SCREEN SPARKLES
     Randomly spawns little ✨ sparkles behind the button.
  ============================================ */
  const sparkleContainer = document.getElementById('landingSparkles');
  function spawnSparkle() {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.textContent = '✨';
    sparkle.style.left = Math.random() * 100 + '%';
    sparkle.style.top = Math.random() * 100 + '%';
    sparkle.style.fontSize = (0.8 + Math.random() * 1.2) + 'rem';
    sparkleContainer.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 3000);
  }
  const sparkleInterval = setInterval(spawnSparkle, 300);


  /* ============================================
     4. OPENING BUTTON: ripple + transition to main site
  ============================================ */
  const openButton = document.getElementById('openButton');
  const landingScreen = document.getElementById('landing-screen');
  const mainSite = document.getElementById('main-site');
  const bgMusic = document.getElementById('bgMusic');

  openButton.addEventListener('click', (e) => {
    // Ripple effect at click position
    const ripple = openButton.querySelector('.btn-ripple');
    const rect = openButton.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
    ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
    ripple.classList.remove('animate');
    void ripple.offsetWidth; // restart animation
    ripple.classList.add('animate');

    // Burst of petals + confetti immediately
    burstPetals(30);
    launchConfetti(150);

    // Try to start music (may be blocked until user gesture — this click counts!)
    bgMusic.volume = 0.55;
    bgMusic.play().catch(() => { /* autoplay blocked, user can use toggle */ });

    // Fade landing screen out, reveal main site
    setTimeout(() => {
      landingScreen.classList.add('fade-out');
      mainSite.classList.remove('hidden');
      clearInterval(sparkleInterval);
      initScrollReveal();
    }, 500);
  });


  /* ============================================
     5. CONFETTI (canvas-based)
  ============================================ */
  const canvas = document.getElementById('confettiCanvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });

  const confettiColors = ['#F7C948', '#FFDDE4', '#DFF4FF', '#F5E6D3', '#ffffff'];
  let confettiPieces = [];

  function launchConfetti(count = 100) {
    for (let i = 0; i < count; i++) {
      confettiPieces.push({
        x: Math.random() * canvas.width,
        y: -20 - Math.random() * canvas.height * 0.3,
        w: 6 + Math.random() * 6,
        h: 10 + Math.random() * 6,
        color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
        speedY: 2 + Math.random() * 3,
        speedX: -1 + Math.random() * 2,
        rotation: Math.random() * 360,
        spin: -6 + Math.random() * 12
      });
    }
    if (!confettiRunning) animateConfetti();
  }

  let confettiRunning = false;
  function animateConfetti() {
    confettiRunning = true;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    confettiPieces.forEach(p => {
      p.y += p.speedY;
      p.x += p.speedX;
      p.rotation += p.spin;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation * Math.PI / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    confettiPieces = confettiPieces.filter(p => p.y < canvas.height + 30);
    if (confettiPieces.length > 0) {
      requestAnimationFrame(animateConfetti);
    } else {
      confettiRunning = false;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }


  /* ============================================
     6. FALLING SUNFLOWER PETALS (main site background)
  ============================================ */
  const petalsLayer = document.getElementById('floatingPetals');
  const petalEmojis = ['🌻', '🌼', '🍃'];

  function burstPetals(count = 15) {
    for (let i = 0; i < count; i++) {
      spawnPetal();
    }
  }

  function spawnPetal() {
    const petal = document.createElement('div');
    petal.className = 'petal';
    petal.textContent = petalEmojis[Math.floor(Math.random() * petalEmojis.length)];
    petal.style.left = Math.random() * 100 + '%';
    const duration = 6 + Math.random() * 6;
    petal.style.animationDuration = duration + 's';
    petal.style.fontSize = (1 + Math.random() * 1.2) + 'rem';
    petalsLayer.appendChild(petal);
    setTimeout(() => petal.remove(), duration * 1000);
  }
  // Gentle continuous petal drift throughout the main site
  setInterval(() => {
    if (!mainSite.classList.contains('hidden')) spawnPetal();
  }, 900);


  /* ============================================
     7. MOUSE GLOW EFFECT
  ============================================ */
  const mouseGlow = document.getElementById('mouseGlow');
  window.addEventListener('mousemove', (e) => {
    mouseGlow.style.left = e.clientX + 'px';
    mouseGlow.style.top = e.clientY + 'px';
  });


  /* ============================================
     8. FLOATING CHAT BUBBLES
     Cycles through the fixed set of messages, spawning
     them at random positions so they drift around.
  ============================================ */
  const chatMessages = [
    "Happy birthday, sunshine 🌻",
    "Today's all about you ✨",
    "Hope you're smiling right now :)",
    "You deserve the best day ever 💛",
    "The world is brighter with you in it.",
    "Don't forget to make a wish ⭐",
    "You make ordinary days special.",
    "Keep shining, birthday girl 🌼"
  ];
  const bubbleLayer = document.getElementById('chatBubblesLayer');
  let bubbleIndex = 0;

  function spawnBubble() {
    const bubble = document.createElement('div');
    bubble.className = 'chat-bubble';
    bubble.textContent = chatMessages[bubbleIndex % chatMessages.length];
    bubbleIndex++;

    // Random horizontal position, keep away from very edges
    bubble.style.left = (5 + Math.random() * 80) + '%';
    bubble.style.top = (10 + Math.random() * 70) + '%';

    bubbleLayer.appendChild(bubble);
    // Remove after its animation cycle finishes
    setTimeout(() => bubble.remove(), 12000);
  }

  setInterval(() => {
    if (!mainSite.classList.contains('hidden')) spawnBubble();
  }, 4000);


  /* ============================================
     9. SCROLL REVEAL ANIMATIONS
     Adds .visible to elements as they enter viewport.
  ============================================ */
  function initScrollReveal() {
    document.querySelectorAll('.section, .polaroid, .hero-glass').forEach(el => {
      el.classList.add('reveal');
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.15 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  }


  /* ============================================
     10. PARALLAX EFFECT ON HERO
  ============================================ */
  const hero = document.getElementById('hero');
  window.addEventListener('scroll', () => {
    if (hero) {
      const offset = window.scrollY;
      hero.style.backgroundPositionY = (offset * 0.3) + 'px';
      const glass = hero.querySelector('.hero-glass');
      if (glass && offset < window.innerHeight) {
        glass.style.transform = `translateY(${offset * 0.15}px)`;
      }
    }
  });


  /* ============================================
     11. MUSIC TOGGLE
  ============================================ */
  const musicToggle = document.getElementById('musicToggle');
  const musicIcon = document.getElementById('musicIcon');
  let musicPlaying = true;

  musicToggle.addEventListener('click', () => {
    if (musicPlaying) {
      bgMusic.pause();
      musicIcon.textContent = '🔇';
    } else {
      bgMusic.play().catch(() => {});
      musicIcon.textContent = '🔊';
    }
    musicPlaying = !musicPlaying;
  });


  /* ============================================
     12. ENVELOPE + TYPEWRITER LETTER
  ============================================ */
  const envelope = document.getElementById('envelope');
  const letterPaper = document.getElementById('letterPaper');
  const letterTextEl = document.getElementById('letterText');

  // EDIT THE LETTER TEXT HERE:
  const letterContent = `Dear Aaanya,

Happy Birthday!!!! It's a really big day for you today and I really hope you enjoy it! WOW you're 18 years old, big gurl, and you're still the prettiest and best girl in the whole world.

I remember seeing you on the first day of the MUN and I immediately knew it was you. I was kinda nervous to call out to you before you noticed me but then we finally met and did the whole MUN together. We wrote communiques and did other stuff in the MUN and those are memories I will never forget as they're the first memories I have with my favourite girl in the world. I don't know how we got so close in such a small period of time but I'm the luckiest guy in the world to have met you.

You've been a constant pillar of support in my life ever since we started talking and I feel like it's gonna stay like that for a long long time. You deserve everything the world has to offer.

You dream big, and you're playful, cute, fun, angry sometimes and really really the best person anyone can meet. I hope you keep living your life as you because the light that you give everyone around you is something unique only to you.

I remember sunflowers not because they're your favourite flowers but because a sunflower reminds me of you.

Hope you have the best day ever!

Yours,
Shubham~`;

  let letterOpened = false;

  envelope.addEventListener('click', () => {
    if (letterOpened) return;
    letterOpened = true;

    envelope.classList.add('open');

    setTimeout(() => {
      letterPaper.classList.add('visible');
      typewriterEffect(letterContent, letterTextEl);
    }, 600);
  });

  function typewriterEffect(text, el, speed = 28) {
    el.textContent = '';
    el.classList.remove('done');
    let i = 0;
    function typeChar() {
      if (i < text.length) {
        el.textContent += text.charAt(i);
        i++;
        setTimeout(typeChar, speed);
      } else {
        el.classList.add('done');
      }
    }
    typeChar();
  }


  /* ============================================
     13. SECRET SUNFLOWER (click 5 times)
  ============================================ */
  const secretSunflower = document.getElementById('secretSunflower');
  const secretMessage = document.getElementById('secretMessage');
  let secretClicks = 0;

  secretSunflower.addEventListener('click', () => {
    secretClicks++;
    secretSunflower.classList.remove('pulse');
    void secretSunflower.offsetWidth;
    secretSunflower.classList.add('pulse');

    if (secretClicks >= 5) {
      secretMessage.classList.remove('hidden');
      burstPetals(20);
      launchConfetti(200);
      secretClicks = 0; // reset so it can be re-triggered for fun
    }
  });

});
