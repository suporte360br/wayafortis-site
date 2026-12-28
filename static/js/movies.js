document.addEventListener('DOMContentLoaded', function () {
    const buttons = document.querySelectorAll('button[movieId]');
    buttons.forEach(button => {
        button.addEventListener('click', function () {
            const movieId = this.getAttribute('movieId');
            const action = this.id.startsWith('aproveButton') ? 'aprovado' : 'reprovado';
            movieStatusUpdate(movieId, action);
        });
    });
});

async function movieStatusUpdate(id, newStatus) {
    try {

        const aproveButton = document.getElementById('aproveButton' + id)
        const rejectButton = document.getElementById('rejectButton' + id)
        const statusSpam = document.getElementById('spam' + id)
        let spamText = ''
        if (newStatus == 'aprovado') {
            aproveButton.className = 'btn btn-success me-2 disabled'
            rejectButton.className = 'btn btn-danger disabled'
            aproveButton.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></spam>'
            spamText = 'aprovado'
        } else if (newStatus == 'reprovado') {
            aproveButton.className = 'btn btn-success me-2 disabled'
            rejectButton.className = 'btn btn-danger disabled'
            rejectButton.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></spam>'
            spamText = 'reprovado'
        }

        // Realizar a solicitação PUT para atualizar o campo 'status'
        const response = await axios.put(`https://strapi.wayafortis.com.br/api/ps-movies/${id}`, {
            data: {
                status: newStatus,
            }
        });
        statusSpam.innerText = `(${spamText})`
        statusSpam.className = `movie-status-${spamText}`
        if (newStatus == 'aprovado') {
            aproveButton.className = 'btn btn-success me-2'
            rejectButton.className = 'btn btn-danger'
            aproveButton.innerHTML = 'Aprovar'

        } else if (newStatus == 'reprovado') {
            aproveButton.className = 'btn btn-success me-2'
            rejectButton.className = 'btn btn-danger'
            rejectButton.innerHTML = 'Reprovar'

        }
        window.alert(`Status atualizado para ${newStatus}!`)

    } catch (error) {
        console.log(error)
        window.alert(`Ocorreu um erro e não foi possível atualizar o status!`)
        rejectButton.className = 'btn btn-danger'
        aproveButton.className = 'btn btn-success'
        aproveButton.innerHTML = 'Aprovar'
        rejectButton.innerHTML = 'Rejeitar'
    }
}