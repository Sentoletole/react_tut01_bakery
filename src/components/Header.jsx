import { useState } from 'react';
import { useCart } from '../context/CartContext';
import './Header.css';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { getTotalItems } = useCart();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const cartItemCount = getTotalItems();

  return (
    <header className="header">
      <div className="container">
        <div className="logo">
          <a href="#home" className="logo-link">
            <span className="logo-icon">🍰</span>
            <span className="logo-text">Sweet Dreams Bakery</span>
          </a>
        </div>
        
        <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
          <a href="#home" onClick={() => setIsMenuOpen(false)}>Home</a>
          <a href="#menu" onClick={() => setIsMenuOpen(false)}>Menu</a>
          <a href="#about" onClick={() => setIsMenuOpen(false)}>About</a>
          <a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>
          <a href="#cart" className="cart-link" onClick={() => setIsMenuOpen(false)}>
            🛒 Cart
            {cartItemCount > 0 && <span className="cart-badge">{cartItemCount}</span>}
          </a>
        </nav>

        <button className="menu-toggle" onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}

export default Header;
