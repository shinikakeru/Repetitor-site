document.querySelectorAll('.header-buttons a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
        const targetId = link.getAttribute('href');
        const targetEl = document.querySelector(targetId);

        if (targetEl) {
            event.preventDefault();
            targetEl.scrollIntoView({
                behavior: 'smooth',
                block: 'center',
            });
        }
    });
});

const header = document.querySelector('.header');
const burgerBtn = document.querySelector('.burger-btn');

if (header && burgerBtn) {
    burgerBtn.addEventListener('click', () => {
        const isOpen = header.classList.toggle('is-open');
        burgerBtn.setAttribute('aria-expanded', String(isOpen));
    });

    header.querySelectorAll('.header-buttons a').forEach((link) => {
        link.addEventListener('click', () => {
            header.classList.remove('is-open');
            burgerBtn.setAttribute('aria-expanded', 'false');
        });
    });
}