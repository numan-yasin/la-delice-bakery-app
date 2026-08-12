import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { ShoppingCart, Trash2, Plus, Minus, Tag, X, ArrowRight } from 'lucide-react';
import { addToCart, removeFromCart, deleteFromCart, applyPromoCode, removePromoCode } from '../store/cartSlice';

function Cart({ setActiveTab }) {
  const dispatch = useDispatch();
  const { items, totalPrice, appliedPromo, discountPercent } = useSelector((state) => state.cart);
  
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (promoInput.trim().toUpperCase() === 'BAKE10') {
      dispatch(applyPromoCode(promoInput));
      setPromoError('');
    } else {
      setPromoError('Invalid promo code. Try "BAKE10"');
    }
  };

  const handleRemovePromo = () => {
    dispatch(removePromoCode());
    setPromoInput('');
  };

  const discountAmount = (totalPrice * discountPercent) / 100;
  const deliveryFee = totalPrice > 30 ? 0.00 : 5.00;
  const finalPrice = totalPrice - discountAmount + deliveryFee;

  return (
    <section className="cart-section">
      <div className="section-header">
        <h2>Your Shopping Cart</h2>
        <p>Review your baking selections before checkout</p>
      </div>

      {items.length > 0 ? (
        <div className="cart-layout">
          <div className="cart-items-list">
            {items.map((item, index) => (
              <div className="cart-item" key={item.id + '-' + index}>
                <img src={item.image} alt={item.name} className="cart-item-img" />
                
                <div className="cart-item-details">
                  <h3 className="cart-item-title">{item.name}</h3>
                  {item.isCustom ? (
                    <div className="cart-item-specs">
                      <p><strong>Size:</strong> {item.customDetails.size}</p>
                      <p><strong>Sponge:</strong> {item.customDetails.flavor}</p>
                      <p><strong>Icing:</strong> {item.customDetails.frosting}</p>
                      <p><strong>Topping:</strong> {item.customDetails.topping}</p>
                      <p><strong>Message:</strong> <em>"{item.customDetails.message}"</em></p>
                    </div>
                  ) : (
                    <p className="cart-item-specs">Fresh Standard Pastry</p>
                  )}
                </div>

                <div className="cart-item-qty">
                  <button 
                    className="qty-btn"
                    onClick={() => dispatch(removeFromCart(item.isCustom ? item : item.id))}
                  >
                    <Minus size={14} />
                  </button>
                  <span className="cart-quantity">{item.quantity}</span>
                  <button 
                    className="qty-btn"
                    onClick={() => dispatch(addToCart(item))}
                  >
                    <Plus size={14} />
                  </button>
                </div>

                <div className="cart-item-price-col">
                  <span className="cart-item-total">${item.itemTotal.toFixed(2)}</span>
                  <button 
                    className="icon-btn cart-delete-btn"
                    onClick={() => dispatch(deleteFromCart(item.isCustom ? item : item.id))}
                    aria-label="Delete item from cart"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary-panel">
            <h3 className="summary-title">Order Summary</h3>
            
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>

            {appliedPromo && (
              <div className="summary-row discount-row">
                <span>Discount ({discountPercent}%)</span>
                <span>-${discountAmount.toFixed(2)}</span>
              </div>
            )}

            <div className="summary-row">
              <span>Estimated Delivery</span>
              <span>{deliveryFee === 0 ? 'FREE' : `$${deliveryFee.toFixed(2)}`}</span>
            </div>

            <div className="summary-row total">
              <span>Total Price</span>
              <span>${finalPrice.toFixed(2)}</span>
            </div>

            <div className="promo-section">
              {!appliedPromo ? (
                <form onSubmit={handleApplyPromo} className="promo-form">
                  <input
                    type="text"
                    placeholder="Enter Promo Code"
                    className="promo-input"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                  />
                  <button type="submit" className="btn btn-secondary promo-apply-btn">
                    Apply
                  </button>
                </form>
              ) : (
                <div className="promo-tag">
                  <Tag size={14} />
                  <span>Code <strong>{appliedPromo}</strong> applied</span>
                  <button 
                    onClick={handleRemovePromo}
                    className="promo-remove-btn"
                  >
                    <X size={14} />
                  </button>
                </div>
              )}
              {promoError && <p className="form-error promo-error">{promoError}</p>}
              {!appliedPromo && <p className="promo-hint">Use code <strong>BAKE10</strong> for 10% discount!</p>}
            </div>

            <button 
              className="btn btn-primary full-width-btn"
              onClick={() => setActiveTab('checkout')}
            >
              Proceed to Checkout
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      ) : (
        <div className="empty-state">
          <ShoppingCart size={64} className="empty-state-icon" strokeWidth={1} />
          <h3>Your cart is empty</h3>
          <p className="empty-state-message">Looks like you haven't added any sweet treats yet.</p>
          <button className="btn btn-primary" onClick={() => setActiveTab('shop')}>
            Start Shopping
          </button>
        </div>
      )}
    </section>
  );
}

export default Cart;
