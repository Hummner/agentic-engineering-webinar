"use strict";

const Fireworks = (() => {
  const PALETTE = ["#ffd98a", "#ff8a3d", "#ff6b6b", "#7ec8ff", "#b28dff", "#8ee6a8", "#ffffff"];

  let canvas = null;
  let context = null;
  let animationId = null;
  let running = false;
  let particles = [];
  let rockets = [];
  let width = 0;
  let height = 0;
  let dpr = 1;
  let startTime = 0;
  let lastFrame = 0;
  let lastSpawn = 0;
  let lastBoom = 0;
  let duration = 0;
  let reducedMotion = false;
  let onComplete = null;
  let onBoom = null;

  function start(targetCanvas, options = {}) {
    stop();

    canvas = targetCanvas;
    context = canvas.getContext("2d");
    if (!context) return;

    reducedMotion = Boolean(options.reducedMotion);
    duration =
      options.durationMs ||
      (reducedMotion ? CONFIG.FINALE_REDUCED_DURATION_MS : CONFIG.FINALE_DURATION_MS);
    onComplete = options.onComplete || null;
    onBoom = options.onBoom || null;

    particles = [];
    rockets = [];
    startTime = performance.now();
    lastFrame = startTime;
    lastSpawn = 0;
    lastBoom = 0;
    running = true;

    resize();

    for (let index = 0; index < 3; index += 1) {
      spawnRocket(0);
    }

    window.addEventListener("resize", resize);
    animationId = window.requestAnimationFrame(frame);
  }

  function stop() {
    running = false;

    if (animationId) {
      window.cancelAnimationFrame(animationId);
      animationId = null;
    }

    window.removeEventListener("resize", resize);

    if (context && canvas) {
      context.clearRect(0, 0, width, height);
    }

    particles = [];
    rockets = [];
  }

  function resize() {
    if (!canvas || !context) return;

    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth || window.innerWidth;
    height = canvas.clientHeight || window.innerHeight;
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function frame(now) {
    if (!running) return;

    const elapsed = now - startTime;
    const delta = Math.min(32, now - lastFrame) / 16.67;
    lastFrame = now;

    context.clearRect(0, 0, width, height);

    const spawnInterval = reducedMotion
      ? 1100
      : elapsed < duration * 0.25
        ? 420
        : elapsed < duration * 0.7
          ? 340
          : 240;

    if (elapsed - lastSpawn > spawnInterval) {
      lastSpawn = elapsed;
      spawnRocket(elapsed);
    }

    updateRockets(delta);
    updateParticles(delta);
    drawParticles();

    if (elapsed >= duration) {
      running = false;
      if (onComplete) onComplete();
      return;
    }

    animationId = window.requestAnimationFrame(frame);
  }

  function spawnRocket(elapsed) {
    const progress = elapsed / duration;
    const phase = progress < 0.3 ? 1 : progress < 0.75 ? 2 : 3;
    const x = width * (0.12 + Math.random() * 0.76);
    const targetY = height * (0.12 + Math.random() * 0.38);
    const color =
      phase === 3
        ? Math.random() < 0.5
          ? "#ffe3a3"
          : "#ffffff"
        : PALETTE[Math.floor(Math.random() * PALETTE.length)];

    rockets.push({
      x,
      y: height + 10,
      targetY,
      vy: -(height * 0.018 + Math.random() * 2.2),
      color,
      trail: []
    });
  }

  function updateRockets(delta) {
    for (let index = rockets.length - 1; index >= 0; index -= 1) {
      const rocket = rockets[index];

      rocket.trail.push({ x: rocket.x, y: rocket.y });
      if (rocket.trail.length > 8) rocket.trail.shift();

      rocket.y += rocket.vy * delta;
      rocket.vy += 0.18 * delta;

      context.beginPath();
      context.strokeStyle = rocket.color;
      context.globalAlpha = 0.7;
      context.lineWidth = 2;
      rocket.trail.forEach((point, pointIndex) => {
        if (pointIndex === 0) context.moveTo(point.x, point.y);
        else context.lineTo(point.x, point.y);
      });
      context.stroke();
      context.globalAlpha = 1;

      if (rocket.y <= rocket.targetY || rocket.vy >= 0) {
        burst(rocket.x, rocket.y, rocket.color);
        rockets.splice(index, 1);
      }
    }
  }

  function burst(x, y, color) {
    const count = reducedMotion ? 16 : 52 + Math.floor(Math.random() * 28);
    const speed = reducedMotion ? 1.8 : 3.2 + Math.random() * 2.2;

    for (let index = 0; index < count; index += 1) {
      if (particles.length >= CONFIG.FIREWORK_PARTICLE_CAP) break;

      const angle = Math.random() * Math.PI * 2;
      const velocity = speed * (0.4 + Math.random() * 0.9);

      particles.push({
        x,
        y,
        vx: Math.cos(angle) * velocity,
        vy: Math.sin(angle) * velocity,
        life: 1,
        decay: 0.008 + Math.random() * 0.012,
        color: Math.random() < 0.2 ? "#ffffff" : color,
        size: 2 + Math.random() * 2
      });
    }

    const now = performance.now();
    if (onBoom && now - lastBoom > 280) {
      lastBoom = now;
      onBoom();
    }
  }

  function updateParticles(delta) {
    for (let index = particles.length - 1; index >= 0; index -= 1) {
      const particle = particles[index];
      particle.x += particle.vx * delta;
      particle.y += particle.vy * delta;
      particle.vy += 0.045 * delta;
      particle.vx *= 0.99;
      particle.life -= particle.decay * delta;

      if (particle.life <= 0) particles.splice(index, 1);
    }
  }

  function drawParticles() {
    particles.forEach((particle) => {
      context.globalAlpha = Math.max(0, particle.life);
      context.fillStyle = particle.color;
      context.beginPath();
      context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      context.fill();
    });
    context.globalAlpha = 1;
  }

  return {
    start,
    stop,
    isRunning: () => running
  };
})();
