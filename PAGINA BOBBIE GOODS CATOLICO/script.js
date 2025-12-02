document.addEventListener('DOMContentLoaded', () => {

    // Scroll Animations
    const scrollElements = document.querySelectorAll('[data-scroll]');

    const elementInView = (el, dividend = 1) => {
        const elementTop = el.getBoundingClientRect().top;
        return (
            elementTop <=
            (window.innerHeight || document.documentElement.clientHeight) / dividend
        );
    };

    const displayScrollElement = (element) => {
        element.classList.add('visible');
    };

    const handleScrollAnimation = () => {
        scrollElements.forEach((el) => {
            if (elementInView(el, 1.1)) {
                // Add delay if specified
                const delay = el.getAttribute('data-delay');
                if (delay) {
                    setTimeout(() => {
                        displayScrollElement(el);
                    }, delay);
                } else {
                    displayScrollElement(el);
                }
            }
        });
    };

    window.addEventListener('scroll', () => {
        handleScrollAnimation();
    });

    // Trigger once on load
    handleScrollAnimation();

    // FAQ Accordion
    const accordions = document.querySelectorAll('.accordion-header');

    accordions.forEach(acc => {
        acc.addEventListener('click', () => {
            const item = acc.parentElement;
            const content = acc.nextElementSibling;

            // Close other open items (optional, but good for UX)
            document.querySelectorAll('.accordion-item').forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.accordion-content').style.maxHeight = null;
                }
            });

            item.classList.toggle('active');

            if (item.classList.contains('active')) {
                content.style.maxHeight = content.scrollHeight + "px";
            } else {
                content.style.maxHeight = null;
            }
        });
    });

    // 3D Tilt Effect for Hero Image
    const heroCard = document.querySelector('.glass-card-hero');
    const heroSection = document.querySelector('.hero-section');

    if (heroCard && heroSection) {
        heroSection.addEventListener('mousemove', (e) => {
            const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
            heroCard.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
        });

        heroSection.addEventListener('mouseenter', () => {
            heroCard.style.transition = 'none';
        });

        heroSection.addEventListener('mouseleave', () => {
            heroCard.style.transition = 'transform 0.5s ease';
            heroCard.style.transform = `rotateY(0deg) rotateX(0deg)`;
        });
    }

    // Dynamic Date for Top Bar
    const dateElement = document.getElementById('dynamic-date');
    if (dateElement) {
        const today = new Date();
        const day = String(today.getDate()).padStart(2, '0');
        const month = String(today.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
        const year = today.getFullYear();
        dateElement.textContent = `${day}/${month}/${year}`;
    }

    // Neon Border Scroll Trigger
    const cards = document.querySelectorAll('.card');
    const borderObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-border');
                // Optional: Stop observing once animated
                // borderObserver.unobserve(entry.target); 
            }
        });
    }, { threshold: 0.5 }); // Trigger when 50% visible

    cards.forEach(card => {
        borderObserver.observe(card);
    });
});
