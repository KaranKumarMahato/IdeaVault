import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Float, Icosahedron, Torus, Octahedron, MeshDistortMaterial } from '@react-three/drei';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import IdeaCard from '../components/IdeaCard';
import { useIdeas } from '../context/IdeasContext';
import './Home.css';

function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ec4899" />
      
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <mesh position={[-2, 1, -2]}>
          <Icosahedron args={[0.8, 0]}>
            <MeshDistortMaterial color="#6366f1" distort={0.3} speed={2} />
          </Icosahedron>
        </mesh>
      </Float>
      
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.8}>
        <mesh position={[2, -1, -1]}>
          <Torus args={[0.6, 0.2, 16, 32]}>
            <MeshDistortMaterial color="#ec4899" distort={0.2} speed={1.5} />
          </Torus>
        </mesh>
      </Float>
      
      <Float speed={2.5} rotationIntensity={0.4} floatIntensity={1.2}>
        <mesh position={[1.5, 1.5, -3]}>
          <Octahedron args={[0.5]}>
            <MeshDistortMaterial color="#22d3ee" distort={0.4} speed={2} />
          </Octahedron>
        </mesh>
      </Float>
      
      <Float speed={1.8} rotationIntensity={0.2} floatIntensity={0.6}>
        <mesh position={[-1.5, -1.5, -2]}>
          <Icosahedron args={[0.4, 0]}>
            <MeshDistortMaterial color="#f59e0b" distort={0.3} speed={1.8} />
          </Icosahedron>
        </mesh>
      </Float>
      
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
    </Canvas>
  );
}

const categories = [
  { name: 'All', icon: '✨' },
  { name: 'Movie', icon: '🎬' },
  { name: 'Short Story', icon: '📖' },
  { name: 'Web Series', icon: '📺' },
  { name: 'TV Show', icon: '📡' },
  { name: 'Documentary', icon: '🎥' },
];

const howItWorks = [
  {
    step: 1,
    title: 'Submit Your Idea',
    description: 'Share your creative story concept with all the details. Set your price and let the world discover it.',
    icon: '✍️'
  },
  {
    step: 2,
    title: 'Get Discovered',
    description: 'Directors and producers browse through ideas daily. Your story gets visibility to the right audience.',
    icon: '🔍'
  },
  {
    step: 3,
    title: 'Sell & Collaborate',
    description: 'Buyers reach out to purchase your idea. Negotiate terms and bring your story to life together.',
    icon: '🤝'
  }
];

export default function Home() {
  const { ideas } = useIdeas();
  const featuredIdeas = ideas.slice(0, 6);

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-canvas">
          <Suspense fallback={null}>
            <HeroScene />
          </Suspense>
        </div>
        
        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="hero-badge">
              <span className="badge-dot" />
              The Creative Marketplace
            </span>
          </motion.div>
          
          <motion.h1 
            className="hero-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Where <span className="gradient-text">Great Ideas</span><br />
            Meet Great Visionaries
          </motion.h1>
          
          <motion.p 
            className="hero-subtitle"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            The premier marketplace for creative story ideas. Connect writers with 
            filmmakers, producers, and content creators who bring stories to life.
          </motion.p>
          
          <motion.div 
            className="hero-buttons"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <Link to="/browse" className="btn btn-primary">
              Explore Ideas
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
            <Link to="/submit" className="btn btn-secondary">
              Submit Your Idea
            </Link>
          </motion.div>
          
          <motion.div 
            className="hero-stats"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <div className="stat">
              <span className="stat-number">2,500+</span>
              <span className="stat-label">Ideas Posted</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-number">850+</span>
              <span className="stat-label">Writers</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-number">320+</span>
              <span className="stat-label">Deals Closed</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section categories-section">
        <div className="container">
          <motion.div 
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2>Browse by Category</h2>
            <p>Find the perfect story idea for your next project</p>
          </motion.div>
          
          <div className="categories-grid">
            {categories.map((cat, index) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link 
                  to={cat.name === 'All' ? '/browse' : `/browse?category=${cat.name}`}
                  className="category-card glass"
                >
                  <span className="category-icon">{cat.icon}</span>
                  <span className="category-name">{cat.name}</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section featured-section">
        <div className="container">
          <motion.div 
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2>Featured Ideas</h2>
            <p>Discover trending story concepts from talented writers</p>
          </motion.div>
          
          <div className="ideas-grid">
            {featuredIdeas.map((idea, index) => (
              <IdeaCard key={idea.id} idea={idea} index={index} />
            ))}
          </div>
          
          <motion.div 
            className="view-all-container"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Link to="/browse" className="btn btn-secondary">
              View All Ideas
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="section how-section">
        <div className="container">
          <motion.div 
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2>How It Works</h2>
            <p>Three simple steps to turn your ideas into opportunities</p>
          </motion.div>
          
          <div className="how-grid">
            {howItWorks.map((item, index) => (
              <motion.div
                key={item.step}
                className="how-card glass"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
              >
                <div className="step-number">{item.step}</div>
                <div className="how-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                {index < howItWorks.length - 1 && (
                  <div className="how-arrow">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section cta-section">
        <motion.div 
          className="cta-container glass"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <div className="cta-content">
            <h2>Ready to Share Your Story?</h2>
            <p>Join thousands of writers who have found buyers for their creative ideas</p>
            <Link to="/submit" className="btn btn-primary">
              Submit Your Idea Today
            </Link>
          </div>
        </motion.div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <span className="logo-text">Idea<span className="gradient-text">Vault</span></span>
              <p>Connecting creative minds with visionary storytellers.</p>
            </div>
            <div className="footer-links">
              <div className="footer-column">
                <h4>Platform</h4>
                <Link to="/browse">Browse Ideas</Link>
                <Link to="/submit">Submit Idea</Link>
              </div>
              <div className="footer-column">
                <h4>Company</h4>
                <a href="#">About Us</a>
                <a href="#">Contact</a>
              </div>
              <div className="footer-column">
                <h4>Legal</h4>
                <a href="#">Privacy</a>
                <a href="#">Terms</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2026 IdeaVault. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
