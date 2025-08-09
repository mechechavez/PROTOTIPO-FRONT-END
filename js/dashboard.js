// EventBook - JavaScript para página de dashboard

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

// ===== DATOS DE EVENTOS =====

const eventsData = [
    {
        id: 1,
        title: 'Concierto de Jazz Nocturno',
        date: '2025-08-15',
        time: '20:00',
        location: 'Teatro Principal',
        category: 'musica',
        image: 'https://placehold.co/400x200/4361ee/ffffff?text=Concierto+Jazz',
        description: 'Disfruta de una noche mágica con los mejores músicos de jazz locales.',
        price: 25.00,
        capacity: 200,
        reserved: 45
    },
    {
        id: 2,
        title: 'Exposición de Arte Contemporáneo',
        date: '2025-08-20',
        time: '10:00',
        location: 'Museo de Arte Moderno',
        category: 'arte',
        image: 'https://placehold.co/400x200/f72585/ffffff?text=Exposición+Arte',
        description: 'Una colección única de obras de arte contemporáneo de artistas emergentes.',
        price: 12.00,
        capacity: 100,
        reserved: 78
    },
    {
        id: 3,
        title: 'Torneo de Fútbol Amateur',
        date: '2025-09-25',
        time: '15:00',
        location: 'Estadio Municipal',
        category: 'deporte',
        image: 'https://placehold.co/400x200/4cc9f0/ffffff?text=Torneo+Fútbol',
        description: 'Participa o disfruta como espectador en este emocionante torneo.',
        price: 8.00,
        capacity: 500,
        reserved: 120
    },
    {
        id: 4,
        title: 'Conferencia de Tecnología 2025',
        date: '2025-09-05',
        time: '09:00',
        location: 'Centro de Convenciones',
        category: 'tecnologia',
        image: 'https://placehold.co/400x200/3a0ca3/ffffff?text=Tech+Conference',
        description: 'Las últimas tendencias en tecnología y desarrollo web.',
        price: 45.00,
        capacity: 300,
        reserved: 267
    }
];

// ===== GESTIÓN DE EVENTOS =====

