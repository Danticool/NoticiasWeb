// Página principal con noticias locales
import React, { useEffect, useState } from 'react';
import NewsCard from '../components/NewsCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import newsService from '../services/newsService';
import '../styles/Home.css';

const Home = ({ location }) => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadLocalNews();
  }, [location?.country_code]);

  const loadLocalNews = async () => {
    try {
      setLoading(true);
      setError(null);
      const countryCode = location?.country_code || 'US';
      
      console.log(`🔄 Obteniendo noticias para: ${countryCode}`);
      
      const data = await newsService.getLocalNews(countryCode, 20);
      
      console.log(`✅ Noticias recibidas: ${data.articles?.length || 0}`);
      
      setArticles(data.articles || []);
    } catch (err) {
      console.error('❌ Error al cargar noticias:', err);
      setError(`No se pudieron cargar las noticias. Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner message="Cargando noticias locales..." />;

  if (error) return <ErrorMessage message={error} onRetry={loadLocalNews} />;

  return (
    <div className="home-page">
      <div className="page-header">
        <h2>Noticias de {location?.country || 'Tu región'}</h2>
        <p className="page-subtitle">
          Últimas noticias locales e internacionales
        </p>
      </div>

      {articles.length === 0 ? (
        <div className="no-articles">
          <p>No hay noticias disponibles en este momento</p>
        </div>
      ) : (
        <div className="news-grid">
          {articles.map((article, index) => (
            <NewsCard key={index} article={article} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
