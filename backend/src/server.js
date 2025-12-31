// Importar dependencias
require('dotenv').config();
const express = require('express');
const cors = require('cors');

// Importar rutas
const newsRoutes = require('./routes/newsRoutes');
const locationRoutes = require('./routes/locationRoutes');

// Inicializar aplicación Express
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Middleware de logging
app.use((req, res, next) => {
  console.log(`\n🔵 ${req.method} ${req.path}`);
  next();
});

// Rutas
app.use('/api/location', locationRoutes);
app.use('/api/news', newsRoutes);

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({ message: 'Backend de Noticias funcionando' });
});

// Manejo de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`\n✅ Servidor ejecutándose en http://localhost:${PORT}`);
  console.log(`📚 API Base: http://localhost:${PORT}/api`);
  console.log(`NEWS_API_KEY: ${process.env.NEWS_API_KEY ? '✓ Configurada' : '✗ NO CONFIGURADA'}`);
  console.log(`GEO_API_KEY: ${process.env.GEO_API_KEY ? '✓ Configurada' : '✗ NO CONFIGURADA'}`);
  console.log('\n');
});
