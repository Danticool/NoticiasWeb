// Controlador para endpoints de ubicación
const { getLocationByIP } = require('../services/geoService');

/**
 * Obtiene la ubicación del usuario basada en su IP
 * POST /api/location
 */
const getUserLocation = async (req, res) => {
  try {
    // Obtener IP del cliente (considerando proxies)
    const clientIP = req.ip || 
                     req.headers['x-forwarded-for']?.split(',')[0] || 
                     req.connection.remoteAddress;

    console.log(`  🌐 IP detectada: ${clientIP}`);

    const location = await getLocationByIP(clientIP);

    console.log(`  ✓ Respuesta: ${location.country} (${location.country_code})`);

    res.json({
      success: true,
      data: {
        ip: clientIP,
        country: location.country,
        country_code: location.country_code
      }
    });
  } catch (error) {
    console.error('  ✗ Error en locationController:', error);
    res.status(500).json({
      success: false,
      error: 'Error al detectar la ubicación del usuario'
    });
  }
};

module.exports = {
  getUserLocation
};
