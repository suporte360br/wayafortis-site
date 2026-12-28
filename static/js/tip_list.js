async function tipStatusUpdate(id, newStatus) {
    try {
        const aproveButton = document.getElementById('aproveButton' + id)
        const rejectButton = document.getElementById('rejectButton' + id)
        if (newStatus == 'aprovado') {
            aproveButton.className = 'btn btn-success col-1 me-2 disabled'
            rejectButton.className = 'btn btn-danger col-1 disabled'
            aproveButton.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></spam>'

        } else if (newStatus == 'reprovado') {
            aproveButton.className = 'btn btn-success col-1 me-2 disabled'
            rejectButton.className = 'btn btn-danger col-1 disabled'
            rejectButton.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></spam>'

        }

        // Realizar a solicitação PUT para atualizar o campo 'status'
        const response = await axios.put(`https://strapi.wayafortis.com.br/api/ps-tips/${id}`, {
            data: {
                status: newStatus,
            }
        });
        window.alert(`Status atualizado para ${newStatus}!`)
        window.location.reload()

    } catch (error) {
        console.log(error)
        window.alert(`Ocorreu um erro e não foi possível atualizar o status!`)
        rejectButton.className = 'btn btn-danger col-1'
        aproveButton.className = 'btn btn-success col-1 me-2 ms-2'
        aproveButton.innerHTML = 'Aprovar'
        rejectButton.innerHTML = 'Rejeitar'
        window.location.reload()
    }
}