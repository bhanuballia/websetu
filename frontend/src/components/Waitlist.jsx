// C:\Users\User\Desktop\websetu\frontend\src\components\Waitlist.jsx
import React, { useState } from 'react';

export default function Waitlist({ submitWaitlist, status }) {
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    
    // Basic validation
    const newErrors = {};
    if (!data.name || data.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }
    if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!data.message || data.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);

    // If no errors, submit
    if (Object.keys(newErrors).length === 0) {
      submitWaitlist(e);
    }
  };

  return (
    <section id="waitlist" className="section">
      <div className="container">
        <h2 className="section__title">Join the waitlist</h2>
        <form className="form" onSubmit={handleSubmit}>
          <div className="form__row">
            <label htmlFor="name">Name</label>
            <input 
              id="name" 
              name="name" 
              placeholder="Your name" 
              required 
            />
            <small className="error">{errors.name || ''}</small>
          </div>
          <div className="form__row">
            <label htmlFor="email">Email</label>
            <input 
              id="email" 
              name="email" 
              type="email" 
              placeholder="you@example.com" 
              required 
            />
            <small className="error">{errors.email || ''}</small>
          </div>
          <div className="form__row">
            <label htmlFor="message">What would you build?</label>
            <textarea 
              id="message" 
              name="message" 
              rows="4" 
              placeholder="Tell us about your site" 
              required
            ></textarea>
            <small className="error">{errors.message || ''}</small>
          </div>
          <div className="form__actions">
            <button type="submit" className="btn">Notify me</button>
            <span aria-live="polite" className="muted">{status}</span>
          </div>
        </form>
      </div>
    </section>
  );
}
