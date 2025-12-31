// Servicio para obtener ubicación del usuario por IP
const axios = require('axios');
const { GEO_API_BASE_URL, GEO_API_KEY } = require('../config/apiConfig');

/**
 * Obtiene el país del usuario basado en su IP
 * Si la detección falla, retorna 'CO' (Colombia) como país por defecto
 * @param {string} ipAddress - Dirección IP del usuario
 * @returns {Promise<{country: string, country_code: string}>}
 */
const getLocationByIP = async (ipAddress) => {
  try {
    console.log(`📍 Detectando ubicación para IP: ${ipAddress}`);
    
    const response = await axios.get(`${GEO_API_BASE_URL}/ipgeo`, {
      params: {
        ip: ipAddress,
        apiKey: GEO_API_KEY
      }
    });

    const country = response.data.country_name || 'United States';
    const countryCode = response.data.country_code2 || 'US';

    console.log(`✅ País detectado: ${country} (${countryCode})`);

    return { country, country_code: countryCode.toUpperCase() };
  } catch (error) {
    console.error('❌ Error al detectar ubicación:', error.response?.data || error.message);
    // País por defecto si la geolocalización falla (USA tiene mejor cobertura en NewsAPI)
    console.log('ℹ️ Usando USA como país por defecto');
    return { country: 'United States', country_code: 'US' };
  }
};

module.exports = {
  getLocationByIP
};
