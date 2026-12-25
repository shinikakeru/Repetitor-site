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