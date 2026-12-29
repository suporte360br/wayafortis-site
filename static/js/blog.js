// filtro por categoria na lista do blog
document.querySelectorAll('.filtros button').forEach(function (b) {
  b.addEventListener('click', function () {
    document.querySelectorAll('.filtros button').forEach(function (o) { o.setAttribute('aria-pressed', o === b); });
    document.querySelectorAll('.cartao-blog').forEach(function (c) { c.hidden = !!b.dataset.f && c.dataset.c !== b.dataset.f; });
  });
});
