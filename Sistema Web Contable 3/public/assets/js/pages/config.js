import { Storage } from '../storageMode.js';
import { Toast } from '../ui/toast.js';

export default {
    async render(container) {
        const currentMode = Storage.getMode();

        container.innerHTML = `
            <div class="card">
                <h3>Configuración del Sistema</h3>
                <div class="form-group" style="margin-top: 1rem;">
                    <label>Modo de Almacenamiento (Persistencia)</label>
                    <select id="storage-mode" class="input-glass" style="margin-top: 0.5rem; background: rgba(0,0,0,0.3);">
                        <option value="supabase" ${currentMode === 'supabase' ? 'selected' : ''}>Supabase Storage (Recomendado)</option>
                        <option value="github" ${currentMode === 'github' ? 'selected' : ''}>GitHub Repository Data</option>
                    </select>
                    <p style="font-size: 0.8rem; opacity: 0.7; margin-top: 0.5rem;">
                        Nota: Asegúrese de haber configurado las variables de entorno correspondientes en Netlify.
                        <br>
                        <strong>Supabase:</strong> SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, SUPABASE_BUCKET
                        <br>
                        <strong>GitHub:</strong> GITHUB_TOKEN, GITHUB_OWNER, GITHUB_REPO, DATA_PATH
                    </p>
                </div>
                <button id="save-config" class="btn-primary" style="margin-top: 1rem;">Guardar Configuración</button>
            </div>

            <div class="card">
                <h3>Gestión de Usuarios</h3>
                <p>El usuario actual es <strong>admin</strong>. Para cambiar la contraseña, edite el archivo /data/config/auth.json (o implemente la función de cambio).</p>
            </div>
        `;

        document.getElementById('save-config').addEventListener('click', () => {
            const newMode = document.getElementById('storage-mode').value;
            Storage.setMode(newMode);
            Toast.show('Modo de almacenamiento actualizado. Recargando...', 'success');
            setTimeout(() => window.location.reload(), 1500);
        });
    }
};
