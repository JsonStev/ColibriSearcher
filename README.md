# Portal de Clientes

Portal web interno para la gestión centralizada de proyectos, facturas y soporte técnico. Permite a los clientes hacer seguimiento en tiempo real del estado de sus servicios desde un solo lugar.

---

## Stack tecnológico

| Capa | Tecnología |
|------|-----------|
| Frontend | React + TypeScript |
| Bundler | Vite |
| Estilos | Tailwind CSS |
| Routing | React Router |
| Iconos | Lucide React |
| Linting | ESLint + typescript-eslint |

---

## Estructura del proyecto

```
portal-clientes/
├── public/                 # Archivos estáticos
├── src/
│   ├── assets/             # Imágenes y recursos
│   ├── components/
│   │   └── ui/             # Componentes reutilizables
│   ├── data/               # Mock data y constantes
│   ├── layouts/
│   │   └── DashboardLayout.tsx   # Layout principal con sidebar
│   ├── lib/                # Utilidades y helpers
│   ├── pages/
│   │   ├── Login.tsx       # Pantalla de inicio de sesión
│   │   ├── Dashboard.tsx   # Resumen general
│   │   ├── Projects.tsx    # Listado de proyectos
│   │   ├── Invoices.tsx    # Historial de facturas
│   │   └── Tickets.tsx     # Soporte y tickets
│   ├── App.tsx             # Definición de rutas
│   └── main.tsx            # Punto de entrada
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Rutas de la aplicación

| Ruta | Página | Descripción |
|------|--------|-------------|
| `/login` | Login | Autenticación de usuarios |
| `/dashboard` | Dashboard | Métricas y resumen |
| `/proyectos` | Projects | Estado de proyectos activos |
| `/facturas` | Invoices | Historial de facturación |
| `/tickets` | Tickets | Gestión de soporte |

---

## Requisitos previos

- **Node.js**
- **npm**

---

## Instalación y uso

### 1. Clonar el repositorio

```bash
git clone <url-del-repositorio>
cd portal-clientes
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Levantar en desarrollo

```bash
npm run dev
```

El servidor estará disponible en `http://localhost:5173`.
