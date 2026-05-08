import React, { useRef, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, X, FileText, Search } from 'lucide-react';
import { projects } from '../data/projects';
import './Portfolio.css';

const FilterChip = ({ category, active, onClick }) => (
  <button 
    className={`filter-chip ${active ? 'active' : ''}`}
    onClick={() => onClick(category)}
  >
    {category}
  </button>
);

const ProjectCard = ({ project, onImageClick }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3 }}
      className="portfolio-card glass apple-glow"
      onClick={() => project.type === 'pdf' ? window.open(project.image, '_blank') : onImageClick(project.image)}
    >
      <div className="card-image">
        {project.type === 'pdf' ? (
          <div className="pdf-placeholder">
            <FileText size={48} className="pdf-icon" />
            <span>PDF Document</span>
          </div>
        ) : (
          <img 
            src={project.image} 
            alt={project.title} 
            className="portfolio-img"
            loading="lazy"
          />
        )}
        <div className="card-overlay">
          <span className="view-text">{project.type === 'pdf' ? 'Open PDF' : 'View Image'}</span>
        </div>
      </div>
      
    </motion.div>
  );
};

const Portfolio = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = useMemo(() => {
    const cats = ['All', ...new Set(projects.map(p => p.category))];
    return cats;
  }, []);

  const filteredProjects = useMemo(() => {
    return projects.filter(p => {
      const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
      const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           p.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section className="portfolio-section" id="portfolio">
      <div className="portfolio-header">
        <h2 className="section-title">Creative <span className="text-gradient">Portfolio</span></h2>
        <p className="section-subtitle">A collection of {projects.length} curated design works and projects.</p>
      </div>

      <div className="portfolio-controls">
        <div className="search-bar glass">
          <Search size={18} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search projects..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div className="filter-container">
          {categories.map(cat => (
            <FilterChip 
              key={cat} 
              category={cat} 
              active={activeCategory === cat} 
              onClick={setActiveCategory} 
            />
          ))}
        </div>
      </div>
      
      <motion.div layout className="portfolio-grid">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} onImageClick={setSelectedImage} />
          ))}
        </AnimatePresence>
      </motion.div>

      {filteredProjects.length === 0 && (
        <div className="no-results">
          <p>No projects found matching your criteria.</p>
        </div>
      )}

      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            className="lightbox-overlay glass"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <button className="lightbox-close" onClick={() => setSelectedImage(null)}>
              <X size={28} />
            </button>
            <motion.img 
              src={selectedImage}
              alt="Expanded project view"
              className="lightbox-image"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Portfolio;

