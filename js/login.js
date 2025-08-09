// EventBook - JavaScript para página de login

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

// ===== VALIDACIÓN DE FORMULARIOS =====

// Elementos del formulario de login
const loginForm = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const emailError = document.getElementById('email-error');
const passwordError = document.getElementById('password-error');
const togglePassword = document.getElementById('togglePassword');

// Validación en tiempo real
emailInput.addEventListener('blur', validateEmail);
emailInput.addEventListener('input', clearEmailError);
passwordInput.addEventListener('blur', validatePassword);
passwordInput.addEventListener('input', clearPasswordError);

// Toggle mostrar/ocultar contraseña
togglePassword.addEventListener('click', () => {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
    
    const icon = togglePassword.querySelector('i');
    if (type === 'password') {
        icon.className = 'bi bi-eye';
        togglePassword.setAttribute('aria-label', 'Mostrar contraseña');
    } else {
        icon.className = 'bi bi-eye-slash';
        togglePassword.setAttribute('aria-label', 'Ocultar contraseña');
    }
});

function validateEmail() {
    const email = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!email) {
        showError(emailInput, emailError, 'El correo electrónico es obligatorio');
        return false;
    } else if (!emailRegex.test(email)) {
        showError(emailInput, emailError, 'Por favor, introduce un correo electrónico válido');
        return false;
    } else {
        clearError(emailInput, emailError);
        return true;
    }
}

function validatePassword() {
    const password = passwordInput.value;
    
    if (!password) {
        showError(passwordInput, passwordError, 'La contraseña es obligatoria');
        return false;
    } else if (password.length < 6) {
        showError(passwordInput, passwordError, 'La contraseña debe tener al menos 6 caracteres');
        return false;
    } else {
        clearError(passwordInput, passwordError);
        return true;
    }
}

function showError(input, errorElement, message) {
    input.classList.add('is-invalid');
    input.parentElement.classList.add('has-error');
    errorElement.textContent = message;
    errorElement.style.display = 'block';
    
    // Hacer que el elemento tenga focus para accesibilidad
    errorElement.setAttribute('role', 'alert');
}

function clearError(input, errorElement) {
    input.classList.remove('is-invalid');
    input.parentElement.classList.remove('has-error');
    errorElement.textContent = '';
    errorElement.style.display = 'none';
}

function clearEmailError() {
    if (emailInput.value.trim()) {
        clearError(emailInput, emailError);
    }
}

function clearPasswordError() {
    if (passwordInput.value.length >= 6) {
        clearError(passwordInput, passwordError);
    }
}

function showSuccessMessage(message) {
    const successDiv = document.getElementById('successMessage');
    const successText = document.getElementById('successText');
    
    successText.textContent = message;
    successDiv.style.display = 'block';
    successDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    // Auto-ocultar después de 3 segundos
    setTimeout(() => {
        successDiv.style.display = 'none';
    }, 3000);
}

// ===== ENVÍO DE FORMULARIO =====

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();
    
    if (isEmailValid && isPasswordValid) {
        const submitBtn = loginForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        // Mostrar loading
        submitBtn.classList.add('btn-loading');
        submitBtn.disabled = true;
        
        // Simular proceso de login
        setTimeout(() => {
            // Restaurar botón
            submitBtn.classList.remove('btn-loading');
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
            
            // Guardar estado de login
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('userEmail', emailInput.value);
            
            // Mostrar éxito y redirigir
            showSuccessMessage('¡Inicio de sesión exitoso! Redirigiendo...');
            
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1500);
        }, 2000);
    } else {
        // Hacer focus en el primer campo con error
        if (!isEmailValid) {
            emailInput.focus();
        } else if (!isPasswordValid) {
            passwordInput.focus();
        }
    }
});

// ===== RECORDAR USUARIO =====

// Cargar email guardado si existe
document.addEventListener('DOMContentLoaded', () => {
    const savedEmail = localStorage.getItem('savedEmail');
    const rememberCheckbox = document.getElementById('remember');
    
    if (savedEmail) {
        emailInput.value = savedEmail;
        rememberCheckbox.checked = true;
    }
    
    // Guardar/eliminar email según checkbox
    rememberCheckbox.addEventListener('change', () => {
        if (rememberCheckbox.checked && emailInput.value) {
            localStorage.setItem('savedEmail', emailInput.value);
        } else {
            localStorage.removeItem('savedEmail');
        }
    });
    
    // Actualizar email guardado cuando cambie
    emailInput.addEventListener('input', () => {
        if (rememberCheckbox.checked) {
            localStorage.setItem('savedEmail', emailInput.value);
        }
    });
});

// ===== ACCESIBILIDAD =====

// Mejorar accesibilidad del teclado
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('user-is-tabbing');
    }
    
    // Enter en el botón de mostrar/ocultar contraseña
    if (e.key === 'Enter' && e.target === togglePassword) {
        e.preventDefault();
        togglePassword.click();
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

// ===== ANIMACIONES =====

// Animación de entrada para el formulario
document.addEventListener('DOMContentLoaded', () => {
    const card = document.querySelector('.card');
    if (card) {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100);
    }
});

// ===== INICIALIZACIÓN =====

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
    
    // Verificar si ya está logueado
    if (localStorage.getItem('isLoggedIn') === 'true') {
        showSuccessMessage('Ya tienes una sesión activa. Redirigiendo...');
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1500);
    }
    
    // Focus inicial en el campo de email
    emailInput.focus();
});

// ===== VALIDACIÓN DE SEGURIDAD =====

// Detectar intentos de XSS básicos
const securityCheck = (input) => {
    const dangerous = /<script|javascript:|data:text\/html|vbscript:/i;
    return !dangerous.test(input);
};

// Aplicar validación de seguridad a los inputs
[emailInput, passwordInput].forEach(input => {
    input.addEventListener('input', (e) => {
        if (!securityCheck(e.target.value)) {
            e.target.value = e.target.value.replace(/<script.*?>.*?<\/script>/gi, '');
            console.warn('Contenido potencialmente peligroso detectado y removido');
        }
    });
});

console.log('🔐 EventBook - Página de login cargada correctamente');
