# Documentación Técnica - Test App

## Descripción General

Esta es una aplicación web desarrollada con **Next.js 15** que incluye funcionalidades de autenticación, gestión de propiedades inmobiliarias, integración con Google Analytics y automatización con N8N. La aplicación utiliza un stack tecnológico moderno con TypeScript, Tailwind CSS, MongoDB y PostgreSQL.

## Stack Tecnológico

### Frontend
- **Next.js 15.4.7** - Framework de React con App Router
- **React 19.1.0** - Biblioteca de interfaz de usuario
- **TypeScript 5** - Tipado estático
- **Tailwind CSS 4** - Framework de CSS utilitario

### Backend
- **Next.js API Routes** - API endpoints
- **MongoDB** - Base de datos principal (con Mongoose)
- **PostgreSQL** - Base de datos para N8N
- **JWT** - Autenticación con tokens

### Herramientas de Desarrollo
- **ESLint** - Linter de código
- **Docker & Docker Compose** - Contenedores
- **N8N** - Automatización de workflows
- **Google Analytics 4** - Análisis de datos

## Documentación del Proyecto

- **[Configuración de Variables de Entorno](./ENV_SETUP.md)** - Setup completo del archivo .env
- **[Configuración de Google Analytics](./Analitycs.md)** - Setup de GA4
- **[Configuración de N8N](./N8N_SETUP.md)** - Automatización y workflows

## Estructura del Proyecto

```
test-app/
├── docs/                          # Documentación
│   ├── README.md                  # Esta documentación
│   ├── ENV_SETUP.md              # Configuración de variables de entorno
│   ├── Analitycs.md              # Configuración de Google Analytics
│   └── N8N_SETUP.md              # Configuración de N8N
├── src/
│   ├── app/                       # App Router de Next.js
│   │   ├── (admin)/              # Rutas protegidas para administradores
│   │   │   ├── dashboard/        # Panel de administración
│   │   │   └── properties/       # Gestión de propiedades
│   │   ├── (public)/             # Rutas públicas
│   │   │   ├── about/            # Página sobre nosotros
│   │   │   ├── character/        # Páginas de personajes
│   │   │   ├── contact/          # Página de contacto
│   │   │   └── login/            # Página de inicio de sesión
│   │   ├── actions/              # Server Actions
│   │   │   └── auth.ts           # Acciones de autenticación
│   │   ├── api/                  # API Routes
│   │   │   ├── character/        # API de personajes
│   │   │   ├── property/         # API de propiedades
│   │   │   └── common/           # Servicios comunes
│   │   ├── components/           # Componentes reutilizables
│   │   │   ├── admin/            # Componentes de administración
│   │   │   ├── public/           # Componentes públicos
│   │   │   └── EventButton/      # Botón para eventos de GA
│   │   ├── lib/                  # Utilidades y configuración
│   │   │   ├── mongodb.ts        # Conexión a MongoDB
│   │   │   ├── session.ts        # Gestión de sesiones JWT
│   │   │   └── dal.ts            # Data Access Layer
│   │   └── types/                # Definiciones de TypeScript
│   │       ├── auth.ts           # Tipos de autenticación
│   │       └── character.ts      # Tipos de personajes
├── examples/                      # Datos de ejemplo
│   └── db/                       # Archivos JSON de ejemplo
├── n8n/                          # Configuración de N8N
├── n8n-workflows/                # Workflows de automatización
├── mongo/                        # Datos de MongoDB (local)
├── postgres/                     # Datos de PostgreSQL (local)
├── docker-compose.yml            # Configuración de contenedores
└── package.json                  # Dependencias del proyecto
```

## Configuración del Entorno

### Variables de Entorno Requeridas

Reviza el archivo [Configuración de Variables de Entorno](./ENV_SETUP.md)

### Instalación y Configuración

1. **Clonar el repositorio**:
   ```bash
   git clone git@github.com:PonceGL/next-15-backend-for-your-frontend.git test-app
   cd test-app
   ```

2. **Instalar dependencias**:
   ```bash
   yarn install
   ```

3. **Configurar variables de entorno**:
   ```bash
   cp .env.example .env
   # Editar .env con tus valores reales
   ```

