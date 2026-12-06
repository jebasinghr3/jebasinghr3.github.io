// Click (or press Enter on) any image in a .gallery, or any <img class="zoom">, to enlarge it.
// Click anywhere or press Esc to close.
(function () {
  var imgs = document.querySelectorAll('.gallery img, img.zoom');
  if (!imgs.length || typeof HTMLDialogElement === 'undefined') return;

  var dlg = document.createElement('dialog');
  dlg.className = 'lightbox';
  var big = document.createElement('img');
  dlg.appendChild(big);
  document.body.appendChild(dlg);

  function open(img) {
    big.src = img.currentSrc || img.src;
    big.alt = img.alt;
    dlg.showModal();
  }

  imgs.forEach(function (img) {
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.addEventListener('click', function () { open(img); });
    img.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(img); }
    });
  });

  dlg.addEventListener('click', function () { dlg.close(); });
})();
