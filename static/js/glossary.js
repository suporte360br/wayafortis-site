// === Busca ===
const verbeteSearchForm = document.getElementById('verbeteSearchForm');
const entryCards = document.getElementsByClassName('card');

verbeteSearchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const searchInput = document.getElementById('verbeteSearch');
    const searchTerm = searchInput.value.toLowerCase();
    window.location.href = `/glossario/?search=${searchTerm}`;
});

// === Modal ===
const cards = document.querySelectorAll('.card');
const modal = new bootstrap.Modal(document.getElementById("DetailedItemModal"));
const modalDialog = document.getElementById('modal-dialog');
const modalTitle = document.getElementById('modal-title');
const modalBody = document.getElementById('modal-body');
const modalLinks = document.getElementById('modal-links');
const modalTags = document.getElementById('modal-tags');
let activeItemId = '';

function slugify(text) {
    return text.toLowerCase()
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "") // remove acentos
        .replace(/[^\w\s-]/g, "") // remove caracteres não alfanuméricos
        .trim().replace(/\s+/g, "-");
}

function openVerbeteModal(cardData) {
    // Fecha modal ativo antes de abrir outro
    const activeModalEl = document.getElementById('activeVerbeteModal');
    if (activeModalEl && activeModalEl.classList.contains('show')) {
        const activeModal = bootstrap.Modal.getInstance(activeModalEl) || new bootstrap.Modal(activeModalEl);
        activeModal.hide();
    }

    try {
        // Corrige JSON para parse
        const fixedData = cardData
            .replace(/([{,]\s*)'([^']+)'(?=\s*:)/g, '$1"$2"')
            .replace(/:\s*'([^']*)'/g, (match, p1) => `: "${p1.replace(/"/g, '\\"')}"`);
        const parsedData = JSON.parse(fixedData);
        const { attributes, id } = parsedData;

        if (!attributes || !id) {
            throw new Error("Dados incompletos no JSON.");
        }

        // Preenche modal
        modalTitle.textContent = attributes.name || 'Sem título';
        modalBody.innerHTML = marked.parse(attributes.description_mkd || '');
        modalLinks.innerHTML = '';
        modalTags.innerHTML = '';

        // Links
        const links = Array.isArray(attributes.links)
            ? attributes.links
            : (attributes.links || '').split('|');

        links.forEach(link => {
            if (link) {
                const a = document.createElement('a');
                a.href = link.trim();
                a.target = '_blank';
                a.rel = 'noopener noreferrer';
                a.textContent = link.trim();

                const li = document.createElement('li');
                li.className = 'text-justify mb-1';
                li.appendChild(a);
                modalLinks.appendChild(li);
            }
        });

        // Tags
        const tagList = attributes.tags?.data || [];
        tagList.forEach(tag => {
            const badge = document.createElement('a');
            badge.className = 'badge bg-secondary text-decoration-none link-light me-2 mb-2';
            badge.textContent = tag.attributes.name;
            badge.href= `/glossario?tag=${encodeURIComponent(tag.attributes.name)}`;
            modalTags.appendChild(badge);
        });

        activeItemId = id;

        // Remove listeners anteriores (evita múltiplos disparos)
        const approve = document.getElementById('aproveButton');
        const reject = document.getElementById('rejectButton');
        if (approve) {
            const newApprove = approve.cloneNode(true);
            approve.replaceWith(newApprove);
            newApprove.addEventListener('click', () => verbeteStatusUpdate(activeItemId, 'aprovado'));
        }
        if (reject) {
            const newReject = reject.cloneNode(true);
            reject.replaceWith(newReject);
            newReject.addEventListener('click', () => verbeteStatusUpdate(activeItemId, 'reprovado'));
        }

        // Atualiza a URL mantendo os parâmetros
        const query = window.location.search;
        history.pushState(null, '', `/glossario/${attributes.slug}${query}`);

        // Abre modal
        modal.show();

    } catch (err) {
        console.error("Erro ao processar o item:", err);
        alert("Erro ao carregar dados do verbete.");
    }
}

// Abertura via clique
cards.forEach(card => {
    card.addEventListener('click', (e) => {
        if (e.target.tagName === 'BUTTON' || e.target.closest('button')) return;
        e.preventDefault();
        openVerbeteModal(card.dataset.info);
    });
});



// Fecha modal e reseta URL
document.getElementById("DetailedItemModal").addEventListener("hidden.bs.modal", () => {
    history.replaceState(null, "", "/glossario");
    modalBody.innerHTML = '';
    modalLinks.innerHTML = '';
    modalTags.innerHTML = '';
});

// Atualização de status
async function verbeteStatusUpdate(id, newStatus) {
    try {
        const buttons = [
            {
                approve: document.getElementById('aproveButton'),
                reject: document.getElementById('rejectButton')
            },
            {
                approve: document.getElementById('aproveButton2'),
                reject: document.getElementById('rejectButton2')
            }
        ];

        buttons.forEach(({ approve, reject }) => {
            if (!approve || !reject) return;

            approve.classList.add('disabled');
            reject.classList.add('disabled');

            if (newStatus === 'aprovado') {
                approve.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>';
            } else if (newStatus === 'reprovado') {
                reject.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>';
            }
        });

        await fetch(`https://strapi.wayafortis.com.br/api/verbetes/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ data: { status: newStatus } }),
        });

        // 🔁 Redireciona para a URL atual (rota + query params)
        const currentPath = window.location.pathname;
        const currentQuery = window.location.search;
        window.location.href = `${currentPath}${currentQuery}`;

    } catch (error) {
        alert('Erro ao atualizar status.');
        console.error(error);
        window.location.href = `${window.location.pathname}${window.location.search}`;
    }
}

// Renderiza o modal ativo de acordo com a rota
document.addEventListener('DOMContentLoaded', function () {

    const decodedPath = decodeURIComponent(window.location.pathname)
    const pathSegments = decodedPath.split('/').filter(Boolean);
    const lastSegmentFormated = pathSegments[pathSegments.length - 1].trim()

    if (lastSegmentFormated && lastSegmentFormated != 'glossario') {

        // Botões de update de status quando item na rota
        const aproveButton2 = document.getElementById('aproveButton2')
        const reproveButton2 = document.getElementById('rejectButton2')
        const closeActiveVerbete = document.getElementById('closeActiveVerbete')

        if (aproveButton2) {
            aproveButton2.addEventListener('click', () => verbeteStatusUpdate(aproveButton2.dataset.activeid, 'aprovado'))
        }
        if (reproveButton2) {
            reproveButton2.addEventListener('click', () => verbeteStatusUpdate(reproveButton2.dataset.activeid, 'reprovado'))
        }
        if (closeActiveVerbete) {
            closeActiveVerbete.addEventListener('click', () => {
                const activeVerbeteModal = document.getElementById('activeVerbeteModal')
                activeVerbeteModal.style.display = 'none'
                history.replaceState(null, "", "/glossario");
            })
        }

    }
})

