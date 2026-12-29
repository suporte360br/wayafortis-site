// busca e filtro por categoria na lista do blog
(function () {
  var campo = document.getElementById('busca-blog'), aviso = document.querySelector('.contagem'), categoria = '';
  var normal = function (s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); };
  function aplicar() {
    var termos = normal(campo.value).split(/\s+/).filter(Boolean), n = 0;
    document.querySelectorAll('.cartao-blog').forEach(function (c) {
      var texto = c.dataset.k + ' ' + normal(c.textContent);
      var mostra = (!categoria || c.dataset.c === categoria) && termos.every(function (t) { return texto.indexOf(t) >= 0; });
      c.hidden = !mostra;
      if (mostra) n++;
    });
    aviso.textContent = !termos.length && !categoria ? '' : n ? n + (n === 1 ? ' matéria encontrada' : ' matérias encontradas') : 'Nenhuma matéria encontrada. Tente outra palavra.';
  }
  campo.addEventListener('input', aplicar);
  document.querySelectorAll('.filtros button').forEach(function (b) {
    b.addEventListener('click', function () {
      categoria = b.dataset.f;
      document.querySelectorAll('.filtros button').forEach(function (o) { o.setAttribute('aria-pressed', o === b); });
      aplicar();
    });
  });
})();
