(function () {
  'use strict';

  const cfg = window.3gbBrgtwyxPWeeWLynYxRj2tBBHDYfjdVTfa5gXzpump;
  if (!cfg) return;

  const embedParams = '?embed=1&loadChartSettings=0&chartLeftToolbar=0&chartDefaultOnMobile=1&chartTheme=dark&theme=dark&chartStyle=0&chartType=usd&interval=15';
  const embedSrc = cfg.dexUrl + embedParams;

  document.querySelectorAll('.pump-link').forEach(function (el) {
    el.href = cfg.pumpUrl;
  });
  document.querySelectorAll('.swap-link').forEach(function (el) {
    el.href = cfg.swapUrl;
  });
  document.querySelectorAll('.dex-link').forEach(function (el) {
    el.href = cfg.dexUrl;
  });
  document.querySelectorAll('.x-link').forEach(function (el) {
    el.href = cfg.xUrl;
  });

  const embed = document.querySelector('.dex-embed');
  if (embed) embed.src = embedSrc;

  const caEl = document.getElementById('contract-address');
  const copyBtn = document.getElementById('copy-ca');
  const copyValue = cfg.ca;

  if (caEl) {
    caEl.textContent = cfg.ca;
    caEl.setAttribute('data-copy', copyValue);
  }

  if (copyBtn && caEl) {
    copyBtn.addEventListener('click', async function () {
      const address = caEl.getAttribute('data-copy') || caEl.textContent.trim();
      try {
        await navigator.clipboard.writeText(address);
        copyBtn.classList.add('copied');
        copyBtn.querySelector('.copy-text').textContent = 'Copied!';
        copyBtn.querySelector('.copy-icon').textContent = '✅';
        setTimeout(function () {
          copyBtn.classList.remove('copied');
          copyBtn.querySelector('.copy-text').textContent = 'Copy';
          copyBtn.querySelector('.copy-icon').textContent = '📋';
        }, 2000);
      } catch {
        const textarea = document.createElement('textarea');
        textarea.value = address;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        copyBtn.querySelector('.copy-text').textContent = 'Copied!';
      }
    });
  }

  const confettiLayer = document.querySelector('.confetti-layer');
  if (confettiLayer) {
    const confettiColors = ['#ffd700', '#ff6b6b', '#00d4f5', '#ff4757', '#ffffff', '#ffa502', '#e056fd'];
    const shapes = ['square', 'circle', 'strip'];

    function createConfetti() {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      const color = confettiColors[Math.floor(Math.random() * confettiColors.length)];
      const shape = shapes[Math.floor(Math.random() * shapes.length)];
      const size = Math.random() * 10 + 6;
      const left = Math.random() * 100;
      const duration = Math.random() * 4 + 3;
      const delay = Math.random() * 2;

      piece.style.left = left + '%';
      piece.style.backgroundColor = color;
      piece.style.animationDuration = duration + 's';
      piece.style.animationDelay = delay + 's';

      if (shape === 'circle') {
        piece.style.borderRadius = '50%';
        piece.style.width = size + 'px';
        piece.style.height = size + 'px';
      } else if (shape === 'strip') {
        piece.style.width = size * 0.4 + 'px';
        piece.style.height = size * 1.5 + 'px';
        piece.style.borderRadius = '2px';
      } else {
        piece.style.width = size + 'px';
        piece.style.height = size + 'px';
      }

      confettiLayer.appendChild(piece);

      setTimeout(function () {
        piece.remove();
      }, (duration + delay) * 1000 + 500);
    }

    setInterval(createConfetti, 300);

    for (let i = 0; i < 20; i++) {
      setTimeout(createConfetti, i * 100);
    }
  }
})();
