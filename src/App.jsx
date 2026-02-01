import { useState, useEffect } from 'react';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import Hero from './components/Hero';
import Menu from './components/Menu';
import About from './components/About';
import Contact from './components/Contact';
import Cart from './components/Cart';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [currentSection, setCurrentSection] = useState('home');

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1) || 'home';
      setCurrentSection(hash);
    };

    // Set initial section
    handleHashChange();

    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <CartProvider>
      <div className="App">
        <Header />
        {currentSection === 'home' && (
          <>
            <Hero />
            <Menu />
            <About />
            <Contact />
            <Footer />
          </>
        )}
        {currentSection === 'cart' && <Cart />}
        {currentSection === 'menu' && (
          <>
            <Menu />
            <Footer />
          </>
        )}
        {currentSection === 'about' && (
          <>
            <About />
            <Footer />
          </>
        )}
        {currentSection === 'contact' && (
          <>
            <Contact />
            <Footer />
          </>
        )}
      </div>
    </CartProvider>
  );
}

export default App;
