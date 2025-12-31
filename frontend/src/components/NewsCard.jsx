// Componente para mostrar una tarjeta de noticia
import React from 'react';
import '../styles/NewsCard.css';

const NewsCard = ({ article }) => {
  const {
    title,
    description,
    urlToImage,
    url,
    source,
    publishedAt,
    author
  } = article;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="news-card">
      {urlToImage && (
        <img
          src={urlToImage}
          alt={title}
          className="news-image"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/400x250?text=Sin+imagen';
          }}
        />
      )}
      <div className="news-content">
        <h3 className="news-title">{title}</h3>
        <p className="news-description">
          {description || 'Sin descripción disponible'}
        </p>
        <div className="news-meta">
          <span className="news-source">{source?.name || 'Fuente'}</span>
          <span className="news-date">{formatDate(publishedAt)}</span>
        </div>
        {author && <p className="news-author">Por: {author}</p>}
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="news-link"
        >
          Leer más →
        </a>
      </div>
    </div>
  );
};

export default NewsCard;
