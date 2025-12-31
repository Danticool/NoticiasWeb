// Servicio para obtener noticias de NewsAPI
const axios = require('axios');
const { NEWS_API_BASE_URL, NEWS_API_KEY, CATEGORY_MAPPING } = require('../config/apiConfig');

/**
 * Obtiene noticias locales para un país específico
 * @param {string} countryCode - Código ISO del país (ej: 'CO', 'US')
 * @param {number} pageSize - Cantidad de noticias a retornar (default: 20)
 * @returns {Promise<{articles: Array, totalResults: number}>}
 */
const getLocalNews = async (countryCode = 'US', pageSize = 20) => {
  try {
    console.log(`📡 Buscando noticias para país: ${countryCode}`);
    
    const response = await axios.get(`${NEWS_API_BASE_URL}/top-headlines`, {
      params: {
        country: countryCode.toLowerCase(),
        pageSize: pageSize,
        apiKey: NEWS_API_KEY
      },
      timeout: 10000
    });

    const articles = response.data.articles || [];
    console.log(`✅ Noticias encontradas: ${articles.length}`);
    
    if (articles.length === 0) {
      console.log('⚠️ NewsAPI retornó 0 artículos. Intenta con un país diferente o verifica la API key');
    }

    return {
      articles: articles,
      totalResults: response.data.totalResults || 0,
      status: response.data.status
    };
  } catch (error) {
    console.error('❌ Error al obtener noticias locales:');
    console.error('   Status:', error.response?.status);
    console.error('   Mensaje:', error.response?.data?.message || error.message);
    console.error('   Código:', error.response?.data?.code);
    
    // Si es error 401, la API key es inválida
    if (error.response?.status === 401) {
      console.error('⚠️ API KEY INVÁLIDA O EXPIRADA. Verifica backend/.env');
    }
    
    throw new Error('No se pudieron obtener las noticias locales');
  }
};

/**
 * Obtiene noticias internacionales por categoría
 * @param {string} category - Categoría de noticias (sports, entertainment, technology, business, science)
 * @param {string} language - Idioma (default: 'es' para español)
 * @param {number} pageSize - Cantidad de noticias a retornar (default: 20)
 * @returns {Promise<{articles: Array, totalResults: number}>}
 */
const getNewsByCategory = async (category = 'general', language = 'es', pageSize = 20) => {
  try {
    // Mapear categoría local a categoría de NewsAPI si es necesario
    const mappedCategory = CATEGORY_MAPPING[category] || category;

    console.log(`📡 Buscando noticias de categoría: ${mappedCategory}, idioma: ${language}`);

    // Para categorías sin país específico, NO incluir language que causa conflicto
    // NewsAPI funciona mejor sin language cuando se usan categorías
    const params = {
      category: mappedCategory,
      pageSize: pageSize,
      apiKey: NEWS_API_KEY
    };

    const response = await axios.get(`${NEWS_API_BASE_URL}/top-headlines`, {
      params: params,
      timeout: 10000
    });

    const articles = response.data.articles || [];
    console.log(`✅ Noticias encontradas: ${articles.length}`);
    
    if (articles.length === 0) {
      console.log('⚠️ NewsAPI retornó 0 artículos para esta categoría');
    }

    return {
      articles: articles,
      totalResults: response.data.totalResults || 0,
      status: response.data.status
    };
  } catch (error) {
    console.error('❌ Error al obtener noticias por categoría:');
    console.error('   Status:', error.response?.status);
    console.error('   Mensaje:', error.response?.data?.message || error.message);
    
    if (error.response?.status === 401) {
      console.error('⚠️ API KEY INVÁLIDA O EXPIRADA. Verifica backend/.env');
    }
    
    throw new Error(`No se pudieron obtener noticias de la categoría: ${category}`);
  }
};

/**
 * Busca noticias por keyword
 * @param {string} q - Término de búsqueda
 * @param {string} language - Idioma (default: 'es')
 * @param {number} pageSize - Cantidad de noticias (default: 20)
 * @returns {Promise<{articles: Array, totalResults: number}>}
 */
const searchNews = async (q, language = 'es', pageSize = 20) => {
  try {
    console.log(`📡 Buscando noticias con término: ${q}`);

    const response = await axios.get(`${NEWS_API_BASE_URL}/everything`, {
      params: {
        q: q,
        language: language,
        pageSize: pageSize,
        sortBy: 'publishedAt',
        apiKey: NEWS_API_KEY
      },
      timeout: 10000
    });

    const articles = response.data.articles || [];
    console.log(`✅ Noticias encontradas: ${articles.length}`);
    
    if (articles.length === 0) {
      console.log('⚠️ No se encontraron noticias para este término de búsqueda');
    }

    return {
      articles: articles,
      totalResults: response.data.totalResults || 0,
      status: response.data.status
    };
  } catch (error) {
    console.error('❌ Error al buscar noticias:');
    console.error('   Status:', error.response?.status);
    console.error('   Mensaje:', error.response?.data?.message || error.message);
    
    if (error.response?.status === 401) {
      console.error('⚠️ API KEY INVÁLIDA O EXPIRADA. Verifica backend/.env');
    }
    
    throw new Error('No se pudieron buscar las noticias');
  }
};

module.exports = {
  getLocalNews,
  getNewsByCategory,
  searchNews
};
