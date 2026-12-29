// Diagnóstico de segurança: calcula tudo no navegador, sem enviar nem guardar respostas.
(function () {
  const form = document.getElementById('diag');
  if (!form) return;
  const $ = (id) => document.getElementById(id);
  const perguntas = [...form.querySelectorAll('fieldset')];
  const marcada = (f) => f.querySelector('input:checked');
  const NIVEIS = [
    [90, 'Avançado', 'A base está bem cuidada. O foco agora é testar e manter.'],
    [70, 'Bom', 'Há uma boa base, com pontos que ainda abrem caminho para incidentes.'],
    [40, 'Em desenvolvimento', 'Existem controles, mas faltam partes importantes.'],
    [0, 'Inicial', 'A empresa está bastante exposta. Comece pelos três primeiros itens abaixo.'],
  ];
  const el = (tag, texto, classe) => {
    const e = document.createElement(tag);
    if (texto) e.textContent = texto;
    if (classe) e.className = classe;
    return e;
  };

  form.addEventListener('change', () => {
    perguntas.forEach((f) => {
      f.classList.toggle('ok', !!marcada(f));
      if (marcada(f)) f.classList.remove('falta');
    });
    const n = perguntas.filter(marcada).length;
    $('diag-barra').value = n;
    $('diag-conta').textContent = n + ' de ' + perguntas.length;
    if (n === perguntas.length) $('diag-aviso').hidden = true;
  });

  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const faltam = perguntas.filter((f) => !marcada(f));
    if (faltam.length) {
      faltam.forEach((f) => f.classList.add('falta'));
      $('diag-aviso').textContent = faltam.length === 1 ? 'Falta responder 1 pergunta.' : 'Faltam responder ' + faltam.length + ' perguntas.';
      $('diag-aviso').hidden = false;
      faltam[0].querySelector('input').focus({ preventScroll: true });
      faltam[0].scrollIntoView({ block: 'center' });
      return;
    }
    const nota = perguntas.reduce((s, f) => s + Number(marcada(f).value), 0);
    const [, nivel, texto] = NIVEIS.find((n) => nota >= n[0]);
    $('diag-nota').textContent = nota;
    $('diag-nivel').textContent = 'Nível: ' + nivel;
    $('diag-texto').textContent = texto;
    // primeiro o que falta por inteiro, depois o que está em parte; dentro de cada grupo, a ordem das perguntas
    const pontos = perguntas.filter((f) => marcada(f).value !== '10')
      .sort((a, b) => Number(marcada(a).value) - Number(marcada(b).value));
    $('diag-titulo').textContent = pontos.length ? 'O que corrigir, em ordem' : 'Nenhum ponto pendente';
    $('diag-lista').replaceChildren(...pontos.map((f, i) => {
      const c = el('div', '', 'cartao');
      const a = el('a', f.dataset.rotulo + ' →');
      a.href = f.dataset.link;
      c.append(el('h3', (i + 1) + '. ' + f.dataset.tema + (marcada(f).value === '5' ? ' (em parte)' : '')), el('p', f.dataset.acao), a);
      return c;
    }));
    form.hidden = true;
    $('diag-fim').hidden = false;
    $('diag-fim').focus({ preventScroll: true });
    $('diag-fim').scrollIntoView();
  });

  $('diag-imprimir').addEventListener('click', () => window.print());
  $('diag-refazer').addEventListener('click', () => {
    form.reset();
    perguntas.forEach((f) => f.classList.remove('ok', 'falta'));
    $('diag-barra').value = 0;
    $('diag-conta').textContent = '0 de ' + perguntas.length;
    $('diag-aviso').hidden = true;
    $('diag-fim').hidden = true;
    form.hidden = false;
    form.scrollIntoView();
  });
})();
