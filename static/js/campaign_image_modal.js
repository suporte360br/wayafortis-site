document.addEventListener('DOMContentLoaded', function () {
    const modalImage = document.getElementById('modalImage');
    const modalCaption = document.getElementById('modalCaption');
    const imageLinks = document.querySelectorAll('.cs-carousel-slide');
    const prevButton = document.getElementById('prevImage');
    const nextButton = document.getElementById('nextImage');

    let currentIndex = 0;

    const updateModal = (index) => {
        const selected = imageLinks[index];
        if (selected) {
            const fullImageUrl = selected.getAttribute('data-full');
            const altText = selected.getAttribute('data-alt') || '';
            modalImage.setAttribute('src', fullImageUrl);
            modalImage.setAttribute('alt', altText);
            modalCaption.textContent = altText;
            currentIndex = index;
        }
    };

    imageLinks.forEach((link, index) => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            updateModal(index);
        });
    });

    prevButton.addEventListener('click', () => {
        const newIndex = (currentIndex - 1 + imageLinks.length) % imageLinks.length;
        updateModal(newIndex);
    });

    nextButton.addEventListener('click', () => {
        const newIndex = (currentIndex + 1) % imageLinks.length;
        updateModal(newIndex);
    });
});