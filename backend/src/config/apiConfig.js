// Configuración de APIs externas
const NEWS_API_BASE_URL = 'https://newsapi.org/v2';
const GEO_API_BASE_URL = 'https://api.ipgeolocation.io';

const NEWS_API_KEY = process.env.NEWS_API_KEY;
const GEO_API_KEY = process.env.GEO_API_KEY;

// Categorías disponibles para noticias
const NEWS_CATEGORIES = [
  'general',
  'business',
  'entertainment',
  'health',
  'science',
  'sports',
  'technology'
];

// Mapeo de categorías locales a categorías de NewsAPI
const CATEGORY_MAPPING = {
  'nacionales': 'general',
  'internacionales': 'general',
  'deportes': 'sports',
  'farándula': 'entertainment',
  'tecnología': 'technology',
  'economía': 'business',
  'ciencia': 'science'
};

module.exports = {
  NEWS_API_BASE_URL,
  GEO_API_BASE_URL,
  NEWS_API_KEY,
  GEO_API_KEY,
  NEWS_CATEGORIES,
  CATEGORY_MAPPING
};
