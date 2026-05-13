import React, { useState } from 'react';
import { Mail, MapPin, Globe, User, MessageCircle, Phone, CheckCircle } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [showNotification, setShowNotification] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Just show notification and reset form as requested
    setShowNotification(true);
    setFormData({ name: '', email: '', message: '' });
    
    setTimeout(() => {
      setShowNotification(false);
    }, 3000);
  };

  return (
    <section id="contact" className="section relative">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">Let's discuss how I can help your team build robust infrastructure.</p>
        
        <div className="contact-container">
          <div className="contact-info">
            <div className="contact-card glass-card">
              <div className="contact-icon"><Mail size={24} /></div>
              <div>
                <h4>Email Me</h4>
                <p>ahirwarak2000@gmail.com</p>
              </div>
            </div>

            <div className="contact-card glass-card">
              <div className="contact-icon"><Phone size={24} /></div>
              <div>
                <h4>Call Me</h4>
                <p>+91 7566122341</p>
              </div>
            </div>
            
            <div className="contact-card glass-card">
              <div className="contact-icon"><MapPin size={24} /></div>
              <div>
                <h4>Location</h4>
                <p>Bhopal, Madhya Pradesh, India</p>
              </div>
            </div>
            
            <div className="social-links">
              <a href="https://www.linkedin.com/in/akash-ahirwar02/" target="_blank" rel="noreferrer" className="social-icon glass-card" title="LinkedIn">
                <Globe size={20} />
              </a>
              <a href="https://github.com/akash-ahirwar02" target="_blank" rel="noreferrer" className="social-icon glass-card" title="GitHub">
                <User size={20} />
              </a>
            </div>
          </div>
          
          <form className="contact-form glass-card" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" value={formData.name} onChange={handleChange} placeholder="John Doe" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" value={formData.email} onChange={handleChange} placeholder="john@example.com" required />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" rows="5" value={formData.message} onChange={handleChange} placeholder="How can I help you?" required></textarea>
            </div>
            <button type="submit" className="btn btn-primary w-100">Send Message</button>
            {showNotification && (
              <div style={{ color: '#10b981', marginTop: '1rem', textAlign: 'center', fontWeight: '500', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                <CheckCircle size={18} />
                <span>Message Sent Successfully!</span>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
