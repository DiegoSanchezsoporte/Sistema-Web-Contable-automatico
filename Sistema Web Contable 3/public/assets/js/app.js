import { Router } from './router.js';
import { Utils } from './utils/auth.js';
import { Toast } from './ui/toast.js';

document.addEventListener('DOMContentLoaded', async () => {
    // Init Router (handles view switching)
    Router.init();

    // Login Form Handler
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const user = document.getElementById('username').value;
            const pass = document.getElementById('password').value;
            const btn = loginForm.querySelector('button');

            try {
                btn.innerText = 'Cargando...';
                await Utils.login(user, pass);
                Toast.show('Bienvenido', 'success');
                window.location.hash = '#/dashboard';
            } catch (err) {
                Toast.show(err.message, 'error');
            } finally {
                btn.innerText = 'Entrar';
            }
        });
    }

    // Logout Handler
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            Utils.logout();
        });
    }
});
