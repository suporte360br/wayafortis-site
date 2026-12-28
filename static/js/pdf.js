(function () {
      var iframe = document.getElementById('pdf-container');
      var skeleton = document.getElementById('pdf-skeleton');
      var errorBox = document.getElementById('pdf-error');
      var dataSrc = iframe ? iframe.getAttribute('data-src') : null;

      if (!iframe || !dataSrc) return;

      function once(el, ev, fn) {
        var f = function(e){ el.removeEventListener(ev, f); fn(e); };
        el.addEventListener(ev, f);
      }

      function removeSkeleton() {
        if (skeleton && skeleton.parentNode) skeleton.parentNode.removeChild(skeleton);
      }

      function showError() {
        removeSkeleton();
        if (errorBox) errorBox.classList.add('show');
      }

      function mountSrc() {
        if (!iframe.src || iframe.src === 'about:blank') iframe.src = dataSrc;
      }

      // Remover skeleton quando o iframe carrega
      once(iframe, 'load', removeSkeleton);
      iframe.addEventListener('error', showError);

      // Timeout de segurança (ex.: CSP bloqueando worker/blob)
      var guard = setTimeout(function () {
        if (iframe.src === 'about:blank') showError();
      }, 8000);

      // Lazy real com IntersectionObserver
      if ('IntersectionObserver' in window) {
        var obs = new IntersectionObserver(function (entries, o) {
          entries.forEach(function (e) {
            if (e.isIntersecting) {
              mountSrc();
              o.unobserve(iframe);
              clearTimeout(guard);
            }
          });
        }, { rootMargin: '200px 0px' });
        obs.observe(iframe);
      } else {
        // Fallback: monta imediatamente
        mountSrc();
        clearTimeout(guard);
      }

      // Acessibilidade: se ganhar foco antes de entrar na viewport, monte
      once(iframe, 'focus', function () { mountSrc(); clearTimeout(guard); });
    })();