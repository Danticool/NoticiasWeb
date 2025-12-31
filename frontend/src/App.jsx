import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import CategoryPage from './pages/CategoryPage';
import locationService from './services/locationService';
import './App.css';

function App() {
  const [currentCategory, setCurrentCategory] = useState(null);
  const [location, setLocation] = useState(null);
  const [loadingLocation, setLoadingLocation] = useState(true);

  // Obtener ubicación del usuario al cargar
  useEffect(() => {
    const initializeApp = async () => {
      try {
        console.log('🔄 Obteniendo ubicación del usuario...');
        const userLocation = await locationService.getUserLocation();
        console.log('✅ Ubicación obtenida:', userLocation);
        setLocation(userLocation);
      } catch (error) {
        console.error('❌ Error al inicializar ubicación:', error);
        console.log('ℹ️ Usando Colombia como ubicación por defecto');
        // Fallback a Colombia
        setLocation({ country: 'Colombia', country_code: 'CO', ip: 'unknown' });
      } finally {
        setLoadingLocation(false);
      }
    };

    initializeApp();
  }, []);

  const handleCategoryChange = (category) => {
    setCurrentCategory(category);
    // Scroll al top
    window.scrollTo(0, 0);
  };

  if (loadingLocation) {
    return (
      <div className="loading-app">
        <h1>📰 NoticiasWeb</h1>
        <p>Detectando tu ubicación...</p>
      </div>
    );
  }

  return (
    <div className="App">
      <Navbar onCategoryChange={handleCategoryChange} location={location} />
      <main className="main-content">
        {currentCategory ? (
          <CategoryPage category={currentCategory} />
        ) : (
          <Home location={location} />
        )}
      </main>
    </div>
  );
}

export default App;
