import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { useIdeas } from '../context/IdeasContext';
import { useAuth } from '../context/AuthContext';
import './IdeaDetails.css';

const stripePromise = loadStripe('pk_test_TYooMQauvdEDq54NiTphI7jx');

const categoryColors = {
  'Movie': { bg: 'rgba(99, 102, 241, 0.2)', text: '#6366f1' },
  'Short Story': { bg: 'rgba(236, 72, 153, 0.2)', text: '#ec4899' },
  'Web Series': { bg: 'rgba(34, 211, 238, 0.2)', text: '#22d3ee' },
  'TV Show': { bg: 'rgba(245, 158, 11, 0.2)', text: '#f59e0b' },
  'Documentary': { bg: 'rgba(34, 197, 94, 0.2)', text: '#22c55e' },
};

function CheckoutForm({ idea, onClose, onSuccess }) {
  const stripe = useStripe();
  const elements = useElements();
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setProcessing(true);
    setError(null);

    setTimeout(() => {
      setProcessing(false);
      onSuccess();
    }, 2000);
  };

  return (
    <form onSubmit={handleSubmit} className="checkout-form">
      <div className="form-group">
        <label>Card Details</label>
        <div className="card-element-wrapper">
          <CardElement
            options={{
              style: {
                base: {
                  fontSize: '16px',
                  color: '#ffffff',
                  '::placeholder': { color: '#64748b' },
                },
                invalid: { color: '#ef4444' },
              },
            }}
          />
        </div>
      </div>

      {error && <div className="payment-error">{error}</div>}

      <div className="payment-summary">
        <div className="summary-row">
          <span>Idea Price</span>
          <span>${idea.price.toLocaleString()}</span>
        </div>
        <div className="summary-row total">
          <span>Total</span>
          <span>${idea.price.toLocaleString()}</span>
        </div>
      </div>

      <div className="checkout-actions">
        <button type="button" onClick={onClose} className="btn btn-secondary">
          Cancel
        </button>
        <button 
          type="submit" 
          className="btn btn-primary"
          disabled={!stripe || processing}
        >
          {processing ? 'Processing...' : `Pay $${idea.price.toLocaleString()}`}
        </button>
      </div>
    </form>
  );
}

export default function IdeaDetails() {
  const { id } = useParams();
  const { getIdeaById, incrementViews } = useIdeas();
  const { user, openAuth } = useAuth();
  const [showPayment, setShowPayment] = useState(false);
  const [showContact, setShowContact] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const idea = getIdeaById(id);

  useEffect(() => {
    if (idea) {
      incrementViews(idea.id);
    }
  }, [id]);

  if (!idea) {
    return (
      <div className="idea-details-page">
        <div className="container">
          <div className="not-found glass">
            <h2>Idea Not Found</h2>
            <p>The idea you're looking for doesn't exist</p>
            <Link to="/browse" className="btn btn-primary">Browse Ideas</Link>
          </div>
        </div>
      </div>
    );
  }

  const categoryStyle = categoryColors[idea.category] || categoryColors['Movie'];

  const handlePaymentSuccess = () => {
    setPaymentSuccess(true);
  };

  return (
    <div className="idea-details-page">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="idea-details"
        >
          <Link to="/browse" className="back-link">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
            Back to Browse
          </Link>

          <div className="details-grid">
            <div className="details-main">
              <motion.div 
                className="idea-header glass"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <span 
                  className="category-badge"
                  style={{ background: categoryStyle.bg, color: categoryStyle.text }}
                >
                  {idea.category}
                </span>
                <h1>{idea.title}</h1>
                <div className="idea-meta">
                  <div className="meta-item">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                      <circle cx="12" cy="12" r="3"/>
                    </svg>
                    {idea.views.toLocaleString()} views
                  </div>
                  <div className="meta-item">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                    </svg>
                    {idea.likes} likes
                  </div>
                  <div className="meta-item">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                      <line x1="16" y1="2" x2="16" y2="6"/>
                      <line x1="8" y1="2" x2="8" y2="6"/>
                      <line x1="3" y1="10" x2="21" y2="10"/>
                    </svg>
                    {idea.createdAt}
                  </div>
                </div>
              </motion.div>

              <motion.div 
                className="synopsis-section glass"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <h2>Synopsis</h2>
                <p>{idea.synopsis}</p>
              </motion.div>

              {idea.fullPlot && (
                <motion.div 
                  className="full-plot-section glass"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <h2>Full Plot</h2>
                  <p>{idea.fullPlot}</p>
                </motion.div>
              )}
            </div>

            <div className="details-sidebar">
              <motion.div 
                className="author-card glass"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
              >
                <img src={idea.author.avatar} alt={idea.author.name} className="author-avatar" />
                <h3>{idea.author.name}</h3>
                <p className="author-label">Idea Creator</p>
                
                {!user ? (
                  <button onClick={() => openAuth()} className="btn btn-primary full-width">
                    Login to View Contact
                  </button>
                ) : (
                  <button 
                    onClick={() => setShowContact(!showContact)}
                    className="btn btn-secondary full-width"
                  >
                    {showContact ? 'Hide Contact' : 'Show Contact'}
                  </button>
                )}

                {showContact && (
                  <motion.div 
                    className="contact-info"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                  >
                    <div className="contact-item">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                        <polyline points="22,6 12,13 2,6"/>
                      </svg>
                      {idea.author.email}
                    </div>
                    {idea.author.phone && (
                      <div className="contact-item">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                        </svg>
                        {idea.author.phone}
                      </div>
                    )}
                  </motion.div>
                )}
              </motion.div>

              <motion.div 
                className="price-card glass"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
              >
                <div className="price-label">Asking Price</div>
                <div className="price-value">${idea.price.toLocaleString()}</div>
                
                {paymentSuccess ? (
                  <div className="payment-success">
                    <div className="success-icon">✓</div>
                    <h3>Payment Successful!</h3>
                    <p>You can now contact the author</p>
                  </div>
                ) : (
                  <button 
                    onClick={() => user ? setShowPayment(true) : openAuth()}
                    className="btn btn-primary full-width"
                  >
                    Buy This Idea
                  </button>
                )}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>

      {showPayment && (
        <motion.div 
          className="payment-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setShowPayment(false)}
        >
          <motion.div 
            className="payment-modal glass"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="close-btn" onClick={() => setShowPayment(false)}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12"/>
              </svg>
            </button>

            <h2>Complete Your Purchase</h2>
            <p className="payment-subtitle">You're buying: <strong>{idea.title}</strong></p>

            <Elements stripe={stripePromise}>
              <CheckoutForm 
                idea={idea} 
                onClose={() => setShowPayment(false)}
                onSuccess={handlePaymentSuccess}
              />
            </Elements>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
