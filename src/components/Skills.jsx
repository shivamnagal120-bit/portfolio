import React from 'react';
import { motion } from 'framer-motion';
import './Skills.css';

const SKILLS = [
  "Photoshop", "Figma", "Illustrator", "Adobe XD", "Canva", 
  "Corel Draw", "Sketch", "Logo Design", "Banners", "Presentations", 
  "Mockups", "Brochures"
];

const Skills = () => {
  return (
    <section className="skills-section">
      <div className="skills-header">
        <h2 className="section-title">My <span className="text-gradient">Arsenal</span></h2>
        <p className="section-subtitle">Tools & skills I use to bring ideas to life.</p>
      </div>

      <div className="marquee-container">
        <div className="marquee-content">
          {[...SKILLS, ...SKILLS].map((skill, index) => (
            <div key={index} className="skill-card glass apple-glow">
              {skill}
            </div>
          ))}
        </div>
      </div>
      
      <div className="marquee-container reverse">
        <div className="marquee-content reverse-anim">
          {[...SKILLS, ...SKILLS].reverse().map((skill, index) => (
            <div key={index} className="skill-card glass apple-glow">
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
