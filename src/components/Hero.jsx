import './Hero.css';

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <h1 className="hero-title">Fresh Baked Daily</h1>
        <p className="hero-subtitle">
          Indulge in our handcrafted pastries, cakes, and breads made with love and the finest ingredients
        </p>
        <button className="cta-button">Order Now</button>
      </div>
      <div className="hero-image">
        <div className="hero-placeholder">🍞</div>
      </div>
    </section>
  );
}

export default Hero;
