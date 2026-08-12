import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './components/Menu';
import Contact from './components/Contact';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import AdminDashboard from './components/AdminDashboard';
import { Mail, Phone, MapPin } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('home');

  const renderActiveView = () => {
    switch (activeTab) {
      case 'home':
        return <Hero setActiveTab={setActiveTab} />;
      case 'shop':
        return <Menu />;
      case 'contact':
        return <Contact />;
      case 'cart':
        return <Cart setActiveTab={setActiveTab} />;
      case 'checkout':
        return <Checkout setActiveTab={setActiveTab} />;
      case 'admin':
        return <AdminDashboard />;
      default:
        return <Hero setActiveTab={setActiveTab} />;
    }
  };

  return (
    <>
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="app-main">
        {renderActiveView()}
      </main>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <h3>La Délice</h3>
            <p>Crafting memorable sweet moments and premium artisanal bread for our community since 2018.</p>
            <div className="footer-socials">
              <a href="#" className="icon-btn footer-social-link" aria-label="Follow us on Instagram">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href="#" className="icon-btn footer-social-link" aria-label="Like our Facebook Page">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Get in Touch</h4>
            <ul className="footer-links">
              <li className="footer-contact-item">
                <MapPin size={16} />
                <span>124 Gourmet Boulevard, Food District</span>
              </li>
              <li className="footer-contact-item">
                <Phone size={16} />
                <span>+92 300 1234567</span>
              </li>
              <li className="footer-contact-item">
                <Mail size={16} />
                <span>hello@ladelicebakery.com</span>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Baking Hours</h4>
            <ul className="footer-links footer-hours">
              <li>Monday - Friday: 7:00 AM - 8:00 PM</li>
              <li>Saturday: 7:00 AM - 10:00 PM</li>
              <li>Sunday (Fresh Sourdough Day): 8:00 AM - 4:00 PM</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>@2026 La Delice Bakery. All Rights Reserved.</p>
          <div className="footer-bottom-links">
            <span className="footer-link" onClick={() => setActiveTab('admin')}>Admin Portal</span>
            <span className="footer-link" onClick={() => setActiveTab('contact')}>Contact Us</span>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
