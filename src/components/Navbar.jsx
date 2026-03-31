import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import AuthModal from './AuthModal';
import './Navbar.css';

export default function Navbar() {
  const { user, logout, showAuthModal, openAuth, closeAuth, authMode, setAuthMode } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/browse', label: 'Browse Ideas' },
    { path: '/submit', label: 'Submit Idea' },
  ];

  return (
    <>
      <motion.nav 
        className={`navbar ${scrolled ? 'scrolled' : ''}`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="navbar-container">
          <Link to="/" className="navbar-logo">
            <motion.div 
              className="logo-icon"
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.5 }}
            >
              <svg viewBox="0 0 40 40" fill="none">
                <path d="M20 4L36 12V28L20 36L4 28V12L20 4Z" stroke="url(#logoGradient)" strokeWidth="2" fill="none"/>
                <path d="M20 12L28 16V24L20 28L12 24V16L20 12Z" fill="url(#logoGradient)"/>
                <defs>
                  <linearGradient id="logoGradient" x1="4" y1="4" x2="36" y2="36">
                    <stop stopColor="#6366f1"/>
                    <stop offset="1" stopColor="#ec4899"/>
                  </linearGradient>
                </defs>
              </svg>
            </motion.div>
            <span className="logo-text">Idea<span className="gradient-text">Vault</span></span>
          </Link>

          <div className="navbar-links">
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path}
                className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
              >
                {link.label}
                {location.pathname === link.path && (
                  <motion.div 
                    className="active-underline"
                    layoutId="navbar-underline"
                  />
                )}
              </Link>
            ))}
          </div>

          <div className="navbar-auth">
            {user ? (
              <div className="user-menu">
                <motion.img 
                  src={user.avatar} 
                  alt={user.name}
                  className="user-avatar"
                  whileHover={{ scale: 1.05 }}
                />
                <span className="user-name">{user.name}</span>
                <button onClick={logout} className="btn btn-secondary logout-btn">
                  Logout
                </button>
              </div>
            ) : (
              <div className="auth-buttons">
                <button onClick={() => openAuth('login')} className="btn btn-secondary">
                  Login
                </button>
                <button onClick={() => openAuth('signup')} className="btn btn-primary">
                  Sign Up
                </button>
              </div>
            )}
          </div>

          <button 
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <motion.span
              animate={mobileMenuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            />
            <motion.span
              animate={mobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
            />
            <motion.span
              animate={mobileMenuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
            />
          </button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              className="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              {navLinks.map((link) => (
                <Link 
                  key={link.path} 
                  to={link.path}
                  className={`mobile-nav-link ${location.pathname === link.path ? 'active' : ''}`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="mobile-auth-buttons">
                {user ? (
                  <button onClick={logout} className="btn btn-secondary">
                    Logout
                  </button>
                ) : (
                  <>
                    <button onClick={() => openAuth('login')} className="btn btn-secondary">
                      Login
                    </button>
                    <button onClick={() => openAuth('signup')} className="btn btn-primary">
                      Sign Up
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      <AnimatePresence>
        {showAuthModal && (
          <AuthModal 
            mode={authMode} 
            onClose={closeAuth}
            onModeChange={setAuthMode}
          />
        )}
      </AnimatePresence>
    </>
  );
}
