// Rutas de ubicación
const express = require('express');
const router = express.Router();
const { getUserLocation } = require('../controllers/locationController');

/**
 * POST /api/location
 * Obtiene la ubicación del usuario basada en su IP
 */
router.post('/', getUserLocation);

module.exports = router;
