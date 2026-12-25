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
    const originalCards = Array.from(track.children);
    const total = originalCards.length;

    if (total > 1) {
        const firstClone = originalCards[0].cloneNode(true);
        const lastClone = originalCards[total - 1].cloneNode(true);

        track.appendChild(firstClone);
        track.insertBefore(lastClone, originalCards[0]);

        let currentIndex = 1;
        let isAnimating = false;

        const getStepAndOffset = () => {
            const card = track.querySelector('.review-card');
            const cardWidth = card.getBoundingClientRect().width;
            const gap = parseFloat(getComputedStyle(card).marginRight) || 0;
            const step = cardWidth + gap;
            const centerOffset = (viewport.clientWidth - cardWidth) / 2;
            return { step, centerOffset };
        };

        const setPosition = (animate = true) => {
            const { step, centerOffset } = getStepAndOffset();
            const translateX = centerOffset - currentIndex * step;
            track.style.transition = animate ? 'transform 0.35s ease' : 'none';
            track.style.transform = `translateX(${translateX}px)`;
        };

        setPosition(false);

        nextBtn.addEventListener('click', () => {
            if (isAnimating) return;
            isAnimating = true;
            currentIndex += 1;
            setPosition(true);
        });

        prevBtn.addEventListener('click', () => {
            if (isAnimating) return;
            isAnimating = true;
            currentIndex -= 1;
            setPosition(true);
        });

        track.addEventListener('transitionend', (event) => {
            if (event.propertyName !== 'transform') return;
            if (currentIndex === total + 1) {
                currentIndex = 1;
                setPosition(false);
            } else if (currentIndex === 0) {
                currentIndex = total;
                setPosition(false);
            }
            isAnimating = false;
        });

        window.addEventListener('resize', () => {
            setPosition(false);
        });
    }
}