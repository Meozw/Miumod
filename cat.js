(function () {
  const cat = document.createElement('div');
  cat.style.cssText = `
    position: fixed;
    left: 0;
    top: 0;
    width: 44px;
    height: 44px;
    pointer-events: auto;
    cursor: pointer;
    z-index: 9999;
    user-select: none;
    will-change: transform;
  `;

  cat.innerHTML = `
    <svg viewBox="0 0 64 64" width="44" height="44" style="overflow:visible;filter:drop-shadow(0 4px 8px rgba(0,0,0,0.45));">
      <!-- Đuôi -->
      <path id="catTail" d="M14 42 Q4 34 8 22" fill="none" stroke="#f8eff1" stroke-width="5" stroke-linecap="round"/>
      <!-- Thân -->
      <ellipse cx="30" cy="42" rx="15" ry="11" fill="#f8eff1"/>
      <!-- Chân -->
      <line id="legL" x1="22" y1="50" x2="22" y2="57" stroke="#f8eff1" stroke-width="4.5" stroke-linecap="round"/>
      <line id="legR" x1="38" y1="50" x2="38" y2="57" stroke="#f8eff1" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Đầu -->
      <circle cx="38" cy="28" r="13" fill="#f8eff1"/>
      <!-- Tai trái & phải -->
      <polygon points="27,20 25,8 35,16" fill="#f8eff1"/>
      <polygon points="41,16 51,8 49,20" fill="#f8eff1"/>
      <polygon points="28,18 27,11 33,16" fill="#f497a9"/>
      <polygon points="43,16 49,11 48,18" fill="#f497a9"/>
      <!-- Mắt -->
      <circle class="cat-eye" cx="34" cy="27" r="2.2" fill="#180a0e"/>
      <circle class="cat-eye" cx="43" cy="27" r="2.2" fill="#180a0e"/>
      <!-- Má hồng & mũi -->
      <ellipse cx="30" cy="30.5" rx="2.2" ry="1.2" fill="#f497a9" opacity="0.7"/>
      <ellipse cx="47" cy="30.5" rx="2.2" ry="1.2" fill="#f497a9" opacity="0.7"/>
      <polygon points="37.5,29.5 40.5,29.5 39,31.5" fill="#f497a9"/>
    </svg>
  `;
  document.body.appendChild(cat);

  const tail = cat.querySelector('#catTail');
  const legL = cat.querySelector('#legL');
  const legR = cat.querySelector('#legR');
  const eyes = cat.querySelectorAll('.cat-eye');

  let x = window.innerWidth / 2;
  let y = window.innerHeight / 2;
  let targetX = x;
  let targetY = y;
  let facing = 1;
  let tick = 0;

  // Theo dõi chuột trên PC và chạm tay trên điện thoại
  window.addEventListener('mousemove', (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
  });

  window.addEventListener('touchstart', (e) => {
    if (e.touches[0]) {
      targetX = e.touches[0].clientX;
      targetY = e.touches[0].clientY;
    }
  }, { passive: true });

  window.addEventListener('touchmove', (e) => {
    if (e.touches[0]) {
      targetX = e.touches[0].clientX;
      targetY = e.touches[0].clientY;
    }
  }, { passive: true });

  // Chạm vào mèo sẽ thả tim
  cat.addEventListener('click', (e) => {
    e.stopPropagation();
    const heart = document.createElement('div');
    heart.textContent = '❤';
    heart.style.cssText = `
      position: fixed;
      left: ${x}px;
      top: ${y - 24}px;
      color: var(--accent, #f497a9);
      font-size: 16px;
      pointer-events: none;
      z-index: 10000;
      transition: transform 0.8s ease-out, opacity 0.8s ease-out;
    `;
    document.body.appendChild(heart);
    requestAnimationFrame(() => {
      heart.style.transform = 'translateY(-28px) scale(1.3)';
      heart.style.opacity = '0';
    });
    setTimeout(() => heart.remove(), 800);
  });

  // Chớp mắt tự nhiên
  setInterval(() => {
    eyes.forEach(eye => eye.setAttribute('ry', '0.3'));
    setTimeout(() => {
      eyes.forEach(eye => eye.setAttribute('r', '2.2'));
      eyes.forEach(eye => eye.removeAttribute('ry'));
    }, 140);
  }, 3500);

  function loop() {
    tick += 0.15;
    const dx = targetX - x;
    const dy = targetY - y;
    const dist = Math.hypot(dx, dy);

    if (dist > 28) {
      x += dx * 0.08;
      y += dy * 0.08;
      if (Math.abs(dx) > 2) facing = dx > 0 ? 1 : -1;

      // Hiệu ứng chạy bước chân
      const step = Math.sin(tick * 2.2) * 4;
      legL.setAttribute('x2', 22 + step);
      legR.setAttribute('x2', 38 - step);
    } else {
      legL.setAttribute('x2', 22);
      legR.setAttribute('x2', 38);
    }

    // Hiệu ứng vẫy đuôi liên tục
    const wag = Math.sin(tick) * 5;
    tail.setAttribute('d', `M14 42 Q${4 + wag} 34 ${8 + wag} 22`);

    cat.style.transform = `translate(${x - 22}px, ${y - 22}px) scaleX(${facing})`;
    requestAnimationFrame(loop);
  }

  loop();
})();
