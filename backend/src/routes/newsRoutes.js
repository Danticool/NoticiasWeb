// Rutas de noticias
const express = require('express');
const router = express.Router();
const {
  getLocalNewsController,
  getNewsByCategoryController,
  searchNewsController
} = require('../controllers/newsController');

/**
 * GET /api/news/local?country=CO&pageSize=20
 * Obtiene noticias locales por país
 */
router.get('/local', getLocalNewsController);

/**
 * GET /api/news/category/:category?language=es&pageSize=20
 * Obtiene noticias por categoría
 */
router.get('/category/:category', getNewsByCategoryController);

/**
 * GET /api/news/search?q=termino&language=es&pageSize=20
 * Busca noticias por término
 */
router.get('/search', searchNewsController);

module.exports = router;
