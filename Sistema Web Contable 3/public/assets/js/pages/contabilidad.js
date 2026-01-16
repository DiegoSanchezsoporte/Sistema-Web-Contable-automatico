export default {
    render(container) {
        container.innerHTML = `
            <div class="card">
                <h3>Contabilidad General</h3>
                <p>Gestión de Plan de Cuentas y Asientos Manuales.</p>
                <button class="btn-primary">Nuevo Asiento</button>
            </div>
            <div class="card">
                <h4>Asientos Recientes</h4>
                <p>No hay datos.</p>
            </div>
        `;
    }
};
