(function () {
  'use strict';

  const canvas = document.getElementById('fireworks-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height;
  const fireworks = [];
  const particles = [];

  const colors = [
    '#ffd700', '#ff6b6b', '#00d4f5', '#ff4757',
    '#ffffff', '#ffa502', '#7bed9f', '#e056fd',
    '#ff6348', '#1e90ff', '#f368e0'
  ];

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  window.addEventListener('resize', resize);
  resize();

  function random(min, max) {
    return Math.random() * (max - min) + min;
  }

  function Firework() {
    this.x = random(width * 0.1, width * 0.9);
    this.y = height;
    this.targetY = random(height * 0.1, height * 0.45);
    this.speed = random(4, 7);
    this.color = colors[Math.floor(Math.random() * colors.length)];
    this.trail = [];
    this.exploded = false;
    this.radius = 2;
  }

  Firework.prototype.update = function () {
    if (!this.exploded) {
      this.trail.push({ x: this.x, y: this.y, alpha: 1 });
      if (this.trail.length > 8) this.trail.shift();

      this.y -= this.speed;
      this.speed *= 0.98;

      if (this.y <= this.targetY || this.speed < 1) {
        this.exploded = true;
        explode(this.x, this.y, this.color);
      }
    }
  };

  Firework.prototype.draw = function () {
    if (!this.exploded) {
      this.trail.forEach((t, i) => {
        const alpha = (i / this.trail.length) * 0.6;
        ctx.beginPath();
        ctx.arc(t.x, t.y, this.radius * (i / this.trail.length + 0.5), 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.globalAlpha = alpha;
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.shadowBlur = 10;
      ctx.shadowColor = this.color;
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  };

  function Particle(x, y, color) {
    const angle = random(0, Math.PI * 2);
    const speed = random(1, 6);
    this.x = x;
    this.y = y;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
    this.color = color;
    this.alpha = 1;
    this.decay = random(0.008, 0.02);
    this.gravity = 0.04;
    this.radius = random(1.5, 3);
    this.friction = 0.97;
  }

  Particle.prototype.update = function () {
    this.vx *= this.friction;
    this.vy *= this.friction;
    this.vy += this.gravity;
    this.x += this.vx;
    this.y += this.vy;
    this.alpha -= this.decay;
  };

  Particle.prototype.draw = function () {
    ctx.save();
    ctx.globalAlpha = this.alpha;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.shadowBlur = 6;
    ctx.shadowColor = this.color;
    ctx.fill();
    ctx.restore();
  };

  function explode(x, y, color) {
    const count = Math.floor(random(40, 80));
    for (let i = 0; i < count; i++) {
      const pColor = i % 3 === 0 ? color : colors[Math.floor(Math.random() * colors.length)];
      particles.push(new Particle(x, y, pColor));
    }

    // Ring burst
    for (let i = 0; i < 12; i++) {
      const angle = (Math.PI * 2 / 12) * i;
      const p = new Particle(x, y, color);
      p.vx = Math.cos(angle) * 5;
      p.vy = Math.sin(angle) * 5;
      p.decay = 0.015;
      particles.push(p);
    }
  }

  function launchFirework() {
    fireworks.push(new Firework());
  }

  // Initial burst
  for (let i = 0; i < 3; i++) {
    setTimeout(launchFirework, i * 400);
  }

  // Continuous fireworks
  setInterval(function () {
    if (fireworks.length < 4) {
      launchFirework();
    }
  }, 800);

  // Extra bursts on click
  document.addEventListener('click', function (e) {
    if (e.target.closest('a, button, iframe')) return;
    explode(e.clientX, e.clientY, colors[Math.floor(Math.random() * colors.length)]);
    setTimeout(launchFirework, 200);
  });

  function animate() {
    ctx.fillStyle = 'rgba(10, 14, 26, 0.2)';
    ctx.fillRect(0, 0, width, height);

    fireworks.forEach(function (fw, i) {
      fw.update();
      fw.draw();
      if (fw.exploded) fireworks.splice(i, 1);
    });

    particles.forEach(function (p, i) {
      p.update();
      p.draw();
      if (p.alpha <= 0) particles.splice(i, 1);
    });

    requestAnimationFrame(animate);
  }

  animate();
})();
