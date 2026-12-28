document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.cs-carousel-wrapper').forEach(wrapper => {
        const track = wrapper.querySelector('.cs-carousel-track');
        const prevButton = wrapper.querySelector('.cs-prev');
        const nextButton = wrapper.querySelector('.cs-next');

        const scrollAmount = wrapper.clientWidth * 0.8;

        function updateControlsVisibility() {
            const trackScrollWidth = track.scrollWidth;
            const wrapperClientWidth = wrapper.clientWidth;

            const showControls = trackScrollWidth > wrapperClientWidth;

            prevButton.style.display = showControls ? 'block' : 'none';
            nextButton.style.display = showControls ? 'block' : 'none';
        }

        prevButton.addEventListener('click', () => {
            track.scrollBy({
                left: scrollAmount,
                behavior: 'smooth'
            });
        });

        nextButton.addEventListener('click', () => {
            track.scrollBy({
                left: -scrollAmount,
                behavior: 'smooth'
            });
        });

        // Inicializa e responde ao redimensionamento
        updateControlsVisibility();
        window.addEventListener('resize', updateControlsVisibility);
    });
});
