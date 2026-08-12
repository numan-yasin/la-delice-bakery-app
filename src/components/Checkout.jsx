import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { CheckCircle2, CreditCard, ArrowLeft } from 'lucide-react';
import { clearCart } from '../store/cartSlice';
import { addOrder } from '../store/productSlice';

function Checkout({ setActiveTab }) {
  const dispatch = useDispatch();
  const { items, totalPrice, discountPercent } = useSelector((state) => state.cart);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    phone: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: ''
  });

  const [errors, setErrors] = useState({});
  const [isSuccess, setIsSuccess] = useState(false);
  const [orderId, setOrderId] = useState('');

  const discountAmount = (totalPrice * discountPercent) / 100;
  const deliveryFee = totalPrice > 30 ? 0 : 5;
  const finalPrice = totalPrice - discountAmount + deliveryFee;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  const validateForm = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Full name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email address';
    }
    if (!formData.address.trim()) tempErrors.address = 'Delivery address is required';
    if (!formData.phone.trim()) {
      tempErrors.phone = 'Phone number is required';
    } else if (!/^\d{10,12}$/.test(formData.phone.replace(/[\s-]/g, ''))) {
      tempErrors.phone = 'Phone must be between 10 to 12 digits';
    }
    
    const cleanCard = formData.cardNumber.replace(/\s/g, '');
    if (!cleanCard) {
      tempErrors.cardNumber = 'Card number is required';
    } else if (!/^\d{16}$/.test(cleanCard)) {
      tempErrors.cardNumber = 'Card number must be exactly 16 digits';
    }
    if (!formData.cardExpiry.trim()) {
      tempErrors.cardExpiry = 'Expiry is required';
    } else if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(formData.cardExpiry)) {
      tempErrors.cardExpiry = 'Use MM/YY format';
    }
    if (!formData.cardCvv.trim()) {
      tempErrors.cardCvv = 'CVV is required';
    } else if (!/^\d{3}$/.test(formData.cardCvv)) {
      tempErrors.cardCvv = 'CVV must be 3 digits';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const itemsSummary = items
      .map(item => `${item.quantity}x ${item.name}`)
      .join(', ');

    const totalQty = items.reduce((sum, item) => sum + item.quantity, 0);
    const newOrdId = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;

    const newOrder = {
      id: newOrdId,
      date: new Date().toISOString().split('T')[0],
      customer: formData.name,
      items: itemsSummary,
      total: finalPrice,
      itemCount: totalQty,
      status: 'pending'
    };

    dispatch(addOrder(newOrder));
    
    dispatch(clearCart());
    
    setOrderId(newOrdId);
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <div className="success-card">
        <div className="success-icon-wrapper">
          <CheckCircle2 size={40} />
        </div>
        <h2>Order Confirmed!</h2>
        <p>Thank you for choosing La Délice. We have received your order and our bakers are already preparing the ingredients.</p>
        <div className="order-id-box">
          <p className="order-id-text">Order ID: {orderId}</p>
        </div>
        <button className="btn btn-primary" onClick={() => setActiveTab('home')}>
          Return to Home
        </button>
      </div>
    );
  }

  return (
    <section className="checkout-section">
      <div className="back-to-cart" onClick={() => setActiveTab('cart')}>
        <ArrowLeft size={16} />
        <span>Back to Cart</span>
      </div>

      <div className="checkout-card">
        <h2 className="checkout-title">Delivery & Payment</h2>
        
        <form onSubmit={handlePlaceOrder}>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              name="name"
              id="name"
              className="form-control"
              value={formData.name}
              onChange={handleInputChange}
            />
            {errors.name && <p className="form-error">{errors.name}</p>}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                name="email"
                id="email"
                className="form-control"
                value={formData.email}
                onChange={handleInputChange}
              />
              {errors.email && <p className="form-error">{errors.email}</p>}
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                type="tel"
                name="phone"
                id="phone"
                className="form-control"
                placeholder="e.g. 03001234567"
                value={formData.phone}
                onChange={handleInputChange}
              />
              {errors.phone && <p className="form-error">{errors.phone}</p>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="address">Delivery Address</label>
            <textarea
              name="address"
              id="address"
              rows="3"
              className="form-control no-resize"
              value={formData.address}
              onChange={handleInputChange}
            />
            {errors.address && <p className="form-error">{errors.address}</p>}
          </div>

          <div className="payment-heading">
            <h3 className="payment-title">
              <CreditCard size={18} />
              Payment Information
            </h3>
          </div>

          <div className="form-group">
            <label htmlFor="cardNumber">Credit Card Number</label>
            <input
              type="text"
              name="cardNumber"
              id="cardNumber"
              placeholder="1234567812345678"
              maxLength={16}
              className="form-control"
              value={formData.cardNumber}
              onChange={handleInputChange}
            />
            {errors.cardNumber && <p className="form-error">{errors.cardNumber}</p>}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="cardExpiry">Expiration Date</label>
              <input
                type="text"
                name="cardExpiry"
                id="cardExpiry"
                placeholder="MM/YY"
                maxLength={5}
                className="form-control"
                value={formData.cardExpiry}
                onChange={handleInputChange}
              />
              {errors.cardExpiry && <p className="form-error">{errors.cardExpiry}</p>}
            </div>
            <div className="form-group">
              <label htmlFor="cardCvv">CVV Code</label>
              <input
                type="password"
                name="cardCvv"
                id="cardCvv"
                placeholder="123"
                maxLength={3}
                className="form-control"
                value={formData.cardCvv}
                onChange={handleInputChange}
              />
              {errors.cardCvv && <p className="form-error">{errors.cardCvv}</p>}
            </div>
          </div>

          <button 
            type="submit" 
            className="btn btn-primary full-width-btn checkout-submit"
          >
            Pay & Place Order (${finalPrice.toFixed(2)})
          </button>
        </form>
      </div>
    </section>
  );
}

export default Checkout;
