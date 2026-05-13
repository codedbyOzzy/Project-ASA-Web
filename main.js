document.addEventListener('DOMContentLoaded', () => {
    // Waitlist Form Handling
    const forms = document.querySelectorAll('.waitlist-form');
    
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = form.querySelector('input').value;
            const button = form.querySelector('button');
            const originalText = button.innerText;
            
            // Visual feedback
            button.innerText = 'Initializing...';
            button.style.opacity = '0.7';
            button.disabled = true;
            
            setTimeout(() => {
                button.innerText = 'Welcome to ASA';
                button.style.background = '#00dfd8';
                button.style.opacity = '1';
                form.querySelector('input').value = '';
                
                // Show a small notification or alert in a premium way
                console.log(`ASA Waitlist: ${email} added to synchronization queue.`);
            }, 1500);
        });
    });

    // Simple Scroll Reveal Animation
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.feature-card, .layer').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)';
        observer.observe(el);
    });
});
