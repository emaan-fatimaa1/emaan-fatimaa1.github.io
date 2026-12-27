
// ===== SCROLL REVEAL ANIMATION =====

// Check whether the user prefers reduced motion
const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
).matches;


// Select elements for scroll animation
const revealElements = document.querySelectorAll(
    'section, .about-card, .skill-card, .project-card, .contact-card'
);


// Apply animation only if reduced motion is not enabled
if (!prefersReducedMotion) {

    revealElements.forEach(element => {
        element.classList.add('reveal');
    });


    // Add animation styles dynamically
    const style = document.createElement('style');

    style.textContent = `
        .reveal {
            opacity: 0;
            transform: translateY(40px);
            transition: opacity 0.8s ease, transform 0.8s ease;
        }

        .reveal.visible {
            opacity: 1;
            transform: translateY(0);
        }
    `;

    document.head.appendChild(style);


    // Check browser support for IntersectionObserver
    if ('IntersectionObserver' in window) {

        const observer = new IntersectionObserver((entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add('visible');

                    // Stop observing after animation
                    observer.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.15
        });


        // Observe selected elements
        revealElements.forEach(element => {
            observer.observe(element);
        });

    } else {

        // Show elements normally if observer is unsupported
        revealElements.forEach(element => {
            element.classList.add('visible');
        });

    }

} else {

    // Keep all elements visible when reduced motion is enabled
    revealElements.forEach(element => {
        element.classList.add('visible');
    });

}



// ===== ACTIVE NAVIGATION =====

// Select all sections and navigation links
const sections = document.querySelectorAll('section');

const navLinks = document.querySelectorAll('nav ul li a');


// Update active navigation while scrolling
function updateActiveNavigation() {

    let current = '';

    sections.forEach(section => {

        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 200) {

            current = section.getAttribute('id');

        }

    });


    // Update navigation link classes
    navLinks.forEach(link => {

        link.classList.remove('active');

        if (link.getAttribute('href') === '#' + current) {

            link.classList.add('active');

        }

    });

}


// Listen for scroll events
window.addEventListener('scroll', updateActiveNavigation);


// Run once when page loads
updateActiveNavigation();



// ===== CONSOLE MESSAGE =====

console.log("Welcome to Emaan Fatima's Portfolio!");

console.log("Cloud & DevOps Journey 🚀");

