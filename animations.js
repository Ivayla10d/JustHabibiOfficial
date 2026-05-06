// =============================================
//   JUST HABIBI — BOUNCE ANIMATIONS
//   Добавете ПРЕДИ </body> след script.js
//   <script src="animations.js"></script>
// =============================================

document.addEventListener('DOMContentLoaded', () => {

    const animatedSelectors = [
        '.section-title',
        '.section-subtitle',
        '.hero-content h1',
        '.hero-content p',
        '.habibi-avatar-container',
        '.about-image',
        '.about-text h4',
        '.about-text h2',
        '.about-description',
        '.team-info',
        '.about-focus',
        '.social-card',
        '.service-card',
        '.editorial-segment',
        '.partner-link',
        '.contact-header',
        '.contact-form',
        '.footer p',
    ];

    // Скриваме всички елементи
    animatedSelectors.forEach(selector => {
        document.querySelectorAll(selector).forEach(el => {
            el.classList.add('jh-hidden');
        });
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('jh-visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
    });

    // Stagger ефект за картите
    animatedSelectors.forEach(selector => {
        document.querySelectorAll(selector).forEach((el, index) => {
            const isCard =
                el.classList.contains('social-card') ||
                el.classList.contains('service-card') ||
                el.classList.contains('partner-link');

            if (isCard) {
                el.style.transitionDelay = `${index * 0.08}s`;
            }

            observer.observe(el);
        });
    });

});