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

// ==================== MOBILE NAV & SMOOTH SCROLL ====================
const toggle = document.querySelector('.menu-toggle');
const navList = document.querySelector('.nav-list');
const navLinks = document.querySelectorAll('.nav-link');

if (toggle && navList) {
    toggle.addEventListener('click', () => {
        navList.classList.toggle('open');
    });
}

// Close mobile menu on link click
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if(navList.classList.contains('open')) {
            navList.classList.remove('open');
        }
    });
});

// ==================== SCROLL HEADER & SCROLL SPY ====================
const sections = document.querySelectorAll("section[id]");

window.addEventListener('scroll', () => {
    // Header background toggle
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

    // Scroll spy for active menu item
    let current = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        // Adjust the offset threshold to highlight earlier
        if (pageYOffset >= sectionTop - 100) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }
    });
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