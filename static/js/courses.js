// Busca simples com filtragem ao digitar (case-insensitive e sem acento)

(function () {
    const $input = document.getElementById("course-search");
    const $noResults = document.getElementById("no-results");
    const $categoryBlocks = Array.from(document.querySelectorAll(".category-block"));
    const $courseItems = Array.from(document.querySelectorAll(".course-item"));
    const $sections = Array.from(document.querySelectorAll(".course-section"));
    console.log($input)
    if (!$input) return;

    // Normaliza acentos e caixa
    const norm = (s) =>
        (s || "")
            .toString()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase()
            .trim();

    // Debounce simples
    let t;
    const debounce = (fn, ms = 120) => (...args) => {
        clearTimeout(t);
        t = setTimeout(() => fn(...args), ms);
    };

    const filter = () => {
        const q = norm($input.value);
        let anyMatch = false;

        // 1) Filtra itens de lista por categoria
        $courseItems.forEach((li) => {
            // campos-alvo: título, categoria e o próprio texto do link
            const title = li.dataset.courseTitle || "";
            const cat = li.dataset.courseCategory || "";
            const inText = li.textContent || "";
            const hay = norm(`${title} ${cat} ${inText}`);

            const match = !q || hay.includes(q);
            li.classList.toggle("is-hidden", !match);
            if (match) anyMatch = true;
        });

        // 2) Esconde bloco de categoria vazio
        $categoryBlocks.forEach((block) => {
            const visibleItems = block.querySelectorAll(".course-item:not(.is-hidden)");
            const isEmpty = visibleItems.length === 0;
            block.classList.toggle("empty", isEmpty);
            block.classList.toggle("is-hidden", isEmpty);
        });

        // 3) Filtra seções de conteúdo (título, categoria e texto)
        $sections.forEach((sec) => {
            const title = sec.dataset.courseTitle || "";
            const cat = sec.dataset.courseCategory || "";
            const text = sec.textContent || "";
            const hay = norm(`${title} ${cat} ${text}`);
            const match = !q || hay.includes(q);
            sec.classList.toggle("is-hidden", !match);
            if (match) anyMatch = true;
        });

        // 4) Mensagem "nenhum resultado"
        $noResults.classList.toggle("show", !anyMatch && !!q);
    };

    // Executa a cada digitação (com debounce)
    $input.addEventListener("input", debounce(filter, 120));

    // Estado inicial (sem filtro, tudo visível)
    filter();
})();
