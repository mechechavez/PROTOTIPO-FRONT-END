// EventBook - JavaScript para página de inicio

// ===== MODO CLARO/OSCURO =====
const modeToggle = document.getElementById('modeToggle');

// Alternar modo claro/oscuro
modeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const icon = modeToggle.querySelector('i');
    if (document.body.classList.contains('dark-mode')) {
        icon.className = 'bi bi-sun';
        modeToggle.setAttribute('aria-label', 'Cambiar a modo claro');
        localStorage.setItem('darkMode', 'enabled');
    } else {
        icon.className = 'bi bi-moon';
        modeToggle.setAttribute('aria-label', 'Cambiar a modo oscuro');
        localStorage.setItem('darkMode', 'disabled');
    }
});

// ===== ACCESIBILIDAD =====

// Mejorar accesibilidad del teclado
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('user-is-tabbing');
    }
});

// Añadir focus visible a elementos interactivos
const focusableElements = 'button, a, input, select, textarea, [tabindex]:not([tabindex="-1"])';
document.addEventListener('focusin', (e) => {
    if (e.target.matches(focusableElements)) {
        e.target.classList.add('focus-visible');
    }
});

document.addEventListener('focusout', (e) => {
    if (e.target.matches(focusableElements)) {
        e.target.classList.remove('focus-visible');
    }
});

// ===== ANIMACIONES DE ENTRADA =====

// Intersection Observer para animaciones al hacer scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar elementos para animaciones
document.addEventListener('DOMContentLoaded', () => {
    // Elementos que se animan al entrar en viewport
    const animatedElements = document.querySelectorAll('.card, .display-4, .lead');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// ===== NAVEGACIÓN SUAVE =====

// Smooth scroll para enlaces internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== CONTADORES ANIMADOS =====

function animateCounters() {
    // Solo seleccionar los contadores de estadísticas, no todos los display-4
    const counters = document.querySelectorAll('.bg-primary.bg-opacity-10 .display-4.fw-bold');
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent.replace(/[^\d]/g, ''));
        const suffix = counter.textContent.replace(/[\d]/g, '');
        let current = 0;
        const increment = target / 50; // Duración de la animación
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            if (suffix.includes('K')) {
                counter.textContent = Math.floor(current / 1000) + 'K' + suffix.replace('K', '');
            } else if (suffix.includes('%')) {
                counter.textContent = Math.floor(current) + '%';
            } else {
                counter.textContent = Math.floor(current) + suffix;
            }
        }, 20);
    });
}

// Observer para los contadores
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.addEventListener('DOMContentLoaded', () => {
    const statsSection = document.querySelector('.bg-primary.bg-opacity-10');
    if (statsSection) {
        counterObserver.observe(statsSection);
    }
});

// ===== EFECTOS HOVER MEJORADOS =====

// Efecto hover para tarjetas de características
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px)';
            card.style.boxShadow = '0 10px 30px rgba(0,0,0,0.2)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
            card.style.boxShadow = '';
        });
    });
});

// ===== INICIALIZACIÓN =====

// Cargar preferencias guardadas
document.addEventListener('DOMContentLoaded', () => {
    // Cargar modo oscuro si está guardado
    if (localStorage.getItem('darkMode') === 'enabled') {
        document.body.classList.add('dark-mode');
        const icon = modeToggle.querySelector('i');
        icon.className = 'bi bi-sun';
        modeToggle.setAttribute('aria-label', 'Cambiar a modo claro');
    }
    
    // Actualizar año en footer
    const currentYearElement = document.getElementById('currentYear');
    if (currentYearElement) {
        currentYearElement.textContent = new Date().getFullYear();
    }
});

// ===== PERFORMANCE Y SEO =====

// Lazy loading para imágenes (si las hubiera)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

console.log('🎫 EventBook - Página de inicio cargada correctamente');
