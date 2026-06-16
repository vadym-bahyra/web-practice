console.log('Pizza Delicious JS loaded');

// ==================== SLIDER ====================
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
let currentSlide = 0;
let sliderInterval;

function showSlide(index) {
    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    if (slides[index]) slides[index].classList.add('active');
    if (dots[index]) dots[index].classList.add('active');
    currentSlide = index;
}

function nextSlide() {
    const next = (currentSlide + 1) % slides.length;
    showSlide(next);
}

function startSlider() {
    if (slides.length > 0) {
        sliderInterval = setInterval(nextSlide, 4000);
    }
}

dots.forEach(dot => {
    dot.addEventListener('click', () => {
        clearInterval(sliderInterval);
        showSlide(parseInt(dot.dataset.index));
        startSlider();
    });
});

startSlider();

// ==================== TABS ====================
const tabBtns = document.querySelectorAll('.tab-btn');
tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const tabId = btn.dataset.tab;
        const parent = btn.closest('.featured-content');
        parent.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        parent.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        btn.classList.add('active');
        const target = document.getElementById('tab-' + tabId);
        if (target) target.classList.add('active');
    });
});

// ==================== MOBILE NAV ====================
const toggle = document.querySelector('.menu-toggle');
const navList = document.querySelector('.nav-list');
if (toggle && navList) {
    toggle.addEventListener('click', () => {
        navList.classList.toggle('open');
    });
}

// ==================== SCROLL HEADER ====================
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (header) {
        if (window.scrollY > 50) {
            header.style.position = 'fixed';
            header.style.top = '0';
            header.style.backgroundColor = 'rgba(16,19,21,0.98)';
        } else {
            header.style.position = 'absolute';
            header.style.backgroundColor = 'rgba(16,19,21,0.85)';
        }
    }
});

// ==================== SMOOTH STAT COUNTER ====================
function animateCounter(el, target) {
    let current = 0;
    const increment = target / 60;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        el.textContent = Math.floor(current).toLocaleString();
    }, 25);
}

const statsSection = document.querySelector('.stats');
if (statsSection) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                document.querySelectorAll('.stat-number').forEach(el => {
                    const value = parseInt(el.textContent.replace(/,/g, ''));
                    if (!isNaN(value)) animateCounter(el, value);
                });
                observer.disconnect();
            }
        });
    }, { threshold: 0.3 });
    observer.observe(statsSection);
}
