import { useState } from 'react';
import { useCart } from '../context/CartContext';
import './Menu.css';

// Menu data - demonstrating props and data structure
const menuItems = [
  { id: 1, name: 'Chocolate Chip Cookies', price: 4.99, category: 'cookies', description: 'Classic cookies with premium chocolate chips' },
  { id: 2, name: 'Croissant', price: 3.50, category: 'pastries', description: 'Buttery, flaky French croissant' },
  { id: 3, name: 'Blueberry Muffin', price: 3.99, category: 'muffins', description: 'Fresh blueberries in every bite' },
  { id: 4, name: 'Red Velvet Cake', price: 24.99, category: 'cakes', description: 'Rich and moist with cream cheese frosting' },
  { id: 5, name: 'Sourdough Bread', price: 5.99, category: 'bread', description: 'Artisan sourdough with crispy crust' },
  { id: 6, name: 'Macarons (6 pack)', price: 12.99, category: 'pastries', description: 'Delicate French macarons in assorted flavors' },
  { id: 7, name: 'Banana Bread', price: 6.99, category: 'bread', description: 'Homemade with ripe bananas' },
  { id: 8, name: 'Chocolate Brownie', price: 4.50, category: 'cookies', description: 'Fudgy and decadent' },
  { id: 9, name: 'Strawberry Cheesecake', price: 22.99, category: 'cakes', description: 'Creamy cheesecake with fresh strawberries' },
  { id: 10, name: 'Cinnamon Roll', price: 4.99, category: 'pastries', description: 'Warm and gooey with cream cheese glaze' },
];

function MenuItem({ item }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(item);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="menu-item">
      <div className="menu-item-info">
        <h3>{item.name}</h3>
        <p className="menu-item-description">{item.description}</p>
        <p className="menu-item-price">${item.price.toFixed(2)}</p>
      </div>
      <button 
        className={`add-to-cart-btn ${added ? 'added' : ''}`}
        onClick={handleAddToCart}
      >
        {added ? '✓ Added!' : 'Add to Cart'}
      </button>
    </div>
  );
}

function Menu() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  // Get unique categories
  const categories = ['all', ...new Set(menuItems.map(item => item.category))];
  
  // Filter items based on selected category
  const filteredItems = selectedCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory);

  return (
    <section id="menu" className="menu">
      <div className="container">
        <h2 className="section-title">Our Menu</h2>
        <p className="section-subtitle">Choose from our delicious selection</p>
        
        {/* Category filter buttons - demonstrating state management */}
        <div className="category-filters">
          {categories.map(category => (
            <button
              key={category}
              className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>

        {/* Menu items grid - demonstrating props */}
        <div className="menu-grid">
          {filteredItems.map(item => (
            <MenuItem key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Menu;
