import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Search, ShoppingCart, Sparkles } from 'lucide-react';
import { addToCart } from '../store/cartSlice';

function Menu() {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.items);
  
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');

  const categories = ['All', 'Cakes', 'Pastries', 'Breads', 'Cookies'];

  const handleAddToCart = (product) => {
    dispatch(addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      isCustom: false
    }));
  };

  const filteredProducts = products
    .filter(product => {
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            product.desc.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      return 0;
    });

  return (
    <section className="shop-section">
      <div className="section-header">
        <h2>Fresh From the Oven</h2>
        <p>Explore our selections or design your custom pastry from scratch</p>
      </div>

      <div className="shop-controls">
        <div className="filters-group">
          {categories.map(category => (
            <button
              key={category}
              className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="search-sort-group">
          <div className="search-input-wrapper">
            <Search size={16} className="search-icon" />
            <input
              type="text"
              placeholder="Search delicious treats..."
              className="search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <select 
            className="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="default">Sort by: Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="product-grid">
          {filteredProducts.map(product => (
            <div className={`product-card ${!product.inStock ? 'out-of-stock' : ''}`} key={product.id}>
              <div className="product-image-container">
                <img src={product.image} alt={product.name} className="product-image" />
                {product.isBestseller && (
                  <span className="product-badge">
                    <Sparkles size={10} className="badge-icon" />
                    Bestseller
                  </span>
                )}
                {!product.inStock && (
                  <span className="out-of-stock-badge">Sold Out</span>
                )}
              </div>
              <div className="product-body">
                <div className="product-meta">
                  <span className="product-category">{product.category}</span>
                </div>
                <h3 className="product-title">{product.name}</h3>
                <p className="product-desc">{product.desc}</p>
                <div className="product-footer">
                  <span className="product-price">${product.price.toFixed(2)}</span>
                  <button
                    className={`add-to-cart-btn ${!product.inStock ? 'disabled' : ''}`}
                    onClick={() => handleAddToCart(product)}
                    disabled={!product.inStock}
                  >
                    <ShoppingCart size={15} />
                    {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>No bakery items found matching your filters.</p>
        </div>
      )}
    </section>
  );
}

export default Menu;
