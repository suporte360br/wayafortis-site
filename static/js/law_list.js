async function lawStatusUpdate(id, newStatus) {
    try {
        const aproveButton = document.getElementById('aproveButton-' + id)
        const rejectButton = document.getElementById('rejectButton-' + id)
        if (newStatus == 'aprovado') {
            aproveButton.className = 'btn btn-success col-3 me-2 disabled'
            rejectButton.className = 'btn btn-danger col-3 disabled'
            aproveButton.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></spam>'

        } else if (newStatus == 'reprovado') {
            aproveButton.className = 'btn btn-success col-3 me-2 disabled'
            rejectButton.className = 'btn btn-danger col-3 disabled'
            rejectButton.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></spam>'

        }

        // Realizar a solicitação PUT para atualizar o campo 'status'
        const response = await axios.put(`https://strapi.wayafortis.com.br/api/ps-laws/${id}`, {
            data: {
                status: newStatus,
            }
        });
        window.alert(`Status atualizado para ${newStatus}!`)
        window.location.reload()

    } catch (error) {
        const aproveButton = document.getElementById('aproveButton-' + id)
        const rejectButton = document.getElementById('rejectButton-' + id)
        console.log(error)
        window.alert(`Ocorreu um erro e não foi possível atualizar o status!`)
        rejectButton.className = 'btn btn-danger col-3'
        aproveButton.className = 'btn btn-success col-3 me-2 ms-2'
        aproveButton.innerHTML = 'Aprovar'
        rejectButton.innerHTML = 'Rejeitar'
        window.location.reload()
    }
}

// Busca
const lawSearchForm = document.getElementById('lawSearchForm');
const entryCards = document.getElementsByClassName('card');

lawSearchForm.addEventListener('submit', (e) => {
    e.preventDefault()
    const searchInput = document.getElementById('lawSearch')
    const searchTerm = searchInput.value.toLowerCase()

    window.location.href = `/leis?search=${searchTerm}`

});

document.addEventListener("DOMContentLoaded", function () {
    const modal = new bootstrap.Modal(document.getElementById("lawContentModal"));
    const iframe = document.getElementById("lawIframe");
    const modalTitle = document.getElementById("lawContentModalLabel");

    function slugify(text) {
        return text.toLowerCase()
            .normalize("NFD").replace(/[\u0300-\u036f]/g, "") // remove acentos
            .replace(/[^\w\s-]/g, "") // remove não alfanuméricos
            .trim().replace(/\s+/g, "-");
    }

    function openLawModal(link, title) {
        if (link && title) {
            iframe.src = link;
            modalTitle.textContent = title;
            modal.show();
            history.pushState(null, "", `/leis/${slugify(title)}`);
        }
    }

    document.querySelectorAll(".law-card, .law-link").forEach(el => {
        el.addEventListener("click", function (e) {
            if (e.target.tagName === 'BUTTON' || e.target.closest('button')) return;

            e.preventDefault();
            const card = e.currentTarget.closest(".law-card");
            const link = card.dataset.link;
            const title = card.dataset.title;
            openLawModal(link, title);
        });
    });

    // Reabre a lei se URL for /leis/<slug>
    const pathParts = window.location.pathname.split("/").filter(Boolean);
    if (pathParts[0] === "leis" && pathParts[1]) {
        const targetSlug = pathParts[1];
        document.querySelectorAll(".law-card").forEach(card => {
            const title = card.dataset.title;
            if (slugify(title) === targetSlug) {
                const link = card.dataset.link;
                openLawModal(link, title);
            }
        });
    }

    // Limpa URL ao fechar o modal
    document.getElementById("lawContentModal").addEventListener("hidden.bs.modal", () => {
        history.replaceState(null, "", "/leis/");
        iframe.src = "";
    });
});