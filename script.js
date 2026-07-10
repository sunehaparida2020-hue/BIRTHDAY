document.addEventListener('DOMContentLoaded', () => {

  // ---------- BALLOON POPPING ----------
  const balloons = document.querySelectorAll('.balloon');
  const wishBtn = document.getElementById('wish-btn');
  const hintText = document.getElementById('hint-text');
  let poppedCount = 0;

  balloons.forEach(balloon => {
    balloon.addEventListener('click', () => {
      if (balloon.classList.contains('popped')) return;

      const note = document.createElement('div');
      note.className = 'balloon-note';
      note.textContent = balloon.dataset.note;
      balloon.appendChild(note);
      setTimeout(() => note.remove(),10000);

      balloon.classList.add('popped');
      poppedCount++;

      if (poppedCount === balloons.length) {
        wishBtn.classList.add('active');
        hintText.textContent = 'make your wish...';
      }
    });
  });

  // ---------- CAKE / CANDLES ----------
  wishBtn.addEventListener('click', () => {
    if (!wishBtn.classList.contains('active')) return;

    document.querySelectorAll('.candle').forEach((c, i) => {
      setTimeout(() => c.classList.add('blown'), i * 300);
    });

    setTimeout(() => {
      transitionToUniverse();
    }, 1600);
  });

  function transitionToUniverse() {
    const party = document.getElementById('party-screen');
    const universe = document.getElementById('universe-screen');

    party.style.transition = 'opacity 1.2s ease';
    party.style.opacity = '0';

    setTimeout(() => {
      party.classList.add('hidden');
      universe.classList.remove('hidden');
      initStarfield();
    }, 1200);
  }

  // ---------- BACKGROUND STARFIELD (canvas) ----------
  function initStarfield() {
    const canvas = document.getElementById('stars-canvas');
    const ctx = canvas.getContext('2d');

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const stars = [];
    const STAR_COUNT = 180;

    for (let i = 0; i < STAR_COUNT; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.4 + 0.2,
        alpha: Math.random(),
        delta: (Math.random() * 0.02) + 0.005
      });
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      stars.forEach(s => {
        s.alpha += s.delta;
        if (s.alpha <= 0 || s.alpha >= 1) s.delta *= -1;

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${s.alpha})`;
        ctx.fill();
      });
      requestAnimationFrame(draw);
    }
    draw();
  }

  // ---------- SPECIAL CLICKABLE STARS ----------
  const specialStars = document.querySelectorAll('.special-star');
  const messageBox = document.getElementById('message-box');
  const messageText = document.getElementById('message-text');
  const closeBtn = document.getElementById('close-message');

  specialStars.forEach(star => {
    star.addEventListener('click', () => {
      messageText.textContent = star.dataset.message;
      messageBox.classList.remove('hidden');
    });
  });

  closeBtn.addEventListener('click', () => {
    messageBox.classList.add('hidden');
  });
});
