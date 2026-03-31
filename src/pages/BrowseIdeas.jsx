import { useState } from 'react';
import { motion } from 'framer-motion';
import { useIdeas } from '../context/IdeasContext';
import IdeaCard from '../components/IdeaCard';
import './BrowseIdeas.css';

const categories = ['All', 'Movie', 'Short Story', 'Web Series', 'TV Show', 'Documentary'];
const sortOptions = [
  { value: 'latest', label: 'Latest' },
  { value: 'popular', label: 'Most Popular' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
];

export default function BrowseIdeas() {
  const { filteredIdeas, filters, setFilters } = useIdeas();
  const [searchInput, setSearchInput] = useState(filters.search);

  const handleSearch = (e) => {
    e.preventDefault();
    setFilters({ ...filters, search: searchInput });
  };

  const ideas = filteredIdeas();

  return (
    <div className="browse-page">
      <section className="browse-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="browse-hero-content"
          >
            <h1>Discover <span className="gradient-text">Creative Ideas</span></h1>
            <p>Browse through hundreds of story concepts from talented writers worldwide</p>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            onSubmit={handleSearch}
            className="search-form"
          >
            <div className="search-input-wrapper">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/>
                <path d="M21 21l-4.35-4.35"/>
              </svg>
              <input
                type="text"
                placeholder="Search ideas by title or keyword..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-primary">Search</button>
          </motion.form>
        </div>
      </section>

      <section className="browse-content">
        <div className="container">
          <div className="browse-filters">
            <div className="filter-group">
              <label>Category</label>
              <div className="category-pills">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    className={`category-pill ${filters.category === cat ? 'active' : ''}`}
                    onClick={() => setFilters({ ...filters, category: cat })}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <label>Sort By</label>
              <select
                value={filters.sort}
                onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
                className="sort-select"
              >
                {sortOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="results-info">
            <span>{ideas.length} ideas found</span>
          </div>

          {ideas.length > 0 ? (
            <div className="ideas-grid">
              {ideas.map((idea, index) => (
                <IdeaCard key={idea.id} idea={idea} index={index} />
              ))}
            </div>
          ) : (
            <motion.div 
              className="no-results glass"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="no-results-icon">🔍</div>
              <h3>No ideas found</h3>
              <p>Try adjusting your search or filters</p>
              <button 
                className="btn btn-secondary"
                onClick={() => {
                  setFilters({ category: 'All', search: '', sort: 'latest' });
                  setSearchInput('');
                }}
              >
                Clear Filters
              </button>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
