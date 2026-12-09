// Site da Rigamura Studios: idioma escolhido, trailer sob demanda e imagens ampliadas. Sem cookies e sem rastreio.
(function () {
  // Idioma: guarda a escolha para a raiz nao redirecionar de novo.
  document.querySelectorAll('.langs a').forEach(function (a) {
    a.addEventListener('click', function () { try { localStorage.setItem('lang', a.dataset.lang); } catch (e) {} });
  });

  // Ceu da abertura: quem pede menos movimento no aparelho ve a imagem parada.
  var sky = document.querySelector('.sky-video');
  if (sky && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) { sky.removeAttribute('autoplay'); sky.pause(); }

  // Trailer: o player do YouTube so carrega quando a pessoa toca (dominio sem cookies).
  document.querySelectorAll('.video-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(b.dataset.video) + '?autoplay=1&rel=0&playsinline=1';
      f.title = b.getAttribute('aria-label') || 'Trailer';
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen = true;
      b.replaceWith(f);
    });
  });

  // Imagens ampliadas.
  var box = document.getElementById('lightbox');
  var shots = Array.prototype.slice.call(document.querySelectorAll('.shot'));
  if (!box || !shots.length || typeof box.showModal !== 'function') return;
  var img = box.querySelector('img'), cap = box.querySelector('figcaption'), at = 0;
  function show(i) {
    at = (i + shots.length) % shots.length;
    img.src = shots[at].dataset.full; img.alt = shots[at].dataset.cap; cap.textContent = shots[at].dataset.cap;
  }
  shots.forEach(function (s, i) { s.addEventListener('click', function () { show(i); box.showModal(); }); });
  box.querySelector('.lb-close').addEventListener('click', function () { box.close(); });
  box.querySelector('.lb-prev').addEventListener('click', function () { show(at - 1); });
  box.querySelector('.lb-next').addEventListener('click', function () { show(at + 1); });
  box.addEventListener('click', function (e) { if (e.target === box || e.target.tagName === 'FIGURE') box.close(); });
  box.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); });
})();
