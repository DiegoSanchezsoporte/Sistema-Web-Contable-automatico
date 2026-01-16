import { Storage } from '../storageMode.js';
import { Toast } from '../ui/toast.js';

export default {
    async render(container) {
        container.innerHTML = `
            <div class="dashboard-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1rem;">
                <!-- Cards -->
                <div class="card">
                    <h3>Ventas Hoy</h3>
                    <div class="text-2xl font-bold" id="sales-today">Loading...</div>
                </div>
                <div class="card">
                    <h3>Compras Hoy</h3>
                    <div class="text-2xl font-bold" id="purchases-today">Loading...</div>
                </div>
                <div class="card">
                    <h3>Balance Mes</h3>
                    <div class="text-2xl font-bold" id="balance-month">Loading...</div>
                </div>
                <div class="card">
                    <h3>Ordenes Pendientes</h3>
                    <div class="text-2xl font-bold" id="pending-oc">Loading...</div>
                </div>
            </div>
            
            <div class="card">
                <h3>Actividad Reciente</h3>
                <table id="audit-log">
                    <thead>
                        <tr>
                            <th>Fecha</th>
                            <th>Evento</th>
                            <th>Usuario</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td colspan="3">Cargando...</td></tr>
                    </tbody>
                </table>
            </div>
        `;

        this.loadData();
    },

    async loadData() {
        const today = new Date().toISOString().split('T')[0];
        const month = today.slice(0, 7);

        try {
            // Try to load daily report
            // path: /data/reportes/{YYYY-MM-DD}/daily.json
            const dailyData = await Storage.readFile(`data/reportes/${today}/daily.json`);

            if (dailyData) {
                const data = JSON.parse(dailyData.content);
                document.getElementById('sales-today').innerText = '$ ' + (data.sales || 0).toLocaleString();
                document.getElementById('purchases-today').innerText = '$ ' + (data.purchases || 0).toLocaleString();
            } else {
                document.getElementById('sales-today').innerText = '$ 0';
                document.getElementById('purchases-today').innerText = '$ 0';
            }

            // Mock other data for now or load from respective summaries
            document.getElementById('balance-month').innerText = '-';
            document.getElementById('pending-oc').innerText = '-';

            // Load Audit
            // path: /data/audit/{YYYY-MM}/events.jsonl
            const auditData = await Storage.readFile(`data/audit/${month}/events.jsonl`);
            if (auditData) {
                // Parse JSONL
                const lines = auditData.content.split('\n').filter(l => l).map(JSON.parse).reverse().slice(0, 5);
                const tbody = document.getElementById('audit-log').querySelector('tbody');
                tbody.innerHTML = lines.map(l => `
                    <tr>
                        <td>${new Date(l.timestamp).toLocaleString()}</td>
                        <td>${l.action}</td>
                        <td>${l.user}</td>
                    </tr>
                `).join('');
            } else {
                document.getElementById('audit-log').querySelector('tbody').innerHTML = '<tr><td colspan="3">No hay actividad reciente</td></tr>';
            }

        } catch (e) {
            console.error(e);
            Toast.show('Error cargando datos del dashboard', 'error');
        }
    }
};
