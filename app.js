(function () {
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lb-img');
  const cap = document.getElementById('lb-cap');
  const open = document.getElementById('lb-open');
  const closeBtn = lb ? lb.querySelector('.lb-close') : null;
  if (!lb || !img || !cap || !open) return;
  function openBox(href, caption) {
    img.src = href;
    img.alt = caption || '';
    cap.textContent = caption || '';
    open.href = href;
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeBox() {
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  document.querySelectorAll('a.shot-link').forEach(function (a) {
    a.addEventListener('click', function (ev) {
      const href = a.getAttribute('href');
      if (!href) return;
      if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button === 1) return;
      ev.preventDefault();
      openBox(href, a.getAttribute('data-caption') || '');
    });
  });
  if (closeBtn) closeBtn.addEventListener('click', closeBox);
  lb.addEventListener('click', function (ev) { if (ev.target === lb) closeBox(); });
  document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') closeBox(); });
})();
