import axios from 'axios';
import API_BASE_URL from '../config/apiConfig';

/**
 * Servicio para llamadas a endpoints de noticias
 */
const newsService = {
  /**
   * Obtiene noticias locales por país
   * @param {string} country - Código del país (ej: CO, US)
   * @param {number} pageSize - Cantidad de noticias
   * @returns {Promise<{articles: Array, totalResults: number}>}
   */
  getLocalNews: async (country = 'CO', pageSize = 20) => {
    try {
      console.log(`📡 GET ${API_BASE_URL}/news/local?country=${country}&pageSize=${pageSize}`);
      
      const response = await axios.get(`${API_BASE_URL}/news/local`, {
        params: { country, pageSize }
      });
      
      console.log(`✅ Response:`, response.data);
      
      return response.data.data;
    } catch (error) {
      console.error('❌ Error al obtener noticias locales:', error.response?.data || error.message);
      throw error;
    }
  },

  /**
   * Obtiene noticias por categoría
   * @param {string} category - Categoría de noticias
   * @param {string} language - Idioma (default: es)
   * @param {number} pageSize - Cantidad de noticias
   * @returns {Promise<{articles: Array, totalResults: number}>}
   */
  getNewsByCategory: async (category, language = 'es', pageSize = 20) => {
    try {
      console.log(`📡 GET ${API_BASE_URL}/news/category/${category}?language=${language}`);
      
      const response = await axios.get(`${API_BASE_URL}/news/category/${category}`, {
        params: { language, pageSize }
      });
      
      console.log(`✅ Response:`, response.data);
      
      return response.data.data;
    } catch (error) {
      console.error('❌ Error al obtener noticias por categoría:', error.response?.data || error.message);
      throw error;
    }
  },

  /**
   * Busca noticias por término
   * @param {string} q - Término de búsqueda
   * @param {string} language - Idioma (default: es)
   * @param {number} pageSize - Cantidad de noticias
   * @returns {Promise<{articles: Array, totalResults: number}>}
   */
  searchNews: async (q, language = 'es', pageSize = 20) => {
    try {
      console.log(`📡 GET ${API_BASE_URL}/news/search?q=${q}`);
      
      const response = await axios.get(`${API_BASE_URL}/news/search`, {
        params: { q, language, pageSize }
      });
      
      console.log(`✅ Response:`, response.data);
      
      return response.data.data;
    } catch (error) {
      console.error('❌ Error al buscar noticias:', error.response?.data || error.message);
      throw error;
    }
  }
};

export default newsService;
