// Formulários sem servidor: monta o e-mail no programa do próprio visitante.
document.querySelectorAll('form[data-assunto]').forEach(function (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var linhas = [];
    form.querySelectorAll('input[name],textarea[name],select[name]').forEach(function (c) {
      if (c.value.trim()) linhas.push(c.dataset.rotulo + ': ' + c.value.trim());
    });
    location.href = 'mailto:contato@wayafortis.com.br?subject=' + encodeURIComponent(form.dataset.assunto) +
      '&body=' + encodeURIComponent(linhas.join('\r\n'));
    var aviso = form.querySelector('[role=status]');
    if (aviso) aviso.textContent = 'Abrimos o seu programa de e-mail com a mensagem pronta. Confira e clique em enviar.';
  });
});
