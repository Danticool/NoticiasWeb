# 🚀 Guía Rápida de Inicio

## Pasos para ejecutar el proyecto

### 1️⃣ Backend - Terminal 1

```bash
cd backend
npm install
npm start
```

Verás: `Servidor ejecutándose en http://localhost:5000`

### 2️⃣ Frontend - Terminal 2

```bash
cd frontend
npm install
npm run dev
```

Verás: `Local: http://localhost:5173/`

## ✅ Verificación

1. **Abre** `http://localhost:5173` en tu navegador
2. **Deberías ver**:
   - ✓ Una barra de navegación morada
   - ✓ El nombre de tu país detectado automáticamente
   - ✓ Noticias cargando (spinner)
   - ✓ Tarjetas de noticias en grid responsivo

## 🔑 API Keys Requeridas

Ambas APIs ya están configuradas en `.env`:

- **NEWS_API_KEY**: Para obtener noticias
- **GEO_API_KEY**: Para detectar ubicación

Si necesitas reemplazarlas:
1. Edita `backend/.env`
2. Reinicia el servidor

## 📝 Endpoints que Puedes Probar

### En Postman o curl:

```bash
# Obtener ubicación del usuario
POST http://localhost:5000/api/location

# Obtener noticias locales
GET http://localhost:5000/api/news/local?country=CO

# Obtener noticias por categoría
GET http://localhost:5000/api/news/category/deportes

# Buscar noticias
GET http://localhost:5000/api/news/search?q=tecnologia
```

## 🎯 Estructura de Carpetas

```
├── backend/          ← Servidor (Node.js + Express)
│   ├── config/       ← Configuración de APIs
│   ├── controllers/  ← Lógica de endpoints
│   ├── services/     ← Conexiones a APIs externas
│   ├── routes/       ← Definición de rutas
│   └── server.js     ← Archivo principal
│
└── frontend/         ← App web (React + Vite)
    ├── components/   ← Componentes reutilizables
    ├── pages/        ← Páginas (Home, Category)
    ├── services/     ← Llamadas a backend
    ├── styles/       ← Estilos CSS
    └── App.jsx       ← Componente principal
```

## 🐛 Solución de Problemas

### Puerto 5000 ya está en uso
```bash
# Cambia el puerto en backend/.env
PORT=5001
```

### CORS Error
Asegúrate de que:
- Backend está corriendo en `localhost:5000`
- Frontend intenta conectar a `http://localhost:5000/api`
- Revisa la consola del navegador para más detalles

### No aparecen noticias
- Verifica que las API keys en `.env` sean válidas
- Revisa la consola del servidor (backend) para errores
- Abre DevTools (F12) en el navegador para ver errores

## 📚 Archivos Importantes

### Backend
- `server.js` - Punto de entrada, setup de Express y CORS
- `config/apiConfig.js` - URLs y keys de APIs externas
- `services/newsService.js` - Lógica para obtener noticias
- `services/geoService.js` - Lógica para detectar ubicación
- `controllers/` - Maneja las peticiones HTTP

### Frontend
- `App.jsx` - Componente raíz, maneja navegación
- `components/` - Navbar, NewsCard, Loading, Error
- `pages/Home.jsx` - Página de inicio con noticias locales
- `pages/CategoryPage.jsx` - Página de categorías
- `services/newsService.js` - Cliente HTTP para backend
- `services/locationService.js` - Obtiene ubicación del usuario

## 💡 Tips de Desarrollo

1. **Hot Reload**: Ambos servidores recargan automáticamente en cambios
2. **DevTools React**: Instala la extensión React Developer Tools
3. **Network Tab**: En DevTools, mira las peticiones HTTP en la pestaña Network
4. **Console**: Verifica errores en F12 → Console

## 🎉 ¡Listo!

Tu app de noticias está completa y lista para:
- ✅ Detectar ubicación automáticamente
- ✅ Mostrar noticias locales
- ✅ Navegar por categorías
- ✅ Buscar noticias
- ✅ Funcionar en móvil, tablet y desktop

## 🚀 Próximo Paso: Deploy

Cuando estés listo para producción:
- Backend: Heroku, Railway, Render
- Frontend: Vercel, Netlify, GitHub Pages

Consulta el README.md para detalles de deployment.
