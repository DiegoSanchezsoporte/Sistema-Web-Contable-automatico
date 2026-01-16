/**
 * Storage Abstraction Layer
 * Handles communication with Netlify Functions for file operations.
 * Supports switching between 'supabase' and 'github' modes.
 */

const API_BASE = '/.netlify/functions';

export const Storage = {
    getMode() {
        return localStorage.getItem('storage_mode') || 'supabase'; // Default to supabase
    },

    setMode(mode) {
        if (mode !== 'supabase' && mode !== 'github') {
            throw new Error('Invalid storage mode');
        }
        localStorage.setItem('storage_mode', mode);
        return mode;
    },

    async saveFile(path, content, isBinary = false) {
        const token = localStorage.getItem('auth_token');
        const mode = this.getMode();

        const response = await fetch(`${API_BASE}/save-file`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
                'X-Storage-Mode': mode
            },
            body: JSON.stringify({
                path,
                content, // Content should be string or base64 if binary
                isBinary
            })
        });

        if (!response.ok) {
            const err = await response.json();
            throw new Error(err.message || 'Error saving file');
        }

        return await response.json();
    },

    async readFile(path) {
        const token = localStorage.getItem('auth_token');
        const mode = this.getMode();

        const response = await fetch(`${API_BASE}/read-file?path=${encodeURIComponent(path)}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'X-Storage-Mode': mode
            }
        });

        if (response.status === 404) return null;
        
        if (!response.ok) {
            const err = await response.json();
            throw new Error(err.message || 'Error reading file');
        }

        return await response.json(); // Returns { content: ..., path: ... }
    },

    async listFiles(directory) {
        const token = localStorage.getItem('auth_token');
        const mode = this.getMode();

        const response = await fetch(`${API_BASE}/list-files?path=${encodeURIComponent(directory)}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'X-Storage-Mode': mode
            }
        });

        if (!response.ok) {
            const err = await response.json();
            throw new Error(err.message || 'Error listing files');
        }

        return await response.json(); // Returns array of file objects
    }
};
