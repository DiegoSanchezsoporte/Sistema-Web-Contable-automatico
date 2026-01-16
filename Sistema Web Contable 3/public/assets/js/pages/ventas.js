import { Storage } from '../storageMode.js';
import { Toast } from '../ui/toast.js';
import { CSV } from '../utils/csv.js';

let state = {
    clients: [],
    invoices: [], // Summary list
    activeTab: 'invoices'
};

export default {
    async render(container) {
        container.innerHTML = `
            <div class="tabs" style="margin-bottom: 1rem;">
                <button class="btn-secondary ${state.activeTab === 'invoices' ? 'active-tab' : ''}" id="tab-invoices">Facturas</button>
                <button class="btn-secondary ${state.activeTab === 'clients' ? 'active-tab' : ''}" id="tab-clients">Clientes</button>
            </div>
            
            <div id="tab-content"></div>

            <!-- Modals would go here -->
            <div id="modal-container"></div>
        `;

        this.bindTabs();
        this.renderTab();
    },

    bindTabs() {
        document.getElementById('tab-invoices').onclick = () => { this.switchTab('invoices'); };
        document.getElementById('tab-clients').onclick = () => { this.switchTab('clients'); };
    },

    switchTab(tab) {
        state.activeTab = tab;
        this.render(document.getElementById('router-view')); // Re-render logic
    },

    async renderTab() {
        const content = document.getElementById('tab-content');
        if (state.activeTab === 'invoices') {
            await this.renderInvoices(content);
        } else {
            await this.renderClients(content);
        }
    },

    // --- CLIENTS ---
    async renderClients(container) {
        container.innerHTML = `
            <div class="card">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <h3>Directorio de Clientes</h3>
                    <div>
                        <input type="file" id="import-clients" accept=".csv" style="display:none">
                        <button class="btn-primary" onclick="document.getElementById('import-clients').click()">
                            <i class="fas fa-file-import"></i> Importar CSV
                        </button>
                    </div>
                </div>
                <table id="clients-table">
                    <thead>
                        <tr><th>Nombre</th><th>Email</th><th>Teléfono</th><th>Dirección</th></tr>
                    </thead>
                    <tbody><tr><td colspan="4">Cargando...</td></tr></tbody>
                </table>
            </div>
        `;

        // Load Data
        await this.loadClients();
        this.updateClientsTable();

        // Bind Import
        document.getElementById('import-clients').onchange = (e) => this.handleClientImport(e);
    },

    async loadClients() {
        try {
            const file = await Storage.readFile('data/ventas/clientes.json');
            if (file) {
                state.clients = JSON.parse(file.content);
            } else {
                state.clients = [];
            }
        } catch (e) {
            console.warn("No clients found", e);
            state.clients = [];
        }
    },

    updateClientsTable() {
        const tbody = document.getElementById('clients-table').querySelector('tbody');
        if (state.clients.length === 0) {
            tbody.innerHTML = '<tr><td colspan="4">No hay clientes registrados. Importe un CSV.</td></tr>';
            return;
        }
        tbody.innerHTML = state.clients.map(c => `
            <tr>
                <td>${c.name || c.nombre || ''}</td>
                <td>${c.email || ''}</td>
                <td>${c.phone || c.telefono || ''}</td>
                <td>${c.address || c.direccion || ''}</td>
            </tr>
        `).join('');
    },

    async handleClientImport(e) {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = async (evt) => {
            try {
                const text = evt.target.result;
                const newClients = CSV.parse(text);

                // Merge or Replace? Requirement says "Import", usually adds.
                // Let's concat
                state.clients = [...state.clients, ...newClients];

                // Save
                await Storage.saveFile('data/ventas/clientes.json', JSON.stringify(state.clients, null, 2));

                Toast.show(`Importados ${newClients.length} clientes`, 'success');
                this.updateClientsTable();
            } catch (err) {
                Toast.show('Error al importar: ' + err.message, 'error');
            }
        };
        reader.readAsText(file);
    },

    // --- INVOICES ---
    async renderInvoices(container) {
        container.innerHTML = `
            <div class="card">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <h3>Facturas de Venta</h3>
                    <button class="btn-primary" id="btn-new-invoice"><i class="fas fa-plus"></i> Nueva Factura</button>
                </div>
                <table id="invoices-table">
                    <thead>
                        <tr><th>ID</th><th>Fecha</th><th>Cliente</th><th>Total</th><th>Estado</th><th>Acciones</th></tr>
                    </thead>
                    <tbody><tr><td colspan="6">Cargando...</td></tr></tbody>
                </table>
            </div>
        `;

        await this.loadInvoices();
        this.updateInvoicesTable();

        document.getElementById('btn-new-invoice').onclick = () => {
            Toast.show('Funcionalidad de Crear Factura: Implementar Formulario aquí.', 'info');
            // TODO: Open Modal with Form
        };
    },

    async loadInvoices() {
        try {
            // Load index
            const file = await Storage.readFile('data/ventas/index.json');
            if (file) {
                state.invoices = JSON.parse(file.content);
            } else {
                state.invoices = [];
            }
        } catch (e) {
            state.invoices = [];
        }
    },

    updateInvoicesTable() {
        const tbody = document.getElementById('invoices-table').querySelector('tbody');
        if (state.invoices.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6">No hay facturas registradas.</td></tr>';
            return;
        }
        tbody.innerHTML = state.invoices.map(inv => `
            <tr>
                <td>${inv.id}</td>
                <td>${inv.date}</td>
                <td>${inv.clientName}</td>
                <td>$ ${inv.total}</td>
                <td><span class="badge">${inv.status}</span></td>
                <td>
                    <button class="btn-sm btn-secondary">Ver</button>
                    ${inv.status === 'Draft' ? '<button class="btn-sm btn-primary">Aprobar</button>' : ''}
                </td>
            </tr>
        `).join('');
    },
};
