// ===== Loading Screen =====
window.addEventListener('load', function() {
    const loadingScreen = document.getElementById('loadingScreen');
    setTimeout(function() {
        loadingScreen.classList.add('hide');
    }, 800);
});

// ===== Back to Top Button =====
const backToTopButton = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTopButton.classList.add('show');
    } else {
        backToTopButton.classList.remove('show');
    }
});

backToTopButton.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===== Sticky Header =====
window.addEventListener('scroll', function() {
    const header = document.getElementById('header');
    if (header) {
        header.classList.toggle('sticky', window.scrollY > 100);
    }
});

// ===== Counter Animation - Slow & Smooth =====
let slowCounterStarted = false;

function startSlowCounters() {
    if (slowCounterStarted) return;
    slowCounterStarted = true;
    
    const counters = document.querySelectorAll('.counter');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        let current = 0;
        const increment = target / 120;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.innerText = Math.ceil(current);
                setTimeout(updateCounter, 30);
            } else {
                counter.innerText = target;
            }
        };
        
        updateCounter();
    });
}

function resetSlowCounters() {
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        counter.innerText = '0';
    });
    slowCounterStarted = false;
}

const slowStatsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            startSlowCounters();
            const statBoxes = document.querySelectorAll('.stat-box');
            statBoxes.forEach((box, index) => {
                setTimeout(() => {
                    box.classList.add('visible');
                }, index * 150);
            });
        } else {
            resetSlowCounters();
            const statBoxes = document.querySelectorAll('.stat-box');
            statBoxes.forEach(box => {
                box.classList.remove('visible');
            });
        }
    });
}, { threshold: 0.3 });

const slowStatsSection = document.querySelector('.seqStats');
if (slowStatsSection) {
    slowStatsObserver.observe(slowStatsSection);
}

// ===== Cards Animation on Scroll =====
const animatedCards = document.querySelectorAll('.card-col, .service-card, .pricing-card, .news-card, .testimonial-card, .team-member, .portfolio-item');

const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('card-visible');
            cardObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

animatedCards.forEach(card => {
    cardObserver.observe(card);
});

// ===== Service Tabs =====
const steps = document.querySelectorAll('.process .step');
const serviceCards = document.querySelectorAll('.service-card');

function activateService(index) {
    steps.forEach(step => step.classList.remove('active'));
    serviceCards.forEach(card => card.classList.remove('active'));
    
    const targetStep = document.querySelector(`.process .step[data-index="${index}"]`);
    const targetCard = document.querySelector(`.service-card[data-index="${index}"]`);
    
    if (targetStep) targetStep.classList.add('active');
    if (targetCard) targetCard.classList.add('active');
}

steps.forEach(step => {
    step.addEventListener('click', () => {
        const index = step.getAttribute('data-index');
        activateService(index);
    });
    
    step.addEventListener('mouseenter', () => {
        const index = step.getAttribute('data-index');
        activateService(index);
    });
});

serviceCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        const index = card.getAttribute('data-index');
        activateService(index);
    });
    
    card.addEventListener('click', () => {
        const index = card.getAttribute('data-index');
        activateService(index);
    });
});

// ===== Mobile Menu Functions =====
function showMenu() {
    const navLinks = document.getElementById('navLinks');
    const overlay = document.getElementById('overlay');
    
    if (navLinks) navLinks.classList.add('show');
    if (overlay) overlay.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function hideMenu() {
    const navLinks = document.getElementById('navLinks');
    const overlay = document.getElementById('overlay');
    
    if (navLinks) navLinks.classList.remove('show');
    if (overlay) overlay.classList.remove('show');
    document.body.style.overflow = '';
}

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') hideMenu();
});

const mobileNavLinks = document.querySelectorAll('.nav-links li a');
mobileNavLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId && targetId !== '#') {
            e.preventDefault();
            hideMenu();
            setTimeout(() => {
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }, 150);
        } else {
            hideMenu();
        }
    });
});

const navLinksContainer = document.getElementById('navLinks');
if (navLinksContainer) {
    navLinksContainer.addEventListener('click', function(e) {
        e.stopPropagation();
    });
}

window.addEventListener('resize', function() {
    if (window.innerWidth > 768) hideMenu();
});

