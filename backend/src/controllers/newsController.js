// Controlador para endpoints de noticias
const { getLocalNews, getNewsByCategory, searchNews } = require('../services/newsService');

/**
 * Obtiene noticias locales por código de país
 * GET /api/news/local?country=CO&pageSize=20
 */
const getLocalNewsController = async (req, res) => {
  try {
    const { country = 'CO', pageSize = 20 } = req.query;

    console.log(`  📍 País: ${country}, Tamaño: ${pageSize}`);

    const newsData = await getLocalNews(country, parseInt(pageSize));

    console.log(`  ✓ Respuesta: ${newsData.articles.length} artículos`);

    res.json({
      success: true,
      data: newsData
    });
  } catch (error) {
    console.error('  ✗ Error en getLocalNewsController:', error.message);
    res.status(500).json({
      success: false,
      error: error.message || 'Error al obtener noticias locales'
    });
  }
};

/**
 * Obtiene noticias por categoría
 * GET /api/news/category/:category?language=es&pageSize=20
 */
const getNewsByCategoryController = async (req, res) => {
  try {
    const { category } = req.params;
    const { language = 'es', pageSize = 20 } = req.query;

    if (!category) {
      return res.status(400).json({
        success: false,
        error: 'Categoría no proporcionada'
      });
    }

    console.log(`  📂 Categoría: ${category}, Idioma: ${language}`);

    const newsData = await getNewsByCategory(category, language, parseInt(pageSize));

    console.log(`  ✓ Respuesta: ${newsData.articles.length} artículos`);

    res.json({
      success: true,
      data: newsData
    });
  } catch (error) {
    console.error('  ✗ Error en getNewsByCategoryController:', error.message);
    res.status(500).json({
      success: false,
      error: error.message || 'Error al obtener noticias'
    });
  }
};

/**
 * Busca noticias por término
 * GET /api/news/search?q=termo&language=es&pageSize=20
 */
const searchNewsController = async (req, res) => {
  try {
    const { q, language = 'es', pageSize = 20 } = req.query;

    if (!q) {
      return res.status(400).json({
        success: false,
        error: 'Término de búsqueda no proporcionado'
      });
    }

    console.log(`  🔍 Búsqueda: ${q}, Idioma: ${language}`);

    const newsData = await searchNews(q, language, parseInt(pageSize));

    console.log(`  ✓ Respuesta: ${newsData.articles.length} artículos`);

    res.json({
      success: true,
      data: newsData
    });
  } catch (error) {
    console.error('  ✗ Error en searchNewsController:', error.message);
    res.status(500).json({
      success: false,
      error: error.message || 'Error al buscar noticias'
    });
  }
};

module.exports = {
  getLocalNewsController,
  getNewsByCategoryController,
  searchNewsController
};
