import React, { Suspense } from 'react';
import { motion } from 'framer-motion';
import Spline from '@splinetool/react-spline';
import { ArrowRight } from 'lucide-react';
import ErrorBoundary from './ErrorBoundary';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <motion.div 
          className="hero-text"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <motion.div 
            className="badge glass"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <span className="dot"></span> Available for Freelance
          </motion.div>
          
          <h1 className="title">
            Hi, I'm <br />
            <span className="text-gradient">Shivam Kumar</span>.
          </h1>
          
          <p className="subtitle">
            I'm a Graphic, UI/UX Designer with 1 year of experience creating beautiful, modern, and engaging visual experiences.
          </p>
          
          <div className="hero-actions">
            <a href="#portfolio" className="btn-primary apple-glow">
              View My Work <ArrowRight size={18} />
            </a>
            <div className="stats">
              <div className="stat-item">
                <span className="stat-num">1+</span>
                <span className="stat-text">Years Exp.</span>
              </div>
              <div className="stat-item">
                <span className="stat-num">20+</span>
                <span className="stat-text">Projects</span>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="hero-3d"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.5 }}
        >
          <div className="illustration-container glass apple-glow">
            <img 
              src="/assets/hero_illustration.png" 
              alt="UI/UX Designer Illustration" 
              style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '24px' }}
            />
          </div>
        </motion.div>
      </div>
      
      {/* Background glow effects */}
      <div className="glow-orb orb-1"></div>
      <div className="glow-orb orb-2"></div>
    </section>
  );
};

export default Hero;
