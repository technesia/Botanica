// Login functionality
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('login-form');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const togglePasswordBtn = document.getElementById('toggle-password');
    const rememberMeCheckbox = document.getElementById('remember-me');
    const loginError = document.getElementById('login-error');
    const errorMessage = document.getElementById('error-message');
    const loginBtn = document.querySelector('.login-btn');

    // Admin credentials
    const ADMIN_CREDENTIALS = {
        username: 'admin',
        password: 'admin123'
    };

    // Initialize login functionality
    initLogin();

    function initLogin() {
        // Check if user is already logged in
        if (isLoggedIn()) {
            redirectToHomepage();
            return;
        }

        // Add event listeners
        loginForm.addEventListener('submit', handleLogin);
        togglePasswordBtn.addEventListener('click', togglePassword);
        

        // Add enter key support
        usernameInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                passwordInput.focus();
            }
        });

        passwordInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                loginForm.dispatchEvent(new Event('submit'));
            }
        });

        // Clear error when user starts typing
        [usernameInput, passwordInput].forEach(input => {
            input.addEventListener('input', clearError);
        });

        // Load saved credentials if remember me was checked
        loadSavedCredentials();
    }

    function handleLogin(e) {
        e.preventDefault();
        
        const username = usernameInput.value.trim();
        const password = passwordInput.value;
        const rememberMe = rememberMeCheckbox.checked;

        // Clear previous errors
        clearError();

        // Validate inputs
        if (!username || !password) {
            showError('Username dan password harus diisi');
            return;
        }

        // Show loading state
        setLoadingState(true);

        // Simulate login process
        setTimeout(() => {
            if (authenticateUser(username, password)) {
                // Login successful
                handleSuccessfulLogin(username, rememberMe);
            } else {
                // Login failed
                handleFailedLogin();
            }
        }, 1500);
    }

    function authenticateUser(username, password) {
        return username === ADMIN_CREDENTIALS.username && 
               password === ADMIN_CREDENTIALS.password;
    }

    function handleSuccessfulLogin(username, rememberMe) {
        // Save login session
        saveLoginSession(username, rememberMe);
        
        // Show success animation
        showSuccessAnimation();
        
        // Redirect to homepage after animation
        setTimeout(() => {
            redirectToHomepage();
        }, 1000);
    }

    function handleFailedLogin() {
        setLoadingState(false);
        showError('Username atau password salah');
        
        // Shake animation for error
        loginForm.style.animation = 'shake 0.5s ease-in-out';
        setTimeout(() => {
            loginForm.style.animation = '';
        }, 500);
        
        // Clear password field
        passwordInput.value = '';
        passwordInput.focus();
    }

    function showSuccessAnimation() {
        const loginCard = document.querySelector('.login-card');
        loginCard.classList.add('login-success');
        
        // Show success message
        const successMessage = document.createElement('div');
        successMessage.className = 'login-success-message';
        successMessage.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <span>Login berhasil! Mengarahkan ke dashboard...</span>
        `;
        
        loginCard.appendChild(successMessage);
        
        // Style the success message
        successMessage.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(119, 221, 119, 0.95);
            color: white;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            border-radius: 20px;
            font-size: 1.2rem;
            font-weight: 600;
            z-index: 10;
        `;
        
        successMessage.querySelector('i').style.cssText = `
            font-size: 3rem;
            margin-bottom: 15px;
            animation: bounce 0.6s ease-out;
        `;
    }

    function setLoadingState(loading) {
        if (loading) {
            loginBtn.disabled = true;
            loginBtn.innerHTML = `
                <div class="loading"></div>
                <span>Memproses...</span>
            `;
        } else {
            loginBtn.disabled = false;
            loginBtn.innerHTML = `
                <i class="fas fa-sign-in-alt"></i>
                <span>Login</span>
            `;
        }
    }

    function showError(message) {
        errorMessage.textContent = message;
        loginError.style.display = 'flex';
        
        // Auto hide error after 5 seconds
        setTimeout(() => {
            clearError();
        }, 5000);
    }

    function clearError() {
        loginError.style.display = 'none';
    }

    function togglePassword() {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        
        const icon = togglePasswordBtn.querySelector('i');
        icon.className = type === 'password' ? 'fas fa-eye' : 'fas fa-eye-slash';
    }

    function saveLoginSession(username, rememberMe) {
        const sessionData = {
            username: username,
            loginTime: new Date().toISOString(),
            rememberMe: rememberMe
        };
        
        if (rememberMe) {
            localStorage.setItem('botanica_session', JSON.stringify(sessionData));
        } else {
            sessionStorage.setItem('botanica_session', JSON.stringify(sessionData));
        }
    }

    function isLoggedIn() {
        const sessionData = localStorage.getItem('botanica_session') || 
                           sessionStorage.getItem('botanica_session');
        
        if (!sessionData) return false;
        
        try {
            const session = JSON.parse(sessionData);
            const loginTime = new Date(session.loginTime);
            const now = new Date();
            const hoursDiff = (now - loginTime) / (1000 * 60 * 60);
            
            // Session expires after 24 hours
            if (hoursDiff > 24) {
                clearLoginSession();
                return false;
            }
            
            return true;
        } catch (error) {
            clearLoginSession();
            return false;
        }
    }

    function loadSavedCredentials() {
        const sessionData = localStorage.getItem('botanica_session');
        if (sessionData) {
            try {
                const session = JSON.parse(sessionData);
                if (session.rememberMe) {
                    usernameInput.value = session.username;
                    rememberMeCheckbox.checked = true;
                }
            } catch (error) {
                console.error('Error loading saved credentials:', error);
            }
        }
    }

    function clearLoginSession() {
        localStorage.removeItem('botanica_session');
        sessionStorage.removeItem('botanica_session');
    }

    function redirectToHomepage() {
        window.location.href = 'index.html';
    }


    // Add shake animation CSS
    const shakeStyle = document.createElement('style');
    shakeStyle.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-5px); }
            75% { transform: translateX(5px); }
        }
        
        @keyframes bounce {
            0%, 20%, 50%, 80%, 100% {
                transform: translateY(0);
            }
            40% {
                transform: translateY(-10px);
            }
            60% {
                transform: translateY(-5px);
            }
        }
    `;
    document.head.appendChild(shakeStyle);
});
