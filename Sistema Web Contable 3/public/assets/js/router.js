import { Utils } from './utils/auth.js';

const routes = {
    '/dashboard': { title: 'Dashboard', module: './pages/dashboard.js' },
    '/ventas': { title: 'Ventas', module: './pages/ventas.js' },
    '/compras': { title: 'Compras', module: './pages/compras.js' },
    '/ordenes': { title: 'Órdenes de Compra', module: './pages/ordenes.js' },
    '/contabilidad': { title: 'Contabilidad', module: './pages/contabilidad.js' },
    '/balances': { title: 'Subir Balance', module: './pages/balances.js' },
    '/reportes': { title: 'Reportes', module: './pages/reportes.js' },
    '/config': { title: 'Configuración', module: './pages/config.js' }
};

export const Router = {
    async init() {
        window.addEventListener('hashchange', () => this.handleRoute());
        this.handleRoute(); // Handle initial load
    },

    async handleRoute() {
        const hash = window.location.hash.slice(1) || '/dashboard';

        // Auth check
        if (!Utils.isAuthenticated()) {
            document.getElementById('login-screen').classList.remove('hidden');
            document.getElementById('main-layout').classList.add('hidden');
            return;
        } else {
            document.getElementById('login-screen').classList.add('hidden');
            document.getElementById('main-layout').classList.remove('hidden');
        }

        const route = routes[hash];
        if (route) {
            document.getElementById('page-header-title').innerText = route.title;

            // Highlight nav
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${hash}`) {
                    link.classList.add('active');
                }
            });

            // Load module
            try {
                const module = await import(route.module);
                const container = document.getElementById('router-view');
                container.innerHTML = ''; // Clear current
                if (module.default && typeof module.default.render === 'function') {
                    await module.default.render(container);
                }
            } catch (e) {
                console.error("Error loading module", e);
                document.getElementById('router-view').innerHTML = `<div class="card">Error cargando módulo: ${e.message}</div>`;
            }
        }
    }
};
