import React from 'react';
import { ChefHat, Award, Clock } from 'lucide-react';

function Hero({ setActiveTab }) {
  return (
    <>
      <section className="hero-section">
        <div className="hero-content">
          <p className="hero-subtitle">Baking Everyday with Love</p>
          <h1 className="hero-title">Artisanal Bakery & Custom Cake Atelier</h1>
          <p className="hero-desc">
            Experience the finest collection of handcrafted sourdoughs, flaky golden pastries, and custom-tailored cakes designed exclusively by you. Baked fresh daily using clean, premium ingredients.
          </p>
          <div className="hero-actions">
            <button className="btn btn-primary" onClick={() => setActiveTab('shop')}>
              Explore Menu
            </button>
            <button className="btn btn-secondary" onClick={() => setActiveTab('contact')}>
              Contact Us
            </button>
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="section-header">
          <h2>Why Choose La Délice?</h2>
          <p>We pride ourselves in delivering unmatched bakery excellence</p>
        </div>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <ChefHat size={28} />
            </div>
            <h3>Master Bakers</h3>
            <p>Our pastry chefs bring years of European baking expertise to craft flawless treats.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <Award size={28} />
            </div>
            <h3>Premium Ingredients</h3>
            <p>We source local organic grains, real butter, and single-origin cocoa with zero preservatives.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <Clock size={28} />
            </div>
            <h3>Baked Fresh Daily</h3>
            <p>We start baking at 3:00 AM every single day to ensure your items are hot and fresh.</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Hero;
