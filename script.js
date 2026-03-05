document.addEventListener('DOMContentLoaded', () => {
    // Basic Reveal for main container
    const mainContent = document.querySelector('.main-content');
    if(mainContent) {
        setTimeout(() => {
            mainContent.classList.remove('hidden');
        }, 100);
    }
    
    // Select all elements that need to be animated directly
    const animateElements = document.querySelectorAll(
        '.animate-text-up, .animate-fade-in, .animate-slide-up, .animate-card, .animate-pulse'
    );
    
    // Setup Intersection Observer for elements to animate on scroll
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -10% 0px',
        threshold: 0.1
    };
    
    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add the show class
                entry.target.classList.add('show');
                
                // For cards specifically, add a slight stagger if there are multiple visible
                if (entry.target.classList.contains('animate-card')) {
                    const delay = window.getComputedStyle(entry.target).transitionDelay;
                    // Already handled by CSS classes (delay-4, delay-5, etc.) but good for dynamic JS if needed
                }
                
                // Unobserve after animating once
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe each element
    animateElements.forEach(el => {
        revealOnScroll.observe(el);
    });
    
    // Add hexagon 3D hover effect
    const hexContainer = document.querySelector('.hexagon-container');
    const hexFrame = document.querySelector('.hexagon-frame');

    if (hexContainer && hexFrame) {
        hexContainer.addEventListener('mousemove', (e) => {
            const rect = hexContainer.getBoundingClientRect();
            const x = e.clientX - rect.left; 
            const y = e.clientY - rect.top;
            
            // Calculate rotation based on cursor position
            const xRotation = -((y - rect.height / 2) / rect.height) * 20; 
            const yRotation = ((x - rect.width / 2) / rect.width) * 20;
            
            hexFrame.style.transform = `perspective(1000px) rotateX(${xRotation}deg) rotateY(${yRotation}deg) scale(1.02)`;
            hexFrame.style.transition = 'transform 0.1s ease';
        });

        hexContainer.addEventListener('mouseleave', () => {
            hexFrame.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
            hexFrame.style.transition = 'transform 0.5s ease';
        });
    }

    // Add particle effect to button click
    const registerBtn = document.querySelector('.register-btn');
    if (registerBtn) {
        registerBtn.addEventListener('click', function(e) {
            // Let the link work, but add local particles temporarily
            createParticles(e.clientX, e.clientY);
        });
    }

    function createParticles(x, y) {
        for (let i = 0; i < 15; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'fixed';
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            particle.style.width = Math.random() * 10 + 5 + 'px';
            particle.style.height = particle.style.width;
            particle.style.background = `hsl(${Math.random() * 60 + 260}, 80%, 60%)`;
            particle.style.borderRadius = '50%';
            particle.style.pointerEvents = 'none';
            particle.style.zIndex = '9999';
            document.body.appendChild(particle);

            const destX = x + (Math.random() - 0.5) * 150;
            const destY = y + (Math.random() - 0.5) * 150;
            const animation = particle.animate([
                { transform: 'translate(0, 0)', opacity: 1 },
                { transform: `translate(${destX - x}px, ${destY - y}px)`, opacity: 0 }
            ], {
                duration: 500 + Math.random() * 500,
                easing: 'cubic-bezier(0, .9, .57, 1)',
            });

            animation.onfinish = () => particle.remove();
        }
    }
});
