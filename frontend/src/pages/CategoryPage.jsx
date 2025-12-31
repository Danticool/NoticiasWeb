// Página de categoría
import React, { useEffect, useState } from 'react';
import NewsCard from '../components/NewsCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import newsService from '../services/newsService';
import '../styles/CategoryPage.css';

const CategoryPage = ({ category }) => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const categoryNames = {
    nacionales: 'Noticias Nacionales',
    internacionales: 'Noticias Internacionales',
    deportes: 'Deportes',
    farándula: 'Farándula',
    tecnología: 'Tecnología',
    economía: 'Economía'
  };

  useEffect(() => {
    loadCategoryNews();
  }, [category]);

  const loadCategoryNews = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await newsService.getNewsByCategory(category, 'es', 20);
      setArticles(data.articles || []);
    } catch (err) {
      setError(`No se pudieron cargar las noticias de ${categoryNames[category] || category}`);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner message={`Cargando ${categoryNames[category]}...`} />;

  if (error) return <ErrorMessage message={error} onRetry={loadCategoryNews} />;

  return (
    <div className="category-page">
      <div className="page-header">
        <h2>{categoryNames[category] || category}</h2>
        <p className="page-subtitle">
          {articles.length} noticias disponibles
        </p>
      </div>

      {articles.length === 0 ? (
        <div className="no-articles">
          <p>No hay noticias disponibles en esta categoría</p>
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

export default CategoryPage;
