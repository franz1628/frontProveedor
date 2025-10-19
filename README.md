# Frontend - Sistema GAPSI

Frontend de la aplicación de gestión de proveedores desarrollado con Next.js 15 y Material-UI.

## 🛠️ Tecnologías

- **Next.js 15** con Turbopack para desarrollo rápido
- **TypeScript** para tipado estático
- **Material-UI (MUI)** para componentes de interfaz
- **Axios** para comunicación con API GraphQL
- **React 19** con hooks modernos
- **SweetAlert2** para notificaciones elegantes

## 📦 Estructura del Proyecto

```
src/
├── app/                    # App Router de Next.js 13+
│   ├── globals.css        # Estilos globales
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx          # Página principal
│   ├── home/             # Página de inicio
│   └── proveedor/        # Módulo de proveedores
├── components/           # Componentes reutilizables
│   ├── layout/          # Componentes de layout
│   └── ui/              # Componentes de interfaz
│       ├── Header.tsx   # Header de navegación
│       └── Modal.tsx    # Modal reutilizable
├── features/            # Características por módulo
│   ├── home/           # Módulo de inicio
│   └── proveedor/      # Módulo de proveedores
│       ├── components/ # Componentes específicos
│       └── services/   # Servicios API
├── types/              # Definiciones TypeScript
├── utils/              # Utilidades y configuraciones
└── config/             # Configuraciones
```

## 🚀 Instalación y Desarrollo

### Prerrequisitos
- Node.js 18+
- npm o yarn
- Backend GraphQL ejecutándose en puerto 4000

### Instalación
```bash
# Instalar dependencias
npm install

# Desarrollo con Turbopack (recomendado)
npm run dev

# Desarrollo normal
npm run dev --no-turbopack
```

### Scripts Disponibles
```bash
npm run dev        # Servidor de desarrollo con Turbopack
npm run build      # Build de producción
npm start          # Servidor de producción
npm run lint       # Linter ESLint
```

## 🎯 Características Implementadas

### ✅ Gestión de Proveedores
- **Lista de proveedores** con tabla paginada
- **Agregar proveedores** mediante modal
- **Validación de formularios** en tiempo real
- **Interfaz responsive** con Material-UI

### 🎨 Interfaz de Usuario
- **Header de navegación** con branding
- **Páginas modulares** con App Router
- **Componentes reutilizables** con TypeScript
- **Tema personalizado** con Material-UI
- **Alertas y notificaciones** con SweetAlert2

### 🔌 Integración API
- **Cliente GraphQL** con Axios
- **Manejo de errores** centralizado
- **Tipado de respuestas** con TypeScript
- **Estado reactivo** con React hooks

## 🧩 Componentes Principales

### Header (`components/ui/Header.tsx`)
Navegación principal de la aplicación con links y branding.

### ListProveedor (`features/proveedor/components/list.tsx`)
Tabla paginada para mostrar proveedores con:
- Paginación automática
- Diseño responsive
- Estilos Material-UI

### Modal de Proveedor
Formulario para crear nuevos proveedores con:
- Validación de campos
- Estados de carga
- Manejo de errores

## 🔧 Configuración

### Next.js (`next.config.ts`)
```typescript
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  experimental: {
    turbo: {
      // Configuraciones de Turbopack
    }
  }
};

export default nextConfig;
```

### TypeScript (`tsconfig.json`)
Configuración optimizada para Next.js con:
- Paths absolutos (`@/`)
- Strict mode habilitado
- Resolución de módulos moderna

### ESLint (`eslint.config.mjs`)
Configuración con reglas de Next.js y mejores prácticas.

## 🌐 API Integration

### Conexión GraphQL
```typescript
// utils/axiosInstance.js
const api = axios.create({
  baseURL: 'http://localhost:4000/graphql',
  headers: {
    'Content-Type': 'application/json'
  }
});
```

### Servicios API
Ubicados en `features/proveedor/services/`:
- `proveedor.api.ts` - CRUD de proveedores
- `version.api.ts` - Información de versión

## 🎨 Estilos y Tema

### Material-UI Theme
Tema personalizado definido en `src/theme.js` con:
- Paleta de colores corporativa
- Tipografía optimizada
- Componentes personalizados

### CSS Global
Estilos base en `app/globals.css` con:
- Reset de estilos
- Variables CSS personalizadas
- Estilos responsive


## � Solución de Problemas

### Puerto ocupado
```bash
# Cambiar puerto de desarrollo
npm run dev -- -p 3001
```

### Problemas de caché
```bash
# Limpiar caché de Next.js
rm -rf .next
npm run dev
```

### Errores de TypeScript
```bash
# Verificar tipado
npm run type-check
```

## 📱 Responsive Design

La aplicación está optimizada para:
- 📱 **Móviles** (320px+)
- 📱 **Tablets** (768px+)  
- 💻 **Desktop** (1024px+)
- 🖥️ **Large Desktop** (1440px+)