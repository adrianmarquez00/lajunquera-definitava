document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.category-card');

    // Animación de entrada en cascada
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';

        setTimeout(() => {
            card.style.transition = 'all 0.6s cubic-bezier(0.23, 1, 0.32, 1)';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100 * index);
    });

    // Feedback visual al hacer clic
    cards.forEach(card => {
        card.addEventListener('click', function (e) {
            // Aquí se cargará la sección correspondiente más adelante
            console.log('Navegando a:', this.querySelector('h2').innerText);
        });
    });
});
