import React from 'react';
import { motion } from 'framer-motion';
import { Download, Mail } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  return (
    <motion.nav 
      className="navbar glass"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="navbar-container">
        <div className="logo text-gradient">
          Shivam <span style={{ color: '#fff' }}>Kumar.</span>
        </div>
        
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#portfolio">Works</a></li>
          <li><a href="#pricing">Pricing</a></li>
        </ul>
        
        <div className="nav-actions">
          <a href="/assets/cv.pdf" download className="btn-outline glass apple-glow">
            <Download size={16} /> Resume
          </a>
          <a href="#contact" className="btn-primary apple-glow">
            <Mail size={16} /> Hire Me
          </a>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
