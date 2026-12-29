// Aviso informativo: o site não usa cookies. Guarda no navegador apenas que o aviso foi fechado.
(() => {
  const CHAVE = 'wf-aviso';
  try { if (localStorage.getItem(CHAVE)) return; } catch {}
  const estilo = document.createElement('style');
  estilo.textContent = '#wf-aviso{position:fixed;left:16px;right:16px;bottom:16px;z-index:1080;max-width:640px;margin:0 auto;display:flex;flex-wrap:wrap;align-items:center;gap:12px 18px;background:#0B1920;color:#e3eaee;border:1px solid #1f3742;border-radius:14px;padding:14px 18px;font-size:.92rem;box-shadow:0 14px 34px rgba(11,25,32,.3)}#wf-aviso span{flex:1 1 260px}#wf-aviso a{color:#35d0ad;text-decoration:underline}#wf-aviso button{border:0;border-radius:999px;background:#00735c;color:#fff;font-weight:700;padding:9px 22px}#wf-aviso button:hover{background:#005c4a}';
  const aviso = document.createElement('div');
  aviso.id = 'wf-aviso';
  aviso.setAttribute('role', 'region');
  aviso.setAttribute('aria-label', 'Aviso de privacidade');
  aviso.innerHTML = '<span>Este site não usa cookies de publicidade nem de rastreamento. <a href="/politica-de-privacidade/#cookies">Saiba mais</a></span><button type="button">Entendi</button>';
  aviso.querySelector('button').addEventListener('click', () => {
    try { localStorage.setItem(CHAVE, '1'); } catch {}
    aviso.remove();
  });
  document.head.appendChild(estilo);
  document.body.appendChild(aviso);
})();
