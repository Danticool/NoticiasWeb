import axios from 'axios';
import API_BASE_URL from '../config/apiConfig';

/**
 * Servicio para llamadas a endpoints de ubicación
 */
const locationService = {
  /**
   * Obtiene la ubicación del usuario
   * @returns {Promise<{country: string, country_code: string, ip: string}>}
   */
  getUserLocation: async () => {
    try {
      console.log('📍 Solicitando ubicación a:', `${API_BASE_URL}/location`);
      
      const response = await axios.post(`${API_BASE_URL}/location`);
      
      console.log('✅ Respuesta de ubicación:', response.data.data);
      
      return response.data.data;
    } catch (error) {
      console.error('❌ Error al obtener ubicación:', error.response?.data || error.message);
      // Retornar Colombia como fallback
      console.log('ℹ️ Usando Colombia como fallback');
      return { country: 'Colombia', country_code: 'CO', ip: 'unknown' };
    }
  }
};

export default locationService;
