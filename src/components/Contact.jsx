import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <motion.div 
          className="contact-info"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Let's <span className="text-gradient">Connect</span></h2>
          <p className="contact-desc">
            Whether you have a freelance project, a job opportunity, or just want to chat about design, feel free to reach out.
          </p>
          
          <div className="contact-methods">
            <div className="method-item">
              <div className="icon-wrapper glass">
                <Mail size={24} />
              </div>
              <div className="method-text">
                <span>Email Me</span>
                <a href="mailto:hello@example.com">hello@example.com</a>
              </div>
            </div>
            
            <div className="method-item">
              <div className="icon-wrapper glass">
                <MapPin size={24} />
              </div>
              <div className="method-text">
                <span>Location</span>
                <p>Remote / Worldwide</p>
              </div>
            </div>
          </div>
          
          <div className="social-links">
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-icon glass apple-glow">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="social-icon glass apple-glow">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
            </a>
          </div>
        </motion.div>
        
        <motion.form 
          className="contact-form glass apple-glow"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="form-group">
            <label htmlFor="name">Your Name</label>
            <input type="text" id="name" placeholder="John Doe" className="form-input" />
          </div>
          
          <div className="form-group">
            <label htmlFor="email">Your Email</label>
            <input type="email" id="email" placeholder="john@example.com" className="form-input" />
          </div>
          
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea id="message" rows="5" placeholder="Tell me about your project..." className="form-input"></textarea>
          </div>
          
          <button type="submit" className="btn-primary form-submit">
            Send Message
          </button>
        </motion.form>
      </div>
      
      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} My Portfolio. All rights reserved.</p>
      </footer>
    </section>
  );
};

export default Contact;
