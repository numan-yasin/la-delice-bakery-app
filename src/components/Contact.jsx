import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle2 } from 'lucide-react';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'general',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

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
    if (!formData.name.trim()) tempErrors.name = 'Please enter your name';
    if (!formData.email.trim()) {
      tempErrors.email = 'Please enter your email';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email';
    }
    if (!formData.message.trim()) tempErrors.message = 'Please enter your message';
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({
        name: '',
        email: '',
        subject: 'general',
        message: ''
      });
      
      setTimeout(() => {
        setSubmitSuccess(false);
      }, 5000);
    }, 1500);
  };

  return (
    <section className="contact-section">
      <div className="section-header">
        <h2>Contact & Catering Services</h2>
        <p>Get in touch for custom event orders, catering inquiries, or general feedback.</p>
      </div>

      <div className="contact-layout">

        <div className="contact-panel contact-form-panel">
          <h3 className="contact-form-title">Send Us a Message</h3>
          
          {submitSuccess && (
            <div className="contact-success">
              <CheckCircle2 size={20} />
              <span>Thank you! Your message has been sent successfully. We will get back to you within 24 hours.</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input
                type="text"
                name="name"
                id="name"
                className="form-control form-select"
                value={formData.name}
                onChange={handleInputChange}
                disabled={isSubmitting}
              />
              {errors.name && <p className="form-error">{errors.name}</p>}
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                name="email"
                id="email"
                className="form-control"
                value={formData.email}
                onChange={handleInputChange}
                disabled={isSubmitting}
              />
              {errors.email && <p className="form-error">{errors.email}</p>}
            </div>

            <div className="form-group">
              <label htmlFor="subject">Inquiry Subject</label>
              <select
                name="subject"
                id="subject"
                className="form-control"
                value={formData.subject}
                onChange={handleInputChange}
                disabled={isSubmitting}
              >
                <option value="general">General Question</option>
                <option value="custom-order">Custom Birthday/Wedding Cake Order</option>
                <option value="catering">Corporate / Party Catering Request</option>
                <option value="feedback">Feedback & Reviews</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="message">Your Message</label>
              <textarea
                name="message"
                id="message"
                rows="5"
                className="form-control no-resize"
                value={formData.message}
                onChange={handleInputChange}
                disabled={isSubmitting}
                placeholder="Describe your request in detail (e.g. date, flavor ideas, guest count)..."
              />
              {errors.message && <p className="form-error">{errors.message}</p>}
            </div>

            <button 
              type="submit" 
              className="btn btn-primary full-width-btn contact-submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Sending Message...
                </>
              ) : (
                <>
                  <Send size={18} />
                  Send Message
                </>
              )}
            </button>
          </form>

        </div>

        <div className="contact-info-column">
          <div className="contact-panel contact-info-panel">
            <h3 className="contact-info-title">Our Atelier</h3>
            
            <ul className="contact-details-list">
              <li className="contact-detail-item">
                <MapPin size={20} className="contact-detail-icon" />
                <div>
                  <h4 className="contact-detail-label">Address</h4>
                  <p className="contact-detail-text">124 Gourmet Boulevard, Food District</p>
                </div>
              </li>
              <li className="contact-detail-item">
                <Phone size={20} className="contact-detail-icon" />
                <div>
                  <h4 className="contact-detail-label">Phone</h4>
                  <p className="contact-detail-text">+92 300 1234567</p>
                </div>
              </li>
              <li className="contact-detail-item">
                <Mail size={20} className="contact-detail-icon" />
                <div>
                  <h4 className="contact-detail-label">Email</h4>
                  <p className="contact-detail-text">hello@ladelicebakery.com</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="contact-panel catering-panel">
            <h3 className="contact-info-title">Event Catering</h3>
            <p className="catering-description">
              We design custom cake displays and catering platters for events. Whether it's a dream wedding, corporate breakfast, or private birthday gathering, we will customize the menu to match your requirements.
            </p>
            <div className="special-note">
              <h4 className="special-note-title">Special Note</h4>
              <p className="special-note-text">Please submit custom catering requests at least <strong>5 days</strong> in advance to ensure slot availability.</p>
            </div>
          </div>

          <div className="map-placeholder">
            <div className="map-content">
              <MapPin size={32} className="map-pin" />
              <h4 className="map-title">Interactive Location Map</h4>
              <p className="map-description">Find our bakery location in Google Maps</p>
            </div>
            <div className="map-grid" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
