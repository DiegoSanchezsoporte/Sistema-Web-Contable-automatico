export const Utils = {
    isAuthenticated() {
        const token = localStorage.getItem('auth_token');
        if (!token) return false;

        // Basic expiry check (decoding payload)
        try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            if (Date.now() >= payload.exp * 1000) {
                this.logout();
                return false;
            }
            return true;
        } catch (e) {
            return false;
        }
    },

    getRole() {
        const token = localStorage.getItem('auth_token');
        if (!token) return null;
        try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            return payload.role;
        } catch (e) {
            return null;
        }
    },

    async login(username, password) {
        // Call Netlify Function to get token
        const response = await fetch('/.netlify/functions/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });

        if (!response.ok) {
            throw new Error('Credenciales inválidas');
        }

        const data = await response.json();
        localStorage.setItem('auth_token', data.token);
        localStorage.setItem('user_role', data.role);
        return true;
    },

    logout() {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('user_role');
        window.location.hash = '';
        window.location.reload();
    }
};