4. **Iniciar servicios con Docker**:
   ```bash
   docker-compose up -d
   ```

5. **Ejecutar la aplicación**:
   ```bash
   yarn dev
   ```

6. **Acceder a la aplicación**:
   - Aplicación principal: http://localhost:3000
   - N8N: http://localhost:5678

## Funcionalidades Principales

### 1. Autenticación y Autorización
- Sistema de login con JWT
- Roles de usuario (admin, employe)
- Sesiones seguras con cookies HTTP-only
- Protección de rutas administrativas

### 2. Gestión de Propiedades
- CRUD completo de propiedades inmobiliarias
- Integración con APIs externas
- Gestión de imágenes y galerías

### 3. Google Analytics
- Seguimiento automático de páginas
- Eventos personalizados
- Integración con GA4

### 4. Automatización con N8N
- **Workflows automatizados** para respuestas de formularios
- **Análisis inteligente** de mensajes con Google Gemini
- **Envío automático** de correos personalizados
- **Integración con MongoDB** para almacenamiento de contactos
- **Webhook endpoints** para integración con la aplicación

## APIs Disponibles

### Autenticación
- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/logout` - Cerrar sesión
- `POST /api/auth/signup` - Registro de usuarios

### Personajes
- `GET /api/character` - Listar personajes
- `GET /api/character/[id]` - Obtener personaje por ID

### Propiedades
- `GET /api/property` - Listar propiedades
- `POST /api/property` - Crear propiedad
- `PUT /api/property/[id]` - Actualizar propiedad
- `DELETE /api/property/[id]` - Eliminar propiedad

### N8N Webhooks
- `POST http://localhost:5678/webhook/contact` - Envío de formularios de contacto
  - **Datos esperados**: `{ name, email, message }`
  - **Funcionalidad**: Análisis automático con IA y respuesta por email

## Desarrollo

### Scripts Disponibles

```bash
# Desarrollo
yarn dev          # Iniciar servidor de desarrollo
yarn build        # Construir para producción
yarn start        # Iniciar servidor de producción
yarn lint         # Ejecutar linter

# Docker
docker-compose up -d    # Iniciar servicios
docker-compose down     # Detener servicios
docker-compose logs     # Ver logs
```

### Estructura de Componentes

Los componentes están organizados por funcionalidad:

- **`/admin`** - Componentes para el panel de administración
- **`/public`** - Componentes para páginas públicas
- **`/EventButton`** - Componente para eventos de Google Analytics

### Convenciones de Código

- **TypeScript**: Tipado estricto habilitado
- **ESLint**: Configuración de Next.js
- **Tailwind CSS**: Clases utilitarias
- **Server Components**: Por defecto, Client Components cuando sea necesario

## Despliegue

### Variables de Entorno de Producción

Asegúrate de configurar las siguientes variables en tu plataforma de despliegue:

- `NEXT_PUBLIC_GA_ID`
- `MONGODB_URI`
- `SESSION_SECRET`
- `POSTGRES_*` (si usas N8N en producción)

### Consideraciones de Seguridad

- Las variables `SESSION_SECRET` deben ser únicas y seguras
- Usa HTTPS en producción
- Configura CORS apropiadamente
- Valida todas las entradas de usuario

## Troubleshooting

### Problemas Comunes

1. **Error de conexión a MongoDB**:
   - Verifica que Docker esté ejecutándose
   - Revisa la variable `MONGODB_URI`

2. **Google Analytics no funciona**:
   - Verifica `NEXT_PUBLIC_GA_ID`
   - Consulta la documentación en `docs/Analitycs.md`

3. **Error de autenticación**:
   - Verifica `SESSION_SECRET`
   - Revisa la configuración de cookies

4. **N8N no funciona**:
   - Verifica que N8N esté ejecutándose: `docker-compose ps`
   - Revisa las credenciales de SMTP y Gemini
   - Consulta [docs/N8N_SETUP.md](./N8N_SETUP.md)

### Logs y Debugging

```bash
# Ver logs de Docker
docker-compose logs -f

# Ver logs de la aplicación
yarn dev

# Verificar estado de servicios
docker-compose ps
```

## Contribución

1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -m 'feat: add nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

