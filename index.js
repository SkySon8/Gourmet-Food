// Burger menu
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');
burger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});
// Закрытие меню при клике на ссылку
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Плавная прокрутка для всех якорей
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            const offset = 80;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - offset;
            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        } else if (this.getAttribute('href') === '#') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });
});

// Анимация появления при скролле (fade-up)
const fadeElements = document.querySelectorAll('.fade-up');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.15, rootMargin: "0px 0px -20px 0px" });
fadeElements.forEach(el => observer.observe(el));

// Добавим небольшую задержку для карточек меню, чтобы анимация была приятной
const menuCards = document.querySelectorAll('.menu-card');
menuCards.forEach((card, idx) => {
    card.style.transitionDelay = `${idx * 0.05}s`;
});
// Для отзывов также легкий эффект при скролле
const reviewCards = document.querySelectorAll('.review-card');
reviewCards.forEach((card, idx) => {
    card.classList.add('fade-up');
    observer.observe(card);
});
// Убедимся, что header не перекрывает контент при прокрутке
window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
        document.querySelector('header').style.boxShadow = "0 8px 25px rgba(0,0,0,0.05)";
    } else {
        document.querySelector('header').style.boxShadow = "0 4px 20px rgba(0,0,0,0.03)";
    }
});
