(function () {
  'use strict';

  const modal = document.getElementById('gallery-modal');
  const modalImg = document.getElementById('gallery-modal-img');
  const modalCaption = document.getElementById('gallery-modal-caption');
  const closeBtn = document.querySelector('.gallery-modal-close');
  const triggers = document.querySelectorAll('.gallery-trigger');

  if (!modal || !triggers.length) return;

  function openModal(src, alt) {
    modalImg.src = src;
    modalImg.alt = alt;
    modalCaption.textContent = alt;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.hidden = true;
    modalImg.src = '';
    document.body.style.overflow = '';
  }

  triggers.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const img = btn.querySelector('img');
      if (img) openModal(img.src, img.alt);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', function (e) {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });
})();
