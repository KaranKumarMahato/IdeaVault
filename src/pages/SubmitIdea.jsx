import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useIdeas } from '../context/IdeasContext';
import './SubmitIdea.css';

const categories = ['Movie', 'Short Story', 'Web Series', 'TV Show', 'Documentary'];

const steps = [
  { id: 1, title: 'Basic Info', icon: '📝' },
  { id: 2, title: 'Story Details', icon: '📖' },
  { id: 3, title: 'Pricing & Contact', icon: '💰' },
];

export default function SubmitIdea() {
  const { user, openAuth } = useAuth();
  const { addIdea } = useIdeas();
  const navigate = useNavigate();
  
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    synopsis: '',
    fullPlot: '',
    price: '',
    email: '',
    phone: ''
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validateStep = (step) => {
    const newErrors = {};
    if (step === 1) {
      if (!formData.title.trim()) newErrors.title = 'Title is required';
      if (!formData.category) newErrors.category = 'Category is required';
    } else if (step === 2) {
      if (!formData.synopsis.trim()) newErrors.synopsis = 'Synopsis is required';
      if (formData.synopsis.length > 500) newErrors.synopsis = 'Synopsis must be under 500 characters';
    } else if (step === 3) {
      if (!formData.price || formData.price <= 0) newErrors.price = 'Valid price is required';
      if (!formData.email.trim()) newErrors.email = 'Email is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    setCurrentStep(currentStep - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateStep(3)) return;

    if (!user) {
      openAuth('signup');
      return;
    }

    const newIdea = addIdea({
      ...formData,
      price: parseInt(formData.price),
      author: {
        name: user.name,
        email: formData.email,
        phone: formData.phone || '',
        avatar: user.avatar
      }
    });

    navigate(`/idea/${newIdea.id}`);
  };

  if (!user) {
    return (
      <div className="submit-page">
        <div className="container">
          <motion.div 
            className="auth-required glass"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="auth-required-icon">🔐</div>
            <h2>Sign Up Required</h2>
            <p>You need to create an account to submit your creative ideas</p>
            <div className="auth-required-buttons">
              <button onClick={() => openAuth('login')} className="btn btn-secondary">
                Login
              </button>
              <button onClick={() => openAuth('signup')} className="btn btn-primary">
                Sign Up
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="submit-page">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="submit-header"
        >
          <h1>Submit Your <span className="gradient-text">Idea</span></h1>
          <p>Share your creative story with the world</p>
        </motion.div>

        <div className="steps-indicator">
          {steps.map((step, index) => (
            <div 
              key={step.id} 
              className={`step ${currentStep >= step.id ? 'active' : ''} ${currentStep > step.id ? 'completed' : ''}`}
            >
              <div className="step-icon">
                {currentStep > step.id ? '✓' : step.icon}
              </div>
              <span className="step-title">{step.title}</span>
              {index < steps.length - 1 && <div className="step-line" />}
            </div>
          ))}
        </div>

        <motion.form 
          onSubmit={handleSubmit}
          className="submit-form glass"
        >
          <AnimatePresence mode="wait">
            {currentStep === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="form-step"
              >
                <h2>Basic Information</h2>
                
                <div className="form-group">
                  <label>Idea Title *</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Enter a catchy title for your idea"
                    className={errors.title ? 'error' : ''}
                  />
                  {errors.title && <span className="error-text">{errors.title}</span>}
                </div>

                <div className="form-group">
                  <label>Category *</label>
                  <div className="category-options">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        className={`category-option ${formData.category === cat ? 'selected' : ''}`}
                        onClick={() => setFormData({ ...formData, category: cat })}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                  {errors.category && <span className="error-text">{errors.category}</span>}
                </div>
              </motion.div>
            )}

            {currentStep === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="form-step"
              >
                <h2>Story Details</h2>
                
                <div className="form-group">
                  <label>Synopsis * ({formData.synopsis.length}/500)</label>
                  <textarea
                    name="synopsis"
                    value={formData.synopsis}
                    onChange={handleChange}
                    placeholder="Brief summary of your story idea (max 500 characters)"
                    rows={4}
                    className={errors.synopsis ? 'error' : ''}
                  />
                  {errors.synopsis && <span className="error-text">{errors.synopsis}</span>}
                </div>

                <div className="form-group">
                  <label>Full Plot (Optional)</label>
                  <textarea
                    name="fullPlot"
                    value={formData.fullPlot}
                    onChange={handleChange}
                    placeholder="Detailed plot outline if available"
                    rows={8}
                  />
                </div>
              </motion.div>
            )}

            {currentStep === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="form-step"
              >
                <h2>Pricing & Contact</h2>
                
                <div className="form-group">
                  <label>Asking Price (USD) *</label>
                  <div className="price-input">
                    <span className="currency">$</span>
                    <input
                      type="number"
                      name="price"
                      value={formData.price}
                      onChange={handleChange}
                      placeholder="2500"
                      min="1"
                      className={errors.price ? 'error' : ''}
                    />
                  </div>
                  {errors.price && <span className="error-text">{errors.price}</span>}
                  <span className="hint">Set a fair price for your creative work</span>
                </div>

                <div className="form-group">
                  <label>Contact Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className={errors.email ? 'error' : ''}
                  />
                  {errors.email && <span className="error-text">{errors.email}</span>}
                </div>

                <div className="form-group">
                  <label>Phone Number (Optional)</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="form-actions">
            {currentStep > 1 && (
              <button type="button" onClick={handleBack} className="btn btn-secondary">
                Back
              </button>
            )}
            {currentStep < 3 ? (
              <button type="button" onClick={handleNext} className="btn btn-primary">
                Continue
              </button>
            ) : (
              <motion.button
                type="submit"
                className="btn btn-primary submit-btn"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Submit Idea
              </motion.button>
            )}
          </div>
        </motion.form>
      </div>
    </div>
  );
}
