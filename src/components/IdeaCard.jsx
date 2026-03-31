import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './IdeaCard.css';

const categoryColors = {
  'Movie': { bg: 'rgba(99, 102, 241, 0.2)', text: '#6366f1' },
  'Short Story': { bg: 'rgba(236, 72, 153, 0.2)', text: '#ec4899' },
  'Web Series': { bg: 'rgba(34, 211, 238, 0.2)', text: '#22d3ee' },
  'TV Show': { bg: 'rgba(245, 158, 11, 0.2)', text: '#f59e0b' },
  'Documentary': { bg: 'rgba(34, 197, 94, 0.2)', text: '#22c55e' },
};

export default function IdeaCard({ idea, index = 0 }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
  };

  const categoryStyle = categoryColors[idea.category] || categoryColors['Movie'];

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="idea-card glass"
      style={{ '--category-bg': categoryStyle.bg, '--category-text': categoryStyle.text }}
    >
      <div className="card-header">
        <span 
          className="category-badge"
          style={{ background: categoryStyle.bg, color: categoryStyle.text }}
        >
          {idea.category}
        </span>
        <div className="card-actions">
          <button className="action-btn" title="Save">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
            </svg>
          </button>
        </div>
      </div>

      <Link to={`/idea/${idea.id}`} className="card-content">
        <h3 className="idea-title">{idea.title}</h3>
        <p className="idea-synopsis">{idea.synopsis}</p>
      </Link>

      <div className="card-footer">
        <div className="author-info">
          <img src={idea.author.avatar} alt={idea.author.name} className="author-avatar" />
          <span className="author-name">{idea.author.name}</span>
        </div>
        
        <div className="price-tag">
          <span className="price-label">Price</span>
          <span className="price-value">${idea.price.toLocaleString()}</span>
        </div>
      </div>

      <div className="card-stats">
        <div className="stat-item">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
            <circle cx="12" cy="12" r="3"/>
          </svg>
          <span>{idea.views.toLocaleString()}</span>
        </div>
        <div className="stat-item">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
          <span>{idea.likes}</span>
        </div>
      </div>

      <Link to={`/idea/${idea.id}`} className="view-btn">
        View Details
      </Link>
    </motion.div>
  );
}
