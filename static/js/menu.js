// Menu do cabeçalho: abre e fecha no celular e nos submenus (no lugar do script do Bootstrap).
(function () {
  var itens = document.querySelectorAll('[data-bs-toggle="dropdown"]');
  function fechar(menos) {
    itens.forEach(function (b) {
      if (b === menos) return;
      var m = b.parentElement.querySelector('.dropdown-menu');
      b.classList.remove('show'); b.setAttribute('aria-expanded', 'false');
      if (m) { m.classList.remove('show'); m.removeAttribute('data-bs-popper'); }
    });
  }
  itens.forEach(function (b) {
    b.addEventListener('click', function (e) {
      e.preventDefault();
      var m = b.parentElement.querySelector('.dropdown-menu');
      var abrir = !m.classList.contains('show');
      fechar(b);
      b.classList.toggle('show', abrir); b.setAttribute('aria-expanded', abrir);
      m.classList.toggle('show', abrir);
      if (abrir) m.setAttribute('data-bs-popper', 'static'); else m.removeAttribute('data-bs-popper');
    });
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('.dropdown')) fechar(); });
  document.addEventListener('keydown', function (e) {
    var item = e.target.closest && e.target.closest('.dropdown');
    if (e.key === 'Escape') {
      var aberto = document.querySelector('[data-bs-toggle="dropdown"].show');
      fechar();
      if (aberto && item) aberto.focus();
    } else if (item && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      var links = Array.prototype.slice.call(item.querySelectorAll('.dropdown-menu.show .dropdown-item'));
      if (!links.length) return;
      e.preventDefault();
      var i = links.indexOf(e.target), passo = e.key === 'ArrowDown' ? 1 : -1;
      links[i < 0 ? 0 : (i + passo + links.length) % links.length].focus();
    }
  });
  document.querySelectorAll('[data-bs-toggle="collapse"]').forEach(function (b) {
    var alvo = document.querySelector(b.getAttribute('data-bs-target'));
    b.addEventListener('click', function () {
      var abrir = alvo.classList.toggle('show');
      b.classList.toggle('collapsed', !abrir); b.setAttribute('aria-expanded', abrir);
    });
  });
})();
