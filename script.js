// ===== Scroll Reveal Animation =====

const revealElements = document.querySelectorAll(
    'section, .about-card, .skill-card, .project-card, .contact-card'
);

revealElements.forEach(element => {
    element.classList.add('reveal');
});

// Add animation styles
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

// Observe elements while scrolling
const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add('visible');

            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    observer.observe(element);
});


// ===== Active Navigation =====

const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('nav ul li a');

window.addEventListener('scroll', () => {

    let current = '';

    sections.forEach(section => {

        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }

    });

    navLinks.forEach(link => {

        link.classList.remove('active');

        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }

    });

});


// ===== Console Message =====

console.log("Welcome to Emaan Fatima's Portfolio!");
console.log("Cloud & DevOps Journey 🚀");
