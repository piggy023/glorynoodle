(function () {
  var imgs = [].slice.call(document.querySelectorAll('.gallery img, .product-photos img'));
  if (!imgs.length) return;

  var ov = document.createElement('div');
  ov.className = 'lb';
  ov.hidden = true;
  ov.setAttribute('role', 'dialog');
  ov.setAttribute('aria-modal', 'true');
  ov.innerHTML =
    '<button class="lb-close" aria-label="Close">&times;</button>' +
    '<button class="lb-prev" aria-label="Previous">&#8249;</button>' +
    '<img alt="">' +
    '<button class="lb-next" aria-label="Next">&#8250;</button>';
  document.body.appendChild(ov);

  var big = ov.querySelector('img');
  var i = 0;
  if (imgs.length < 2) {
    ov.querySelector('.lb-prev').style.display = 'none';
    ov.querySelector('.lb-next').style.display = 'none';
  }

  function show(n) {
    i = (n + imgs.length) % imgs.length;
    big.src = imgs[i].currentSrc || imgs[i].src;
    big.alt = imgs[i].alt || '';
    ov.hidden = false;
    document.body.classList.add('lb-open');
  }
  function close() {
    ov.hidden = true;
    document.body.classList.remove('lb-open');
    big.removeAttribute('src');
  }

  imgs.forEach(function (im, k) {
    im.tabIndex = 0;
    im.addEventListener('click', function () { show(k); });
    im.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') show(k);
    });
  });

  ov.addEventListener('click', function (e) {
    var c = e.target.classList;
    if (e.target === ov || c.contains('lb-close')) close();
    else if (c.contains('lb-prev')) show(i - 1);
    else if (c.contains('lb-next')) show(i + 1);
  });

  document.addEventListener('keydown', function (e) {
    if (ov.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(i - 1);
    else if (e.key === 'ArrowRight') show(i + 1);
  });

  var x0 = null;
  ov.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  ov.addEventListener('touchend', function (e) {
    if (x0 === null || imgs.length < 2) return;
    var dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) show(dx < 0 ? i + 1 : i - 1);
    x0 = null;
  });
})();
