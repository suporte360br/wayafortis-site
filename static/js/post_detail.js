document.addEventListener('DOMContentLoaded', function () {
    const buttons = document.querySelectorAll('button[postId]');
    buttons.forEach(button => {
        button.addEventListener('click', function () {
            const postId = this.getAttribute('postId');
            const action = this.id.startsWith('aproveButton') ? 'aprovado' : 'reprovado';
            postStatusUpdate(postId, action);
        });
    });
});

async function postStatusUpdate(id, newStatus) {
    try {

        const aproveButton = document.getElementById('aproveButton' + id)
        const rejectButton = document.getElementById('rejectButton' + id)
        if (newStatus == 'aprovado') {
            aproveButton.className = 'btn btn-success me-2 disabled'
            rejectButton.className = 'btn btn-danger disabled'
            aproveButton.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></spam>'

        } else if (newStatus == 'reprovado') {
            aproveButton.className = 'btn btn-success me-2 disabled'
            rejectButton.className = 'btn btn-danger disabled'
            rejectButton.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></spam>'

        }

        // Realizar a solicitação PUT para atualizar o campo 'status'
        const response = await axios.put(`https://strapi.wayafortis.com.br/api/blog-posts/${id}`, {
            data: {
                status: newStatus,
            }
        });
        window.alert(`Status atualizado para ${newStatus}!`)
        window.location.reload()

    } catch (error) {
        console.log(error)
        window.alert(`Ocorreu um erro e não foi possível atualizar o status!`)
        rejectButton.className = 'btn btn-danger'
        aproveButton.className = 'btn btn-success me-2'
        aproveButton.innerHTML = 'Aprovar'
        rejectButton.innerHTML = 'Rejeitar'
    }
}

