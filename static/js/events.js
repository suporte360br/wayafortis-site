document.addEventListener('DOMContentLoaded', function () {
    const searchInput = document.getElementById('event-search');
    const eventSections = Array.from(document.querySelectorAll('section')); // cada evento detalhado
    const monthsGrid = document.querySelector('#eventList .services-grid'); // cards do sumário mensal

    // Se elementos essenciais não existirem, não faz nada
    if (!searchInput || !monthsGrid || eventSections.length === 0) return;

    function showAll() {
        // Mostra o grid mensal e todas as seções
        monthsGrid.style.display = ''; // volta ao que o CSS definir (grid)
        eventSections.forEach(sec => (sec.style.display = ''));
    }

    function hideMonthsGrid() {
        monthsGrid.style.display = 'none';
    }

    function updateVisibility() {
        const query = searchInput.value.trim().toLowerCase();

        if (query === '') {
            showAll();
            return;
        }

        // Oculta o resumo mensal ao filtrar
        hideMonthsGrid();

        // Filtra as seções por texto
        eventSections.forEach(sec => {
            const text = sec.innerText.toLowerCase();
            sec.style.display = text.includes(query) ? '' : 'none';
        });
    }

    // Atualiza conforme digita
    searchInput.addEventListener('input', updateVisibility);

    // Reset ao clicar em qualquer link de âncora do sumário
    // (mantém a navegação padrão para o ID do evento)
    document.querySelectorAll('#eventList a[href^="#"]').forEach(link => {
        link.addEventListener('click', () => {
            searchInput.value = '';
            showAll();
        });
    });

    // Se a página já abrir com hash (#id), garanta tudo visível
    if (location.hash) {
        searchInput.value = '';
        showAll();
    }
});
