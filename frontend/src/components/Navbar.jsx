// Componente Navbar para navegación
import React, { useState } from 'react';
import '../styles/Navbar.css';

const Navbar = ({ onCategoryChange, location }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const categories = [
    { id: 'home', label: 'Inicio', category: null },
    { id: 'local', label: 'Nacionales', category: 'nacionales' },
    { id: 'international', label: 'Internacionales', category: 'internacionales' },
    { id: 'sports', label: 'Deportes', category: 'deportes' },
    { id: 'entertainment', label: 'Farándula', category: 'farándula' },
    { id: 'technology', label: 'Tecnología', category: 'tecnología' },
    { id: 'business', label: 'Economía', category: 'economía' }
  ];

  const handleCategoryClick = (category) => {
    onCategoryChange(category);
    setMobileMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <h1>📰 NoticiasWeb</h1>
          <span className="location-badge">
            {location?.country || 'Detectando...'}
          </span>
        </div>

        <button
          className="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          ☰
        </button>

        <ul className={`navbar-menu ${mobileMenuOpen ? 'active' : ''}`}>
          {categories.map((cat) => (
            <li key={cat.id}>
              <button
                className="nav-link"
                onClick={() => handleCategoryClick(cat.category)}
              >
                {cat.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
