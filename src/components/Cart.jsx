import { useState } from 'react';
import { useCart } from '../context/CartContext';
import './Cart.css';

function Cart() {
  const { cartItems, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCart();
  const [showCheckout, setShowCheckout] = useState(false);
  const [checkoutData, setCheckoutData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    paymentMethod: 'bank-transfer',
    pdfFile: null,
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCheckoutData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type === 'application/pdf') {
      setCheckoutData(prev => ({
        ...prev,
        pdfFile: file
      }));
    } else {
      alert('Please upload a PDF file only.');
      e.target.value = '';
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, you'd send this data to a backend
    console.log('Order submitted:', {
      items: cartItems,
      customer: checkoutData,
      total: getTotalPrice()
    });
    
    setIsSubmitted(true);
    setTimeout(() => {
      clearCart();
      setShowCheckout(false);
      setIsSubmitted(false);
      setCheckoutData({
        name: '',
        email: '',
        phone: '',
        address: '',
        paymentMethod: 'bank-transfer',
        pdfFile: null,
      });
    }, 3000);
  };

  if (cartItems.length === 0 && !showCheckout) {
    return (
      <section id="cart" className="cart">
        <div className="container">
          <h2 className="section-title">Your Cart</h2>
          <div className="empty-cart">
            <p>Your cart is empty</p>
            <a href="#menu" className="shop-btn" onClick={() => window.location.hash = '#menu'}>Continue Shopping</a>
          </div>
        </div>
      </section>
    );
  }

  if (isSubmitted) {
    return (
      <section id="cart" className="cart">
        <div className="container">
          <div className="success-message">
            <span className="success-icon">✅</span>
            <h2>Order Submitted Successfully!</h2>
            <p>Thank you for your order. We'll contact you soon!</p>
          </div>
        </div>
      </section>
    );
  }

  if (showCheckout) {
    return (
      <section id="cart" className="cart">
        <div className="container">
          <h2 className="section-title">Checkout</h2>
          
          <div className="checkout-content">
            <div className="order-summary">
              <h3>Order Summary</h3>
              {cartItems.map(item => (
                <div key={item.id} className="checkout-item">
                  <span>{item.name} x{item.quantity}</span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
              <div className="checkout-total">
                <strong>Total: ${getTotalPrice().toFixed(2)}</strong>
              </div>
            </div>

            <form className="checkout-form" onSubmit={handleSubmit}>
              <h3>Customer Information</h3>
              
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={checkoutData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={checkoutData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={checkoutData.phone}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="address">Delivery Address *</label>
                <textarea
                  id="address"
                  name="address"
                  value={checkoutData.address}
                  onChange={handleInputChange}
                  rows="3"
                  required
                ></textarea>
              </div>

              <div className="form-group">
                <label>Payment Method *</label>
                <div className="payment-method">
                  <label className="payment-option">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="bank-transfer"
                      checked={checkoutData.paymentMethod === 'bank-transfer'}
                      onChange={handleInputChange}
                    />
                    <span>Bank Transfer</span>
                  </label>
                </div>
                
                {checkoutData.paymentMethod === 'bank-transfer' && (
                  <div className="bank-details">
                    <p><strong>Bank Details:</strong></p>
                    <p>Account Name: Sweet Dreams Bakery</p>
                    <p>Account Number: 1234 5678 9012</p>
                    <p>Bank: First National Bank</p>
                    <p>Reference: Please use your order number</p>
                  </div>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="pdfFile">Upload Payment Receipt (PDF) *</label>
                <input
                  type="file"
                  id="pdfFile"
                  name="pdfFile"
                  accept=".pdf"
                  onChange={handleFileChange}
                  required
                />
                {checkoutData.pdfFile && (
                  <p className="file-name">Selected: {checkoutData.pdfFile.name}</p>
                )}
                <small>Please upload your bank transfer receipt as a PDF file</small>
              </div>

              <div className="checkout-actions">
                <button
                  type="button"
                  className="back-btn"
                  onClick={() => setShowCheckout(false)}
                >
                  Back to Cart
                </button>
                <button type="submit" className="submit-order-btn">
                  Submit Order
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="cart" className="cart">
      <div className="container">
        <h2 className="section-title">Your Cart</h2>
        
        <div className="cart-content">
          <div className="cart-items">
            {cartItems.map(item => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p className="cart-item-price">${item.price.toFixed(2)} each</p>
                </div>
                
                <div className="cart-item-controls">
                  <div className="quantity-controls">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="qty-btn"
                    >
                      −
                    </button>
                    <span className="quantity">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="qty-btn"
                    >
                      +
                    </button>
                  </div>
                  
                  <div className="cart-item-total">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>
                  
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="remove-btn"
                    aria-label="Remove item"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Order Summary</h3>
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>${getTotalPrice().toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Delivery:</span>
              <span>Free</span>
            </div>
            <div className="summary-row total">
              <span>Total:</span>
              <span>${getTotalPrice().toFixed(2)}</span>
            </div>
            
            <button
              className="checkout-btn"
              onClick={() => setShowCheckout(true)}
            >
              Proceed to Checkout
            </button>
            
            <a href="#menu" className="continue-shopping" onClick={() => window.location.hash = '#menu'}>
              Continue Shopping
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Cart;