// ===== Portfolio Filter =====
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        const filterValue = button.getAttribute('data-filter');
        portfolioItems.forEach(item => {
            if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                item.classList.remove('hide');
                item.style.animation = 'none';
                setTimeout(() => {
                    item.style.animation = 'fadeIn 0.6s ease';
                }, 10);
            } else {
                item.classList.add('hide');
            }
        });
    });
});

// ===== View All Button =====
const viewAllBtn = document.querySelector('.btn-view-all');
if (viewAllBtn) {
    viewAllBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const allButton = document.querySelector('.filter-btn[data-filter="all"]');
        if (allButton) allButton.click();
        const portfolioSection = document.getElementById('portfolio');
        if (portfolioSection) portfolioSection.scrollIntoView({ behavior: 'smooth' });
    });
}

// ===== Testimonials Slider =====
const slider = document.querySelector('.testimonials .slides');
const dots = document.querySelectorAll('.testimonials .dot');
const container = document.querySelector('.testimonials .slider');
let isDragging = false;
let startX;
let currentTranslate = 0;
let prevTranslate = 0;
let index = 0;

function setPosition() {
    if (!slider) return;
    const cards = document.querySelectorAll('.testimonial-card');
    if (cards.length === 0) return;
    const cardWidth = cards[0].offsetWidth + 20;
    const containerWidth = container ? container.offsetWidth : window.innerWidth;
    let cardsPerView = 3;
    if (window.innerWidth <= 600) cardsPerView = 1;
    else if (window.innerWidth <= 900) cardsPerView = 2;
    else cardsPerView = 3;
    
    const maxIndex = Math.ceil(cards.length / cardsPerView) - 1;
    if (index > maxIndex) index = maxIndex;
    if (index < 0) index = 0;
    
    currentTranslate = -index * (cardWidth * cardsPerView);
    const maxTranslate = -(slider.scrollWidth - containerWidth);
    if (currentTranslate < maxTranslate) currentTranslate = maxTranslate;
    if (currentTranslate > 0) currentTranslate = 0;
    prevTranslate = currentTranslate;
    slider.style.transform = `translateX(${currentTranslate}px)`;
    updateDots();
}

function updateDots() {
    dots.forEach(dot => dot.classList.remove('active'));
    if (dots[index]) dots[index].classList.add('active');
}

function getPositionX(e) {
    return e.type.includes('mouse') ? e.pageX : e.touches[0].clientX;
}

function startDrag(e) {
    isDragging = true;
    startX = getPositionX(e);
    if (slider) slider.style.cursor = "grabbing";
}

function drag(e) {
    if (!isDragging) return;
    const currentX = getPositionX(e);
    const diff = currentX - startX;
    if (slider) slider.style.transform = `translateX(${prevTranslate + diff}px)`;
}

function endDrag(e) {
    if (!isDragging) return;
    isDragging = false;
    const endX = getPositionX(e);
    const diff = endX - startX;
    const maxIndex = dots.length - 1;
    if (diff < -100 && index < maxIndex) index++;
    else if (diff > 100 && index > 0) index--;
    setPosition();
    if (slider) slider.style.cursor = "grab";
}

if (slider && container) {
    slider.addEventListener('mousedown', startDrag);
    slider.addEventListener('mouseup', endDrag);
    slider.addEventListener('mouseleave', endDrag);
    slider.addEventListener('mousemove', drag);
    slider.addEventListener('touchstart', startDrag);
    slider.addEventListener('touchend', endDrag);
    slider.addEventListener('touchmove', drag);
}

dots.forEach(dot => {
    dot.addEventListener('click', () => {
        index = parseInt(dot.dataset.index);
        setPosition();
    });
});

window.addEventListener('resize', () => setPosition());
setPosition();

// ===== Active link highlighting on scroll =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ===== Button Ripple Effect =====
const buttons = document.querySelectorAll('.btn, .pricing-btn, .btn-send, .filter-btn, .view-all-btn');

buttons.forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        ripple.classList.add('ripple');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = e.clientX - rect.left - size / 2 + 'px';
        ripple.style.top = e.clientY - rect.top - size / 2 + 'px';
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.backgroundColor = 'rgba(255, 255, 255, 0.6)';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'rippleEffect 0.6s ease-out';
        ripple.style.pointerEvents = 'none';
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});