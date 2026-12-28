document.addEventListener("DOMContentLoaded", function () {
    const modal = new bootstrap.Modal(document.getElementById("guideContentModal"));

    function openguideModal() {
        modal.show();
    }

    document.querySelectorAll(".pdf-view").forEach(el => {
        el.addEventListener("click", function (e) {
            if (e.target.tagName === 'BUTTON' || e.target.closest('button')) return;

            e.preventDefault();
            const card = e.currentTarget.closest("#display-button");
            openguideModal();
        });
    });

});