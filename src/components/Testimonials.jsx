import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import './Testimonials.css';

const testimonials = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "Marketing Director",
    text: "The logo design and branding provided completely transformed our online presence. Truly modern and professional work!"
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Startup Founder",
    text: "Outstanding UI/UX work for our new web app. The attention to detail and understanding of modern design trends like glassmorphism was impressive."
  },
  {
    id: 3,
    name: "Jessica Rivera",
    role: "Content Creator",
    text: "Created beautiful social media custom posts and banners that perfectly matched my personal brand's vibe. Highly recommend for any creative work."
  }
];

const Testimonials = () => {
  return (
    <section className="testimonials-section">
      <div className="testimonials-header">
        <h2 className="section-title">Client <span className="text-gradient">Feedback</span></h2>
        <p className="section-subtitle">What people say about my work.</p>
      </div>

      <div className="testimonials-grid">
        {testimonials.map((testimonial, index) => (
          <motion.div 
            key={testimonial.id}
            className="testimonial-card glass apple-glow"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
          >
            <Quote className="quote-icon" size={32} />
            <p className="testimonial-text">"{testimonial.text}"</p>
            <div className="testimonial-author">
              <div className="author-avatar">
                {testimonial.name.charAt(0)}
              </div>
              <div className="author-info">
                <h4>{testimonial.name}</h4>
                <span>{testimonial.role}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
