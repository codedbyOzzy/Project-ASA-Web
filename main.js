document.addEventListener('DOMContentLoaded', () => {
    // Advanced Scroll Reveal Animation
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealOnScroll = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Optional: Stop observing after reveal
                // revealOnScroll.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply reveal styles and observe elements
    const elementsToReveal = document.querySelectorAll('.section, .engine-card, .timeline-item, .bento-box, .layer');
    
    elementsToReveal.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(40px)';
        el.style.transition = 'all 1.2s cubic-bezier(0.2, 0.8, 0.2, 1)';
        revealOnScroll.observe(el);
    });

    // Helper class for reveal
    const style = document.createElement('style');
    style.innerHTML = `
        .is-visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);

    // Dynamic Header Background
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            nav.style.background = 'rgba(3, 3, 3, 0.8)';
            nav.style.height = '80px';
        } else {
            nav.style.background = 'transparent';
            nav.style.height = '120px';
        }
    });

    // Logo Click - Secret Dev Log (Fun detail)
    const logo = document.querySelector('.logo');
    logo.addEventListener('click', () => {
        console.log("%c PROJECT ASA // KERNEL_SYNC_ACTIVE ", "background: #0070f3; color: #fff; padding: 5px; font-weight: bold;");
        console.log("Status: Operational. Intent: Deterministic. Core: Stark.");
    });
});
