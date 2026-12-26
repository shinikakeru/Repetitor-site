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

const viewport = document.querySelector('.reviews-viewport');
const track = document.querySelector('.main-reviews-list');
const prevBtn = document.querySelector('.carousel-btn.prev');
const nextBtn = document.querySelector('.carousel-btn.next');

if (viewport && track && prevBtn && nextBtn) {
    const baseCards = Array.from(track.children);
    const baseCount = baseCards.length;
    const DURATION = 350;

    if (baseCount > 1) {
        const copies = 3;
        for (let i = 1; i < copies; i += 1) {
            baseCards.forEach((card) => {
                track.appendChild(card.cloneNode(true));
            });
        }

        const totalCards = track.children.length;
        // Начинаем с первого отзыва центральной копии
        let currentIndex = baseCount;
        let isAnimating = false;

        const getMetrics = () => {
            const firstCard = track.querySelector('.review-card');
            if (!firstCard) return { step: 0, centerOffset: 0 };
            const cardWidth = firstCard.getBoundingClientRect().width;
            const gap = parseFloat(getComputedStyle(track).gap) || 0;
            const step = cardWidth + gap;
            const centerOffset = (viewport.clientWidth - cardWidth) / 2;
            return { step, centerOffset };
        };

        const applyPosition = (animate = false) => {
            const { step, centerOffset } = getMetrics();
            const x = centerOffset - currentIndex * step;
            track.style.transition = animate ? `transform ${DURATION}ms ease` : 'none';
            track.style.transform = `translateX(${x}px)`;
        };

        const normalizeIndexIfNeeded = () => {
            if (currentIndex >= totalCards - baseCount) {
                currentIndex -= baseCount;
                applyPosition(false);
            } else if (currentIndex < baseCount) {
                currentIndex += baseCount;
                applyPosition(false);
            }
        };

        applyPosition(false);

        const goTo = (delta) => {
            if (isAnimating) return;
            isAnimating = true;
            currentIndex += delta;
            applyPosition(true);
        };

        // Вправо (>) -> следующий отзыв по порядку
        nextBtn.addEventListener('click', () => goTo(1));

        // Влево (<) -> предыдущий отзыв по порядку
        prevBtn.addEventListener('click', () => goTo(-1));

        track.addEventListener('transitionend', (event) => {
            if (event.propertyName !== 'transform' || !isAnimating) return;
            normalizeIndexIfNeeded();
            isAnimating = false;
        });

        window.addEventListener('resize', () => {
            requestAnimationFrame(() => {
                applyPosition(false);
            });
        });
    }
}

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