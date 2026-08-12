import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { ShoppingBag, Moon, Sun, CakeSlice, Menu, X } from 'lucide-react';

function Navbar({ activeTab, setActiveTab }) {
  const cartQuantity = useSelector((state) => state.cart.totalQuantity);
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark-mode');
    } else {
      document.documentElement.classList.remove('dark-mode');
    }
  }, [darkMode]);

  const handleNavClick = (tab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-brand" onClick={() => handleNavClick('home')}>
          <CakeSlice size={32} strokeWidth={2} />
          <span>La Délice</span>
        </div>

        <ul className={`nav-links ${mobileMenuOpen ? 'mobile-open' : ''}`}>
          <li 
            className={`nav-link ${activeTab === 'home' ? 'active' : ''}`}
            onClick={() => handleNavClick('home')}
          >
            Home
          </li>
          <li 
            className={`nav-link ${activeTab === 'shop' ? 'active' : ''}`}
            onClick={() => handleNavClick('shop')}
          >
            Our Menu
          </li>
          <li 
            className={`nav-link ${activeTab === 'contact' ? 'active' : ''}`}
            onClick={() => handleNavClick('contact')}
          >
            Contact Us
          </li>
          <li 
            className={`nav-link ${activeTab === 'admin' ? 'active' : ''}`}
            onClick={() => handleNavClick('admin')}
          >
            Admin Panel
          </li>
        </ul>

        <div className="nav-actions">
          <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle Theme">
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <button 
            className="icon-btn" 
            onClick={() => handleNavClick('cart')}
            aria-label="View Shopping Cart"
          >
            <ShoppingBag size={20} />
            {cartQuantity > 0 && <span className="cart-count">{cartQuantity}</span>}
          </button>

          <button 
            className="icon-btn mobile-menu-btn" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
