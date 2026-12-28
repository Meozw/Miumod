(function () {
  const now = new Date();
  const d = now.getDate(), m = now.getMonth() + 1, y = now.getFullYear();

  let season = { label: 'Mùa đông', icons: ['❄', '✦'], dir: 1, speed: 0.7, count: 32 };

  if ((m === 12 && d === 31) || (m === 1 && d <= 3)) {
    season = { label: `Chúc Mừng Năm Mới ${y}`, icons: ['✨', '🎆', '⭐'], dir: -1, speed: 0.9, count: 30 };
  } else if (m === 1 || m === 2) {
    season = { label: 'Mùa xuân', icons: ['🌸', '🌼', '✦'], dir: 1, speed: 0.8, count: 26 };
  } else if (m >= 3 && m <= 5) {
    season = { label: 'Xuân - Hè', icons: ['🌸', '✨'], dir: 1, speed: 0.65, count: 24 };
  } else if (m >= 6 && m <= 8) {
    season = { label: 'Mùa hè', icons: ['✦', '✨'], dir: -1, speed: 0.55, count: 28 };
  } else if (m === 10 && d >= 25) {
    season = { label: 'Halloween', icons: ['🎃', '👻', '✦'], dir: 1, speed: 0.75, count: 22 };
  } else if (m === 9 || m === 10) {
    season = { label: 'Mùa thu', icons: ['🍂', '🍁'], dir: 1, speed: 0.85, count: 24 };
  } else if (m === 12 && d >= 20 && d <= 26) {
    season = { label: 'Giáng sinh', icons: ['❄', '🎄', '✨'], dir: 1, speed: 0.75, count: 32 };
  }

  // Tự động tạo canvas nền
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none;';
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  let W, H, items = [];

  function init() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
    items = Array.from({ length: season.count }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      size: Math.random() * 10 + 10,
      vy: (Math.random() * 0.8 + 0.4) * season.speed * season.dir,
      vx: (Math.random() - 0.5) * 0.6,
      alpha: Math.random() * 0.55 + 0.25,
      icon: season.icons[Math.floor(Math.random() * season.icons.length)],
      sway: Math.random() * Math.PI * 2
    }));
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    for (const p of items) {
      p.sway += 0.02;
      p.x += p.vx + Math.sin(p.sway) * 0.35;
      p.y += p.vy;

      if (season.dir === 1 && p.y > H + 20) { p.y = -20; p.x = Math.random() * W; }
      if (season.dir === -1 && p.y < -20) { p.y = H + 20; p.x = Math.random() * W; }
      if (p.x > W + 20) p.x = -20;
      if (p.x < -20) p.x = W + 20;

      ctx.globalAlpha = p.alpha;
      ctx.font = `${p.size}px sans-serif`;
      ctx.fillStyle = '#ffffff';
      ctx.fillText(p.icon, p.x, p.y);
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(animate);
  }

  window.addEventListener('resize', init);
  init();
  animate();
})();
