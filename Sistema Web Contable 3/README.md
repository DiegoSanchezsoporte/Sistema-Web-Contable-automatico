# ContaFolder Web

Sistema contable web con persistencia basada en archivos (JSON/CSV) y arquitectura Serverless.

## Tecnologías

- **Frontend**: HTML5, CSS3 (Vanilla + Glassmorphism), JavaScript (ES Modules).
- **Backend**: Netlify Functions (TypeScript).
- **Almacenamiento**: Configurable (Supabase Storage o GitHub Repository).

## Configuración y Despliegue

### 1. Requisitos Previos

- Cuenta en [Netlify](https://netlify.com).
- Cuenta en [Supabase](https://supabase.com) (para modo Storage) O [GitHub](https://github.com) (para modo Repo).

### 2. Variables de Entorno (Netlify)

Configure las siguientes variables en Netlify (Site Settings > Build & deploy > Environment variables):

#### Generales
- `JWT_SECRET`: Cadena aleatoria segura para firmar tokens.

#### Modo Supabase Storage (Recomendado)
- `STORAGE_MODE`: `supabase`
- `SUPABASE_URL`: Su URL de proyecto (https://xyz.supabase.co)
- `SUPABASE_SERVICE_ROLE_KEY`: Su Service Role Key (Server-side, segura).
- `SUPABASE_BUCKET`: Nombre del bucket (ej. `conta-data`). *Debe crear este bucket en Supabase y hacerlo público o privado según necesidad (el backend usa service role así que accede igual).*

#### Modo GitHub Repository
- `STORAGE_MODE`: `github`
- `GITHUB_TOKEN`: Personal Access Token con permisos de lectura/escritura al repositorio (`repo` scope).
- `GITHUB_OWNER`: Usuario/Org dueño del repo.
- `GITHUB_REPO`: Nombre del repositorio.
- `DATA_PATH`: Carpeta raíz para datos (ej. `data`).

### 3. Instalación Local

```bash
npm install
npm run dev
```
(Requiere Netlify CLI instalado globalmente).

### 4. Uso

1. Acceda a la URL desplegada.
2. Inicie sesión con:
   - **Usuario**: `admin`
   - **Contraseña**: `1234567`
3. Vaya a **Configuración** si desea cambiar el modo de almacenamiento en tiempo de ejecución (requiere que ambas configuraciones de backend existan si cambia).

## Estructura de Datos

Los datos se guardan como archivos JSON en la ruta configurada:

- `/data/ventas/`
- `/data/compras/`
- `/data/balances/`
- `/data/config/`

## Importación de Archivos

El sistema permite importar CSV en los módulos de Ventas y Compras, así como subir balances en CSV/XLSX.
