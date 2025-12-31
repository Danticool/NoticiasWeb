# NoticiasWeb - Aplicación de Noticias

Este proyecto es una aplicación web moderna de noticias que detecta automáticamente tu ubicación y te muestra noticias relevantes de tu país.

## 🚀 Características

- **Detección automática de ubicación**: Detecta tu país mediante tu IP
- **Noticias locales**: Obtiene noticias de tu país automáticamente
- **Múltiples categorías**: Deportes, Farándula, Tecnología, Economía, etc.
- **Búsqueda de noticias**: Busca noticias por término
- **Interfaz moderna y responsiva**: Diseño limpio adaptable a todos los dispositivos
- **Arquitectura modular**: Código organizado en capas para fácil mantenimiento

## 📁 Estructura del Proyecto

```
NoticiasWeb/
├── backend/                    # Servidor Node.js + Express
│   ├── src/
│   │   ├── server.js          # Archivo principal del servidor
│   │   ├── config/
│   │   │   └── apiConfig.js   # Configuración de APIs externas
│   │   ├── controllers/       # Controladores (lógica de negocio)
│   │   │   ├── newsController.js
│   │   │   └── locationController.js
│   │   ├── services/          # Servicios (conexión a APIs)
│   │   │   ├── newsService.js
│   │   │   └── geoService.js
│   │   └── routes/            # Rutas de la API
│   │       ├── newsRoutes.js
│   │       └── locationRoutes.js
│   ├── .env                   # Variables de entorno
│   ├── .env.example           # Ejemplo de variables
│   └── package.json
│
└── frontend/                   # Aplicación React + Vite
    ├── src/
    │   ├── App.jsx            # Componente principal
    │   ├── App.css            # Estilos globales
    │   ├── config/
    │   │   └── apiConfig.js   # Configuración de API
    │   ├── components/        # Componentes reutilizables
    │   │   ├── Navbar.jsx
    │   │   ├── NewsCard.jsx
    │   │   ├── LoadingSpinner.jsx
    │   │   └── ErrorMessage.jsx
    │   ├── pages/            # Páginas principales
    │   │   ├── Home.jsx
    │   │   └── CategoryPage.jsx
    │   ├── services/         # Servicios HTTP
    │   │   ├── newsService.js
    │   │   └── locationService.js
    │   ├── styles/          # Estilos CSS
    │   │   ├── Navbar.css
    │   │   ├── NewsCard.css
    │   │   ├── LoadingSpinner.css
    │   │   ├── ErrorMessage.css
    │   │   ├── Home.css
    │   │   └── CategoryPage.css
    │   └── index.css
    ├── index.html
    ├── .env.example
    └── package.json
```

## 🔧 Requisitos

- Node.js 16+ 
- npm o yarn
- API Keys:
  - [NewsAPI](https://newsapi.org) - Para obtener noticias
  - [IPGeolocation](https://ipgeolocation.io) - Para detectar ubicación

## 📦 Instalación

### Backend

1. Navega a la carpeta backend:
```bash
cd backend
```

2. Instala las dependencias:
```bash
npm install
```

3. Configura las variables de entorno:
   - Copia `.env.example` a `.env`
   - Rellena tus API keys:
   ```
   PORT=5000
   NEWS_API_KEY=tu_api_key
   GEO_API_KEY=tu_geo_api_key
   NODE_ENV=development
   ```

4. Inicia el servidor:
```bash
npm start
```

El servidor estará disponible en `http://localhost:5000`

### Frontend

1. En otra terminal, navega a la carpeta frontend:
```bash
cd frontend
```

2. Instala las dependencias:
```bash
npm install
```

3. (Opcional) Configura la URL de la API en `.env`:
```
VITE_API_BASE_URL=http://localhost:5000/api
```

4. Inicia el servidor de desarrollo:
```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

## 🔌 Endpoints de la API

### Ubicación
- **POST** `/api/location` - Obtiene la ubicación del usuario por IP

### Noticias
- **GET** `/api/news/local?country=CO&pageSize=20` - Obtiene noticias locales
- **GET** `/api/news/category/:category?language=es&pageSize=20` - Obtiene noticias por categoría
- **GET** `/api/news/search?q=termo&language=es&pageSize=20` - Busca noticias

### Categorías disponibles:
- `nacionales` - Noticias generales
- `internacionales` - Noticias generales (sin país específico)
- `deportes` - Sports
- `farándula` - Entertainment
- `tecnología` - Technology
- `economía` - Business
- `ciencia` - Science

## 🎨 Componentes Principales

### Frontend
- **Navbar**: Barra de navegación con enlaces a categorías
- **Home**: Página de inicio con noticias locales
- **CategoryPage**: Página de categorías específicas
- **NewsCard**: Tarjeta individual de noticia
- **LoadingSpinner**: Indicador de carga
- **ErrorMessage**: Mensaje de error con opción de reintentar

### Backend
- **newsService**: Maneja conexiones a NewsAPI
- **geoService**: Detecta ubicación por IP
- **newsController**: Lógica para endpoints de noticias
- **locationController**: Lógica para detectar ubicación

## 🔒 Seguridad

- CORS habilitado para comunicación frontend-backend
- Manejo de errores robusto
- Variables de entorno para almacenar API keys
- Fallback a Colombia si la geolocalización falla

## 📱 Responsividad

La aplicación es totalmente responsiva y se adapta a:
- Dispositivos móviles (320px+)
- Tablets (768px+)
- Desktops (1024px+)

## 🚀 Deployment

### Backend (Heroku, Railway, Render)
```bash
npm start
```

### Frontend (Vercel, Netlify)
```bash
npm run build
```

## 🛠️ Tecnologías Utilizadas

**Backend:**
- Node.js
- Express.js
- Axios
- CORS
- dotenv

**Frontend:**
- React 19
- Vite
- Axios
- CSS3

## 📝 Comentarios de Código

Todo el código incluye comentarios breves explicando:
- Propósito de funciones
- Parámetros y retornos
- Lógica importante

## 💡 Próximas Mejoras

- [ ] Sistema de favoritos
- [ ] Filtro por fecha
- [ ] Tema oscuro
- [ ] Notificaciones push
- [ ] Historial de búsquedas
- [ ] Sharing en redes sociales

## 📄 Licencia

MIT - Libre para usar y modificar

## 👨‍💻 Autor

Generado automáticamente para proyecto NoticiasWeb

---

**¿Necesitas ayuda?** Revisa los comentarios en el código o consulta la documentación oficial de [NewsAPI](https://newsapi.org) y [IPGeolocation](https://ipgeolocation.io)
