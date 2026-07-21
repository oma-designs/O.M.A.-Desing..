/* ========== LOADER ========== */
const loader = document.getElementById('loader');
const loaderFill = document.getElementById('loaderFill');
const loaderText = document.getElementById('loaderText');
let progress = 0;
const loaderInterval = setInterval(() => {
    progress += Math.random() * 15 + 5;
    if (progress >= 100) { progress = 100; clearInterval(loaderInterval); }
    loaderFill.style.width = progress + '%';
    if (progress < 30) loaderText.textContent = 'Loading Assets...';
    else if (progress < 60) loaderText.textContent = 'Preparing Canvas...';
    else if (progress < 90) loaderText.textContent = 'Initializing Design...';
    else loaderText.textContent = 'Almost Ready...';
    if (progress >= 100) {
        setTimeout(() => { loader.classList.add('hidden'); document.body.style.overflow = ''; }, 600);
    }
}, 200);
document.body.style.overflow = 'hidden';

/* ========== CUSTOM CURSOR ========== */
const cursor = document.getElementById('cursor');
const cursorDot = document.getElementById('cursorDot');
let mouseX = 0, mouseY = 0, cursorX = 0, cursorY = 0;
document.addEventListener('mousemove', (e) => { mouseX = e.clientX; mouseY = e.clientY; cursorDot.style.left = e.clientX + 'px'; cursorDot.style.top = e.clientY + 'px'; });
function animateCursor() { cursorX += (mouseX - cursorX) * 0.12; cursorY += (mouseY - cursorY) * 0.12; cursor.style.left = cursorX + 'px'; cursor.style.top = cursorY + 'px'; requestAnimationFrame(animateCursor); }
animateCursor();
document.querySelectorAll('a, button, .package-card, .contact-card, .skill-bar-item, .btn').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
});

/* ========== PARTICLE CANVAS ========== */
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');
let particles = [];
function resizeCanvas() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
    constructor() { this.reset(); }
    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5;
        this.opacity = Math.random() * 0.5 + 0.1;
        this.hue = Math.random() > 0.5 ? 239 : 260;
    }
    update() {
        this.x += this.speedX; this.y += this.speedY;
        // AntiGravity: slight upward drift
        this.y -= 0.1;
        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
        // Mouse repel
        const dx = this.x - mouseX, dy = this.y - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) { this.x += dx / dist * 2; this.y += dy / dist * 2; }
    }
    draw() {
        ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${this.hue}, 80%, 70%, ${this.opacity})`;
        ctx.fill();
    }
}

for (let i = 0; i < 80; i++) particles.push(new Particle());

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    // Draw connections
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 100) {
                ctx.beginPath();
                ctx.strokeStyle = `rgba(99, 102, 241, ${0.08 * (1 - dist / 100)})`;
                ctx.lineWidth = 0.5;
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }
    }
    requestAnimationFrame(animateParticles);
}
animateParticles();

/* ========== TYPEWRITER ========== */
const titles = ['Graphic Designer', 'Logo Designer', 'Brand Designer', 'Thumbnail Designer', 'Creative Designer'];
const typewriterEl = document.getElementById('typewriter');
let titleIndex = 0, charIndex = 0, isDeleting = false;

function typewrite() {
    const current = titles[titleIndex];
    typewriterEl.textContent = current.substring(0, charIndex);
    if (!isDeleting) {
        charIndex++;
        if (charIndex > current.length) { isDeleting = true; setTimeout(typewrite, 1800); return; }
        setTimeout(typewrite, 80 + Math.random() * 40);
    } else {
        charIndex--;
        if (charIndex === 0) { isDeleting = false; titleIndex = (titleIndex + 1) % titles.length; setTimeout(typewrite, 400); return; }
        setTimeout(typewrite, 40);
    }
}
typewrite();

/* ========== SCROLL ANIMATIONS ========== */
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const delay = entry.target.dataset.delay || 0;
            setTimeout(() => entry.target.classList.add('visible'), delay);
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));

/* ========== NAVBAR ========== */
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    // Active link
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(s => { if (window.scrollY >= s.offsetTop - 200) current = s.id; });
    document.querySelectorAll('.nav-link').forEach(l => {
        l.classList.toggle('active', l.dataset.section === current);
    });
});

navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const spans = navToggle.querySelectorAll('span');
    if (navLinks.classList.contains('open')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
        spans[0].style.transform = ''; spans[1].style.opacity = ''; spans[2].style.transform = '';
    }
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => { navLinks.classList.remove('open');
        const spans = navToggle.querySelectorAll('span');
        spans[0].style.transform = ''; spans[1].style.opacity = ''; spans[2].style.transform = '';
    });
});

/* ========== STAT COUNTERS ========== */
function animateCounters() {
    document.querySelectorAll('[data-count]').forEach(el => {
        const target = parseInt(el.dataset.count);
        const duration = 2000;
        const start = performance.now();
        function update(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.floor(eased * target);
            if (progress < 1) requestAnimationFrame(update);
            else el.textContent = target;
        }
        requestAnimationFrame(update);
    });
}

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) { animateCounters(); counterObserver.disconnect(); }
    });
}, { threshold: 0.3 });
const heroStats = document.querySelector('.hero-stats');
if (heroStats) counterObserver.observe(heroStats);

/* ========== SKILL BAR ANIMATION ========== */
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const fill = entry.target.querySelector('.skill-bar-fill');
            if (fill) { setTimeout(() => { fill.style.width = fill.dataset.width + '%'; }, 200); }
        }
    });
}, { threshold: 0.2 });
document.querySelectorAll('.skill-bar-item').forEach(el => skillObserver.observe(el));

/* ========== SMOOTH SCROLL ========== */
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(a.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
});

/* ========== PARALLAX ON MOUSE ========== */
document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;
    document.querySelectorAll('.bg-glow').forEach((glow, i) => {
        const speed = (i + 1) * 8;
        glow.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
    });
    document.querySelectorAll('.float-card').forEach((card, i) => {
        const speed = (i + 1) * 4;
        card.style.transform = `translateY(${Math.sin(Date.now() / 1000 + i) * 12}px) translate(${x * speed}px, ${y * speed}px)`;
    });
});
