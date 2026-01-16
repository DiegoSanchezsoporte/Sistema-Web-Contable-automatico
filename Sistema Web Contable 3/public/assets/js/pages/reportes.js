export default {
    render(container) {
        container.innerHTML = `
            <div class="card">
                <h3>Reportes Financieros</h3>
                <div style="display:flex; gap:1rem; margin-top:1rem;">
                    <button class="btn-secondary">Diario</button>
                    <button class="btn-secondary">Mensual (P&L)</button>
                    <button class="btn-secondary">Anual (Balance)</button>
                </div>
            </div>
            <div class="card">
                <!-- Placeholder for chart -->
                <div style="height: 300px; display:flex; align-items:center; justify-content:center; background: rgba(0,0,0,0.2);">
                    Gráfico Pendiente de Implementación
                </div>
            </div>
        `;
    }
};
