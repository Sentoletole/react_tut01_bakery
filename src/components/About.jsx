import './About.css';

function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <h2 className="section-title">Our Story</h2>
            <p>
              Sweet Dreams Bakery was founded in 2015 with a simple mission: to bring joy 
              to our community through freshly baked goods made with love and the finest ingredients.
            </p>
            <p>
              Every morning, our bakers arrive before dawn to prepare our daily selection of 
              breads, pastries, and cakes. We source locally whenever possible and never use 
              artificial preservatives.
            </p>
            <div className="about-features">
              <div className="feature">
                <span className="feature-icon">🌾</span>
                <h3>Fresh Ingredients</h3>
                <p>Locally sourced, organic when possible</p>
              </div>
              <div className="feature">
                <span className="feature-icon">👨‍🍳</span>
                <h3>Expert Bakers</h3>
                <p>Years of experience and passion</p>
              </div>
              <div className="feature">
                <span className="feature-icon">❤️</span>
                <h3>Made with Love</h3>
                <p>Every item crafted with care</p>
              </div>
            </div>
          </div>
          <div className="about-image">
            <div className="about-placeholder">👨‍🍳</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
