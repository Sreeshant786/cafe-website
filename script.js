document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const nav = document.querySelector('nav');
    const slides = document.querySelectorAll('.testimonial-card');

    // Testimonial Slider
    let currentSlide = 0;
    const showSlide = (n) => {
        slides.forEach((slide, i) => {
            slide.classList.remove('active');
            if (i === n) slide.classList.add('active');
        });
    };
    
    setInterval(() => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }, 5000);

    // Mobile Nav
    hamburger.addEventListener('click', () => {
        nav.classList.toggle('active');
        hamburger.classList.toggle('open');
    });

    // Smooth Scroll for links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                nav.classList.remove('active');
                hamburger.classList.remove('open');
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