// Generar eventos en el dashboard
function renderEvents(events = eventsData) {
    const container = document.getElementById('eventsContainer');
    container.innerHTML = '';
    
    if (events.length === 0) {
        container.innerHTML = `
            <div class="col-12 text-center py-5">
                <i class="bi bi-calendar-x display-4 mb-3 text-muted"></i>
                <h4>No se encontraron eventos</h4>
                <p class="text-muted">Intenta ajustar tus filtros de búsqueda</p>
                <button class="btn btn-primary" onclick="clearFilters()">
                    <i class="bi bi-arrow-counterclockwise me-2"></i>
                    Limpiar Filtros
                </button>
            </div>
        `;
        return;
    }
    
    events.forEach(event => {
        const availableSpots = event.capacity - event.reserved;
        const progressPercentage = (event.reserved / event.capacity) * 100;
        const progressColor = progressPercentage < 50 ? 'success' : progressPercentage < 80 ? 'warning' : 'danger';
        
        const eventCard = document.createElement('div');
        eventCard.className = 'col-md-6 col-lg-4 mb-4';
        eventCard.innerHTML = `
            <div class="card event-card h-100">
                <div class="position-relative">
                    <img src="${event.image}" class="card-img-top event-image" alt="Imagen del evento: ${event.title}" loading="lazy">
                    <span class="badge bg-${getCategoryColor(event.category)} position-absolute top-0 end-0 m-3">
                        ${getCategoryIcon(event.category)} ${getCategoryName(event.category)}
                    </span>
                    ${availableSpots < 10 ? '<span class="badge bg-danger position-absolute top-0 start-0 m-3">¡Últimas plazas!</span>' : ''}
                </div>
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${event.title}</h5>
                    <p class="card-text flex-grow-1">${event.description}</p>
                    
                    <div class="mb-3">
                        <small class="text-muted">
                            <i class="bi bi-calendar-event"></i> ${formatDate(event.date)} | ${event.time}
                        </small>
                        <br>
                        <small class="text-muted">
                            <i class="bi bi-geo-alt"></i> ${event.location}
                        </small>
                        <br>
                        <small class="text-muted">
                            <i class="bi bi-people"></i> ${availableSpots} plazas disponibles de ${event.capacity}
                        </small>
                    </div>
                    
                    <!-- Barra de progreso de ocupación -->
                    <div class="mb-3">
                        <div class="d-flex justify-content-between align-items-center mb-1">
                            <small class="text-muted">Ocupación</small>
                            <small class="text-muted">${Math.round(progressPercentage)}%</small>
                        </div>
                        <div class="progress" style="height: 6px;">
                            <div class="progress-bar bg-${progressColor}" role="progressbar" 
                                 style="width: ${progressPercentage}%" 
                                 aria-valuenow="${progressPercentage}" 
                                 aria-valuemin="0" 
                                 aria-valuemax="100">
                            </div>
                        </div>
                    </div>
                    
                    <div class="mt-auto">
                        <div class="d-flex justify-content-between align-items-center">
                            <span class="price-badge">$${event.price.toFixed(2)}</span>
                            <button class="btn btn-primary btn-sm reserve-btn" 
                                    data-event-id="${event.id}"
                                    ${availableSpots === 0 ? 'disabled' : ''}
                                    aria-label="Reservar entrada para ${event.title}">
                                <i class="bi bi-ticket-detailed"></i> 
                                ${availableSpots === 0 ? 'Agotado' : 'Reservar'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        container.appendChild(eventCard);
    });

    // Añadir event listeners a los botones de reserva
    const reserveBtns = container.querySelectorAll('.reserve-btn:not([disabled])');
    reserveBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const eventId = parseInt(e.target.closest('.reserve-btn').getAttribute('data-event-id'));
            openReservationModal(eventId);
        });
    });
}

// Funciones auxiliares para categorías
function getCategoryIcon(category) {
    const icons = {
        musica: '🎵',
        deporte: '⚽',
        arte: '🎨',
        tecnologia: '💻'
    };
    return icons[category] || '📅';
}

function getCategoryName(category) {
    const names = {
        musica: 'Música',
        deporte: 'Deporte',
        arte: 'Arte',
        tecnologia: 'Tecnología'
    };
    return names[category] || 'Evento';
}

function getCategoryColor(category) {
    const colors = {
        musica: 'primary',
        deporte: 'success',
        arte: 'warning',
        tecnologia: 'info'
    };
    return colors[category] || 'secondary';
}

// Formatear fecha
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('es-ES', options);
}

// Limpiar filtros
function clearFilters() {
    document.getElementById('categoryFilter').value = '';
    document.getElementById('dateFilter').value = '';
    renderEvents();
}

// ===== FILTROS =====

// Filtrar eventos
function filterEvents() {
    const categoryFilter = document.getElementById('categoryFilter').value;
    const dateFilter = document.getElementById('dateFilter').value;
    
    let filteredEvents = [...eventsData];
    
    if (categoryFilter) {
        filteredEvents = filteredEvents.filter(event => event.category === categoryFilter);
    }
    
    if (dateFilter) {
        const now = new Date();
        filteredEvents = filteredEvents.filter(event => {
            const eventDate = new Date(event.date);
            switch (dateFilter) {
                case 'proxima':
                    const nextWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
                    return eventDate >= now && eventDate <= nextWeek;
                case 'mes':
                    return eventDate.getMonth() === now.getMonth() && eventDate.getFullYear() === now.getFullYear();
                case 'ano':
                    return eventDate.getFullYear() === now.getFullYear();
                default:
                    return true;
            }
        });
    }
    
    renderEvents(filteredEvents);
    
    // Actualizar contador de resultados
    updateResultsCounter(filteredEvents.length, eventsData.length);
}

function updateResultsCounter(filtered, total) {
    const existingCounter = document.querySelector('.results-counter');
    if (existingCounter) {
        existingCounter.remove();
    }
    
    if (filtered !== total) {
        const counter = document.createElement('div');
        counter.className = 'alert alert-info results-counter';
        counter.innerHTML = `
            <i class="bi bi-info-circle me-2"></i>
            Mostrando ${filtered} de ${total} eventos
            <button class="btn btn-sm btn-outline-info ms-2" onclick="clearFilters()">
                Ver todos
            </button>
        `;
        
        const container = document.getElementById('eventsContainer');
        container.parentNode.insertBefore(counter, container);
    }
}

// Event listeners para filtros
document.getElementById('categoryFilter').addEventListener('change', filterEvents);
document.getElementById('dateFilter').addEventListener('change', filterEvents);

// ===== MODAL DE CONFIRMACIÓN =====

function openReservationModal(eventId) {
    const event = eventsData.find(e => e.id === eventId);
    if (!event) return;

    // Verificar disponibilidad
    const availableSpots = event.capacity - event.reserved;
    if (availableSpots === 0) {
        showSuccessMessage('Lo sentimos, este evento está agotado.', 'warning');
        return;
    }

    // Llenar los datos del modal
    document.getElementById('modalEventImage').src = event.image;
    document.getElementById('modalEventImage').alt = `Imagen de ${event.title}`;
    document.getElementById('modalEventTitle').textContent = event.title;
    document.getElementById('modalEventDate').textContent = formatDate(event.date);
    document.getElementById('modalEventTime').textContent = event.time;
    document.getElementById('modalEventLocation').textContent = event.location;
    document.getElementById('modalEventPrice').textContent = `$${event.price.toFixed(2)}`;

    // Mostrar el modal
    const modal = new bootstrap.Modal(document.getElementById('confirmationModal'));
    modal.show();

    // Configurar el botón de confirmación
    const confirmBtn = document.getElementById('confirmReservation');
    confirmBtn.replaceWith(confirmBtn.cloneNode(true)); // Remover event listeners previos
    
    document.getElementById('confirmReservation').addEventListener('click', () => {
        confirmReservation(event, modal);
    });
}

function confirmReservation(event, modal) {
    const confirmBtn = document.getElementById('confirmReservation');
    
    // Mostrar estado de loading
    confirmBtn.classList.add('btn-loading');
    confirmBtn.disabled = true;
    
    // Simular procesamiento de pago
    setTimeout(() => {
        // Actualizar reservas del evento
        event.reserved += 1;
        
        // Ocultar modal
        modal.hide();
        
        // Mostrar mensaje de éxito
        showSuccessMessage(`¡Reserva confirmada para "${event.title}"! Te hemos enviado la confirmación por email.`);
        
        // Restaurar botón
        confirmBtn.classList.remove('btn-loading');
        confirmBtn.disabled = false;
        
        // Actualizar la vista de eventos
        renderEvents();
        
        // Scroll hacia el mensaje de éxito
        document.getElementById('successMessage').scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center' 
        });
        
        // Actualizar estadísticas
        updateStats();
        
    }, 2000);
}

function showSuccessMessage(message, type = 'success') {
    const successDiv = document.getElementById('successMessage');
    const successText = document.getElementById('successText');
    
    // Cambiar color según tipo
    successDiv.className = `${type}-message`;
    if (type === 'warning') {
        successDiv.style.background = 'linear-gradient(135deg, var(--warning-color), #ffa726)';
    } else {
        successDiv.style.background = 'linear-gradient(135deg, var(--success-color), #66bb6a)';
    }
    
    successText.textContent = message;
    successDiv.style.display = 'block';
    
    // Auto-ocultar después de 5 segundos
    setTimeout(() => {
        successDiv.style.display = 'none';
    }, 5000);
}

// ===== ESTADÍSTICAS =====

function updateStats() {
    const totalEvents = eventsData.length;
    const totalReservations = eventsData.reduce((sum, event) => sum + event.reserved, 0);
    const thisMonthEvents = eventsData.filter(event => {
        const eventDate = new Date(event.date);
        const now = new Date();
        return eventDate.getMonth() === now.getMonth() && eventDate.getFullYear() === now.getFullYear();
    }).length;
    const totalRevenue = eventsData.reduce((sum, event) => sum + (event.price * event.reserved), 0);
    
    // Actualizar las tarjetas de estadísticas
    const statCards = document.querySelectorAll('.card h3');
    if (statCards.length >= 4) {
        statCards[0].textContent = totalEvents;
        statCards[1].textContent = totalReservations;
        statCards[2].textContent = thisMonthEvents;
        statCards[3].textContent = `$${totalRevenue.toFixed(0)}`;
    }
}

// ===== VERIFICACIÓN DE AUTENTICACIÓN =====

function checkAuthentication() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const userEmail = localStorage.getItem('userEmail');
    
    if (isLoggedIn !== 'true') {
        // Redirigir a login si no está autenticado
        window.location.href = 'login.html';
        return false;
    }
    
    // Actualizar UI con información del usuario
    if (userEmail) {
        const userDropdown = document.querySelector('#userDropdown');
        if (userDropdown) {
            userDropdown.innerHTML = `
                <i class="bi bi-person-circle me-1"></i>
                ${userEmail.split('@')[0]}
            `;
        }
    }
    
    return true;
}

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

// ===== LOGOUT =====

document.addEventListener('click', (e) => {
    if (e.target.closest('a[href="index.html"]') && e.target.textContent.includes('Cerrar Sesión')) {
        e.preventDefault();
        
        // Limpiar datos de sesión
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('userEmail');
        
        showSuccessMessage('Sesión cerrada correctamente. Redirigiendo...');
        
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    }
});

// ===== INICIALIZACIÓN =====

document.addEventListener('DOMContentLoaded', () => {
    // Verificar autenticación
    if (!checkAuthentication()) {
        return;
    }
    
    // Actualizar información del usuario en el header
    updateUserInfo();
    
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
    
    // Inicializar tooltips de Bootstrap
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
    
    // Renderizar eventos iniciales
    renderEvents();
    
    // Actualizar estadísticas
    updateStats();
    
    // Animación de entrada para las tarjetas de estadísticas
    const statCards = document.querySelectorAll('.card.bg-primary, .card.bg-success, .card.bg-info, .card.bg-warning');
    statCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100 * (index + 1));
    });
});

// ===== ACTUALIZAR INFORMACIÓN DEL USUARIO =====

function updateUserInfo() {
    const userEmail = localStorage.getItem('userEmail');
    if (userEmail) {
        // Actualizar nombre en el header de bienvenida
        const userNameElement = document.querySelector('.user-name');
        if (userNameElement) {
            const username = userEmail.split('@')[0];
            userNameElement.textContent = username.charAt(0).toUpperCase() + username.slice(1);
        }
        
        // Actualizar estadísticas rápidas basadas en datos reales
        updateQuickStats();
    }
}

function updateQuickStats() {
    const activeEvents = eventsData.length;
    const upcomingEvents = eventsData.filter(event => {
        const eventDate = new Date(event.date);
        const now = new Date();
        const nextWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
        return eventDate >= now && eventDate <= nextWeek;
    }).length;
    
    // Actualizar números en las estadísticas rápidas
    const statNumbers = document.querySelectorAll('.quick-stats .stat-number');
    if (statNumbers.length >= 2) {
        statNumbers[0].textContent = activeEvents;
        statNumbers[1].textContent = upcomingEvents;
    }
}

console.log('📊 EventBook - Dashboard cargado correctamente');
