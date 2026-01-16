export const Toast = {
    show(message, type = 'info') {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;

        // Colors based on type
        let borderLeft = '4px solid #3b82f6';
        if (type === 'error') borderLeft = '4px solid #ef4444';
        if (type === 'success') borderLeft = '4px solid #10b981';

        toast.style.borderLeft = borderLeft;
        toast.innerText = message;

        container.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
};
