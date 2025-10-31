/* ==========================================
   1️⃣ CAPTURA DE ELEMENTOS DEL DOM
========================================== */
const wrapper = document.getElementById('formWrapper');
const toggleBtn = document.getElementById('toggleBtn');
const toggleHeading = document.getElementById('toggleHeading');
const toggleText = document.getElementById('toggleText');

// Formularios y campos
const loginForm = document.getElementById('loginForm');
const loginEmailInput = document.getElementById('loginEmail');
const loginPasswordInput = document.getElementById('loginPassword');
const loginErrorMessage = document.getElementById('loginErrorMessage');

const signupForm = document.getElementById('signupForm');
const signupPasswordInput = document.getElementById('signupPassword');
const confirmPasswordInput = document.getElementById('confirmPassword');
const signupErrorMessage = document.getElementById('signupErrorMessage');

/* ==========================================
   2️⃣ LÓGICA DEL BOTÓN DE CAMBIO (TOGGLE)
   ➜ Cambia entre vista "Registro" y "Login"
========================================== */
toggleBtn.addEventListener('click', () => {
    wrapper.classList.toggle('active');

    if (wrapper.classList.contains('active')) {
        // Si está en modo LOGIN
        toggleHeading.textContent = "¿No tienes una cuenta?";
        toggleText.textContent = "¡Regístrate para empezar!";
        toggleBtn.textContent = "Registrarse";
    } else {
        // Si está en modo REGISTRO
        toggleHeading.textContent = "¿Ya tienes una cuenta?";
        toggleText.textContent = "¡Inicia Sesión para continuar!";
        toggleBtn.textContent = "Iniciar Sesión";
    }
});

/* ==========================================
   3️⃣ VALIDACIÓN DEL FORMULARIO LOGIN
========================================== */
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const email = loginEmailInput.value.trim();
    const password = loginPasswordInput.value.trim();

    // Limpia mensajes previos
    loginErrorMessage.textContent = '';
    loginEmailInput.classList.remove('input-error');
    loginPasswordInput.classList.remove('input-error');

    // Validación simple (puedes reemplazarla con tu backend)
    const VALID_EMAIL = 'test@mail.com';
    const VALID_PASSWORD = 'password123';

    if (email === VALID_EMAIL && password === VALID_PASSWORD) {
        alert('✅ ¡Inicio de Sesión Exitoso!');
        loginForm.reset();
    } else {
        loginErrorMessage.textContent = 'Email o Contraseña incorrectos.';
        loginEmailInput.classList.add('input-error');
        loginPasswordInput.classList.add('input-error');
    }
});

/* ==========================================
   4️⃣ VALIDACIÓN DEL FORMULARIO SIGNUP
========================================== */
signupForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const password = signupPasswordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    signupErrorMessage.textContent = '';
    signupPasswordInput.classList.remove('input-error');
    confirmPasswordInput.classList.remove('input-error');

    // 1. Validar coincidencia
    if (password !== confirmPassword) {
        signupErrorMessage.textContent = 'Las contraseñas no coinciden.';
        signupPasswordInput.classList.add('input-error');
        confirmPasswordInput.classList.add('input-error');
        return;
    }

    // 2. Validar longitud mínima
    if (password.length < 8) {
        signupErrorMessage.textContent = 'La contraseña debe tener al menos 8 caracteres.';
        signupPasswordInput.classList.add('input-error');
        return;
    }

    // Éxito
    alert('🎉 ¡Registro Exitoso! Ahora puedes iniciar sesión.');
    signupForm.reset();

    // Cambia automáticamente al login
    wrapper.classList.add('active');
    toggleHeading.textContent = "¿No tienes una cuenta?";
    toggleText.textContent = "¡Regístrate para empezar!";
    toggleBtn.textContent = "Registrarse";
});
