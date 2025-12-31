// Componente de cargando
import React from 'react';
import '../styles/LoadingSpinner.css';

const LoadingSpinner = ({ message = 'Cargando noticias...' }) => {
  return (
    <div className="loading-container">
      <div className="spinner"></div>
      <p>{message}</p>
    </div>
  );
};

export default LoadingSpinner;
