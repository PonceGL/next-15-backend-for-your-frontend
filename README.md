# Test App - Aplicación Next.js

Una aplicación web moderna desarrollada con Next.js 15 que incluye autenticación, gestión de propiedades, Google Analytics y automatización con N8N.

## 🚀 Inicio Rápido

### Prerrequisitos

- [Node.js 18+](https://nodejs.org/es/) 
- [Yarn](https://classic.yarnpkg.com/lang/en/docs/install/#mac-stable) o npm
- [Docker y Docker Compose](https://www.docker.com/)

### Instalación

1. **Clonar el repositorio**:
   ```bash
   git clone git@github.com:PonceGL/next-15-backend-for-your-frontend.git test-app
   cd test-app
   ```

2. **Configurar variables de entorno**:
   ```bash
   # Crear archivo .env con las variables necesarias
   # Ver sección **Variables de Entorno** más abajo
   ```

3. **Instalar dependencias**:
   ```bash
   yarn install
   ```

4. **Iniciar servicios**:
   ```bash
   # Iniciar MongoDB, PostgreSQL y N8N
   docker-compose up -d
   ```

5. **Ejecutar la aplicación**:
   ```bash
   yarn dev
   ```

6. **Acceder a la aplicación**:
   - Aplicación: http://localhost:3000
   - N8N: http://localhost:5678

## 📋 Variables de Entorno Requeridas

Reviza el archivo [Configuración de Variables de Entorno](./docs/ENV_SETUP.md)

## 📚 Documentación

- **[Documentación Técnica Completa](/docs/README.md)** - Guía detallada del proyecto
- **[Configuración de Variables de Entorno](/docs/ENV_SETUP.md)** - Setup completo del archivo .env
- **[Configuración de Google Analytics](/docs/Analitycs.md)** - Setup de GA4
- **[Configuración de N8N](/docs/N8N_SETUP.md)** - Automatización y workflows

## 🛠️ Scripts Disponibles

```bash
yarn dev          # Servidor de desarrollo
yarn build        # Construir para producción  
yarn start        # Servidor de producción
yarn lint         # Ejecutar linter
```

## 🏗️ Stack Tecnológico

- **Next.js 15** - Framework de React
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Estilos
- **MongoDB** - Base de datos principal
- **PostgreSQL** - Base de datos para N8N
- **Google Analytics 4** - Análisis
- **N8N** - Automatización
- **Docker** - Contenedores

## 🔧 Funcionalidades

- ✅ Autenticación con JWT
- ✅ Gestión de propiedades inmobiliarias
- ✅ Google Analytics integrado
- ✅ Panel de administración
- ✅ APIs RESTful
- ✅ **Automatización con N8N** - Respuestas automáticas con IA
- ✅ **Workflow de formularios** - Análisis inteligente de mensajes
- ✅ Responsive design

## 🐛 Troubleshooting

### Error: "Por favor, define la variable de entorno MONGODB_URI"
- Verifica que el archivo `.env` existe y contiene `MONGODB_URI`

### Google Analytics no funciona
- Verifica que `NEXT_PUBLIC_GA_ID` esté configurado correctamente
- Consulta [docs/Analitycs.md](/docs/Analitycs.md)

### Error de conexión a base de datos
- Asegúrate de que Docker esté ejecutándose: `docker-compose up -d`
- Verifica que los servicios estén activos: `docker-compose ps`