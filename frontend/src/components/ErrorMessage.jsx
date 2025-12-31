// Componente para mostrar mensajes de error
import React from 'react';
import '../styles/ErrorMessage.css';

const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div className="error-container">
      <div className="error-content">
        <h2>⚠️ Error</h2>
        <p>{message}</p>
        {onRetry && (
          <button className="retry-button" onClick={onRetry}>
            Intentar de nuevo
          </button>
        )}
      </div>
    </div>
  );
};

export default ErrorMessage;
