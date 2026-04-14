import React, { useState, useEffect, useRef } from 'react';

export default function Home({ prompt, setPrompt, generate, status, loading, onNavigate }) {
  const [selectedCategory, setSelectedCategory] = useState('general');
  const [customCategory, setCustomCategory] = useState('');
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [animateElements, setAnimateElements] = useState(false);
  const [floatingElements, setFloatingElements] = useState([]);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  // Removed website pages selection UI
  
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const formRef = useRef(null);

  const categories = [
    { value: 'general', label: '🎯 General Website', icon: '' },
    { value: 'portfolio', label: '👨‍💼 Portfolio', icon: '' },
    { value: 'education', label: '📚 Education', icon: '' },
    { value: 'health', label: ' Health & Medical', icon: '⚕️' },
    { value: 'ecommerce', label: ' E-commerce', icon: '🛍️' },
    { value: 'restaurant', label: '️ Restaurant', icon: '' },
    { value: 'realestate', label: ' Real Estate', icon: '🏘️' },
    { value: 'blog', label: '✍️ Blog', icon: '' },
    { value: 'nonprofit', label: ' Non-Profit', icon: '❤️' },
    { value: 'technology', label: ' Technology', icon: '' },
    { value: 'fitness', label: '💪 Fitness', icon: '🏋️' },
    { value: 'beauty', label: '✨ Beauty & Fashion', icon: '✨' },
    { value: 'others', label: '✨ Others (Custom)', icon: '🎨' }
  ];

  // Removed website pages templates and selection

  // Floating animation elements
  useEffect(() => {
    const elements = [];
    for (let i = 0; i < 20; i++) {
      elements.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 4 + 2,
        speed: Math.random() * 2 + 1,
        delay: Math.random() * 5
      });
    }
    setFloatingElements(elements);
  }, []);

  // Intersection Observer for animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setAnimateElements(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // No page list to update on category change

  const handleCategoryChange = (e) => {
    const value = e.target.value;
    setSelectedCategory(value);
    
    if (value === 'others') {
      setShowCustomInput(true);
      setCustomCategory('');
    } else {
      setShowCustomInput(false);
      setCustomCategory('');
    }
  };

  // Handle website generation with success message
  const handleGenerate = async () => {
    if (!prompt.trim()) {
      alert('Please describe your website idea first!');
      return;
    }

    try {
      await generate();
      
      // Show success message
      setSuccessMessage(`🎉 Amazing! Your ${selectedCategory} website has been generated successfully! 
      
      ✨ Features included:
      • Professional design with modern UI/UX
      • Responsive layout for all devices
      • Interactive navigation and smooth animations
      • Contact forms and call-to-action buttons
      • SEO-optimized structure
      
       Ready to customize in the Frontend Studio!`);
      
      setShowSuccessMessage(true);
      
      // Auto-hide after 8 seconds
      setTimeout(() => {
        setShowSuccessMessage(false);
      }, 8000);
      
      // Auto-scroll to Frontend Studio after 2 seconds
      setTimeout(() => {
        onNavigate('studio');
      }, 2000);
      
    } catch (error) {
      console.error('Generation failed:', error);
    }
  };

  const scrollToStudio = () => {
    onNavigate('studio');
  };

  const scrollToTemplates = () => {
    onNavigate('templates');
  };

  const handleExportDemo = () => {
    onNavigate('how');
  };

  // Removed togglePage as pages UI is removed

  // Removed page icons/descriptions

  return (
    <section id="hero" className="section" ref={heroRef}>
      {/* Floating Background Elements */}
      <div className="floating-elements" style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 1
      }}>
        {floatingElements.map((element) => (
          <div
            key={element.id}
            className="floating-element"
            style={{
              position: 'absolute',
              left: `${element.x}%`,
              top: `${element.y}%`,
              width: `${element.size}px`,
              height: `${element.size}px`,
              background: 'linear-gradient(45deg, var(--primary), transparent)',
              borderRadius: '50%',
              opacity: 0.3,
              animation: `float ${element.speed}s ease-in-out infinite`,
              animationDelay: `${element.delay}s`
            }}
          />
        ))}
      </div>

      {/* Gradient Background */}
      <div className="hero-background" style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'radial-gradient(circle at 20% 80%, rgba(58, 91, 255, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(45, 73, 223, 0.1) 0%, transparent 50%)',
        zIndex: 2
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 3 }}>
        <div className="hero">
          <div className="hero__content">
            {/* Animated Title */}
            <h1 
              className="hero__title"
              ref={titleRef}
              style={{
                opacity: animateElements ? 1 : 0,
                transform: animateElements ? 'translateY(0)' : 'translateY(30px)',
                transition: 'all 0.8s ease-out 0.2s'
              }}
            >
              Build Your Website with{' '}
              <span 
                className="gradient-text"
                style={{
                  background: 'linear-gradient(135deg, #3a5bff, #2d49df, #1e3a8a)',
                  backgroundSize: '200% 200%',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  animation: 'gradientShift 3s ease-in-out infinite',
                  display: 'inline-block'
                }}
              >
                AI
              </span>
            </h1>

            {/* Animated Subtitle */}
            <p 
              className="hero__subtitle"
              ref={subtitleRef}
              style={{
                opacity: animateElements ? 1 : 0,
                transform: animateElements ? 'translateY(0)' : 'translateY(30px)',
                transition: 'all 0.8s ease-out 0.4s'
              }}
            >
              Describe your idea and watch AI create a professional website in seconds. 
              No coding required - just tell us what you want!
            </p>
            
            {/* Animated Badges */}
            <div 
              className="hero__badges"
              style={{
                opacity: animateElements ? 1 : 0,
                transform: animateElements ? 'translateY(0)' : 'translateY(30px)',
                transition: 'all 0.8s ease-out 0.6s'
              }}
            >
              <button 
                className="badge-button animated-badge"
                onClick={scrollToStudio}
                style={{
                  background: 'linear-gradient(135deg, var(--primary), var(--primary-600))',
                  border: 'none',
                  padding: '12px 24px',
                  borderRadius: '25px',
                  color: 'white',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '500',
                  boxShadow: '0 4px 15px rgba(58, 91, 255, 0.3)',
                  transition: 'all 0.3s ease',
                  transform: 'translateY(0)',
                  animation: 'badgeFloat 3s ease-in-out infinite'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-3px)';
                  e.target.style.boxShadow = '0 8px 25px rgba(58, 91, 255, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 4px 15px rgba(58, 91, 255, 0.3)';
                }}
              >
                ⚡ Instant preview
              </button>
              
              <button 
                className="badge-button animated-badge"
                onClick={scrollToTemplates}
                style={{
                  background: 'linear-gradient(135deg, #10b981, #059669)',
                  border: 'none',
                  padding: '12px 24px',
                  borderRadius: '25px',
                  color: 'white',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '500',
                  boxShadow: '0 4px 15px rgba(16, 185, 129, 0.3)',
                  transition: 'all 0.3s ease',
                  transform: 'translateY(0)',
                  animation: 'badgeFloat 3s ease-in-out infinite 0.5s'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-3px)';
                  e.target.style.boxShadow = '0 8px 25px rgba(16, 185, 129, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 4px 15px rgba(16, 185, 129, 0.3)';
                }}
              >
                🎨 Brand-ready themes
              </button>
              
              <button 
                className="badge-button animated-badge"
                onClick={handleExportDemo}
                style={{
                  background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                  border: 'none',
                  padding: '12px 24px',
                  borderRadius: '25px',
                  color: 'white',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '500',
                  boxShadow: '0 4px 15px rgba(245, 158, 11, 0.3)',
                  transition: 'all 0.3s ease',
                  transform: 'translateY(0)',
                  animation: 'badgeFloat 3s ease-in-out infinite 1s'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-3px)';
                  e.target.style.boxShadow = '0 8px 25px rgba(245, 158, 11, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 4px 15px rgba(245, 158, 11, 0.3)';
                }}
              >
                📚 How it works
              </button>
            </div>

            {/* Animated Form */}
            <div 
              className="hero__form"
              ref={formRef}
              style={{
                opacity: animateElements ? 1 : 0,
                transform: animateElements ? 'translateY(0)' : 'translateY(30px)',
                transition: 'all 0.8s ease-out 0.8s'
              }}
            >
              {/* Enhanced Category Selection */}
              <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                <label htmlFor="category" style={{ 
                  display: 'block', 
                  marginBottom: '0.75rem', 
                  fontWeight: '600',
                  color: 'var(--text)',
                  fontSize: '16px'
                }}>
                  🎯 Choose Website Type:
                </label>
                <div className="category-selector" style={{
                  position: 'relative',
                  background: 'var(--card)',
                  borderRadius: '12px',
                  border: '2px solid var(--border)',
                  overflow: 'hidden',
                  transition: 'all 0.3s ease'
                }}>
                  <select
                    id="category"
                    value={selectedCategory}
                    onChange={handleCategoryChange}
                    style={{
                      width: '100%',
                      padding: '16px',
                      border: 'none',
                      background: 'transparent',
                      color: 'var(--text)',
                      fontSize: '16px',
                      cursor: 'pointer',
                      appearance: 'none',
                      backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'24\' height=\'24\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'currentColor\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpolyline points=\'6,9 12,15 18,9\'%3E%3C/polyline%3E%3C/svg%3E")',
                      backgroundRepeat: 'no-repeat',
                      backgroundPosition: 'right 16px center',
                      backgroundSize: '20px'
                    }}
                  >
                    {categories.map(category => (
                      <option key={category.value} value={category.value}>
                        {category.icon} {category.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Custom Category Input with Animation */}
              {showCustomInput && (
                <div 
                  className="form-group custom-category"
                  style={{ 
                    marginBottom: '1.5rem',
                    animation: 'slideDown 0.5s ease-out'
                  }}
                >
                  <label htmlFor="customCategory" style={{ 
                    display: 'block', 
                    marginBottom: '0.75rem', 
                    fontWeight: '600',
                    color: 'var(--text)',
                    fontSize: '16px'
                  }}>
                    ✨ Specify Your Website Type:
                  </label>
                  <input
                    type="text"
                    id="customCategory"
                    placeholder="e.g., Photography Studio, Law Firm, Travel Agency, etc."
                    value={customCategory}
                    onChange={(e) => setCustomCategory(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '16px',
                      border: '2px solid var(--border)',
                      borderRadius: '12px',
                      background: 'var(--bg)',
                      color: 'var(--text)',
                      fontSize: '16px',
                      transition: 'all 0.3s ease'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = 'var(--primary)';
                      e.target.style.boxShadow = '0 0 0 3px rgba(58, 91, 255, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = 'var(--border)';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                  <small style={{ 
                    color: 'var(--muted)', 
                    fontSize: '14px',
                    marginTop: '0.5rem',
                    display: 'block',
                    fontStyle: 'italic'
                  }}>
                    💡 Be specific! This helps AI generate better content for your website type.
                  </small>
                </div>
              )}

              {/* Removed Website Pages Selector */}

              {/* Enhanced Description Input */}
              <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                <label htmlFor="prompt" style={{ 
                  display: 'block', 
                  marginBottom: '0.75rem', 
                  fontWeight: '600',
                  color: 'var(--text)',
                  fontSize: '16px'
                }}>
                  ✍️ Describe your idea:
                </label>
                <textarea
                  id="prompt"
                  placeholder={
                    showCustomInput && customCategory.trim() 
                      ? `Describe your ${customCategory.trim()} website idea here...\n\nExamples:\n• "A modern ${customCategory.trim()} with online booking"\n• "Professional ${customCategory.trim()} services"\n• "Creative ${customCategory.trim()} portfolio"`
                      : selectedCategory === 'general' 
                        ? "Describe your website idea here...\n\nExamples:\n• \"A modern portfolio showcasing my design work\"\n• \"A restaurant website with online ordering\"\n• \"An educational platform for coding tutorials\""
                        : `Describe your ${categories.find(cat => cat.value === selectedCategory)?.label.split(' ')[1]} idea here...\n\nExamples:\n• "A modern ${categories.find(cat => cat.value === selectedCategory)?.label.split(' ')[1]} with online features"\n• "Professional ${categories.find(cat => cat.value === selectedCategory)?.label.split(' ')[1]} services"\n• "Creative ${categories.find(cat => cat.value === selectedCategory)?.label.split(' ')[1]} showcase"`
                  }
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  rows={4}
                  style={{
                    width: '100%',
                    padding: '16px',
                    border: '2px solid var(--border)',
                    borderRadius: '12px',
                    background: 'var(--bg)',
                    color: 'var(--text)',
                    fontSize: '16px',
                    resize: 'vertical',
                    fontFamily: 'inherit',
                    transition: 'all 0.3s ease',
                    minHeight: '120px'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = 'var(--primary)';
                    e.target.style.boxShadow = '0 0 0 3px rgba(58, 91, 255, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'var(--border)';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>

              {/* Enhanced Generate Button */}
              <button 
                className="btn btn-primary btn-large generate-btn"
                onClick={handleGenerate}
                disabled={loading || !prompt.trim() || (showCustomInput && !customCategory.trim())}
                style={{ 
                  width: '100%', 
                  marginTop: '1rem',
                  padding: '18px',
                  background: 'linear-gradient(135deg, var(--primary), var(--primary-600))',
                  color: 'white',
                  border: 'none',
                  borderRadius: '12px',
                  fontSize: '18px',
                  fontWeight: '600',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 8px 25px rgba(58, 91, 255, 0.3)',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                onMouseEnter={(e) => {
                  if (!loading) {
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 12px 35px rgba(58, 91, 255, 0.4)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!loading) {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 8px 25px rgba(58, 91, 255, 0.3)';
                  }
                }}
              >
                {loading ? (
                  <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}>
                    <div style={{
                      width: '20px',
                      height: '20px',
                      border: '2px solid transparent',
                      borderTop: '2px solid white',
                      borderRadius: '50%',
                      animation: 'spin 1s linear infinite'
                    }}></div>
                    Generating Your Website...
                  </span>
                ) : (
                  <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}>
                    🚀 Generate Website
                  </span>
                )}
              </button>

              {/* Enhanced Status Messages */}
              {status && (
                <div 
                  className="status-message"
                  style={{ 
                    marginTop: '1.5rem', 
                    padding: '16px', 
                    borderRadius: '12px',
                    background: status.type === 'error' 
                      ? 'linear-gradient(135deg, rgba(239, 68, 68, 0.1), rgba(220, 38, 38, 0.1))' 
                      : 'linear-gradient(135deg, rgba(34, 197, 94, 0.1), rgba(22, 163, 74, 0.1))',
                    color: status.type === 'error' ? '#ef4444' : '#22c55e',
                    textAlign: 'center',
                    border: `1px solid ${status.type === 'error' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(34, 197, 94, 0.2)'}`,
                    animation: 'slideUp 0.5s ease-out'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                    {status.type === 'error' ? '❌' : '✅'}
                    {status.message}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Success Message Modal */}
      {showSuccessMessage && (
        <div className="success-message-overlay">
          <div className="success-message-modal">
            <div className="success-icon">🎉</div>
            <h2>Website Generated Successfully!</h2>
            <div className="success-content">
              {successMessage.split('\n').map((line, index) => (
                <p key={index} className={line.startsWith('•') ? 'feature-item' : ''}>
                  {line}
                </p>
              ))}
            </div>
            <div className="success-actions">
              <button 
                className="btn btn-primary"
                onClick={() => {
                  setShowSuccessMessage(false);
                  onNavigate('studio');
                }}
              >
                🎨 Open Frontend Studio
              </button>
              <button 
                className="btn btn-secondary"
                onClick={() => setShowSuccessMessage(false)}
              >
                ✨ Generate Another
              </button>
            </div>
            <div className="success-progress">
              <div className="progress-bar">
                <div className="progress-fill"></div>
              </div>
              <span>Auto-opening Frontend Studio...</span>
            </div>
          </div>
        </div>
      )}

      {/* CSS for typing animation */}
      <style>{`
        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        
        @keyframes badgeFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
        
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        .hero__title {
          font-size: clamp(2.5rem, 5vw, 4rem);
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 1.5rem;
          text-align: center;
        }
        
        .hero__subtitle {
          font-size: clamp(1.1rem, 2.5vw, 1.3rem);
          color: var(--muted);
          text-align: center;
          margin-bottom: 2rem;
          max-width: 800px;
          margin-left: auto;
          margin-right: auto;
          line-height: 1.6;
        }
        
        .hero__badges {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
          justify-content: center;
          margin-bottom: 3rem;
        }
        
        .hero__form {
          max-width: 600px;
          margin: 0 auto;
          background: var(--card);
          padding: 2rem;
          border-radius: 20px;
          border: 1px solid var(--border);
          box-shadow: 0 20px 60px rgba(0,0,0,0.1);
          backdrop-filter: blur(10px);
        }
        
        .form-group {
          margin-bottom: 1.5rem;
        }
        
        .form-group label {
          display: block;
          margin-bottom: 0.75rem;
          font-weight: 600;
          color: var(--text);
          font-size: 16px;
        }
        
        .category-selector:hover {
          border-color: var(--primary);
          box-shadow: 0 0 0 3px rgba(58, 91, 255, 0.1);
        }
        
        .custom-category {
          animation: slideDown 0.5s ease-out;
        }
        
        .generate-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 35px rgba(58, 91, 255, 0.4);
        }
        
        .status-message {
          animation: slideUp 0.5s ease-out;
        }
        
        /* Success Message Modal */
        .success-message-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.8);
          backdrop-filter: blur(10px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10000;
          animation: fadeIn 0.3s ease;
        }

        .success-message-modal {
          background: white;
          border-radius: 20px;
          padding: 2rem;
          max-width: 600px;
          width: 90%;
          text-align: center;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          animation: slideUp 0.4s ease;
          position: relative;
          overflow: hidden;
        }

        .success-message-modal::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: linear-gradient(90deg, #10b981, #3b82f6, #8b5cf6, #f59e0b);
          animation: rainbow 2s linear infinite;
        }

        .success-icon {
          font-size: 4rem;
          margin-bottom: 1rem;
          animation: bounce 1s ease infinite;
        }

        .success-message-modal h2 {
          color: #1f2937;
          font-size: 1.8rem;
          margin-bottom: 1.5rem;
          font-weight: 700;
        }

        .success-content {
          text-align: left;
          margin-bottom: 2rem;
          max-height: 300px;
          overflow-y: auto;
        }

        .success-content p {
          margin-bottom: 0.5rem;
          color: #4b5563;
          line-height: 1.6;
        }

        .feature-item {
          color: #059669 !important;
          font-weight: 500;
          margin-left: 1rem;
        }

        .success-actions {
          display: flex;
          gap: 1rem;
          justify-content: center;
          margin-bottom: 1.5rem;
        }

        .success-actions .btn {
          padding: 12px 24px;
          border-radius: 10px;
          font-weight: 600;
          transition: all 0.3s ease;
          border: none;
          cursor: pointer;
        }

        .success-actions .btn-primary {
          background: linear-gradient(135deg, #10b981, #059669);
          color: white;
        }

        .success-actions .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(16, 185, 129, 0.3);
        }

        .success-actions .btn-secondary {
          background: #f3f4f6;
          color: #374151;
          border: 2px solid #e5e7eb;
        }

        .success-actions .btn-secondary:hover {
          background: #e5e7eb;
          transform: translateY(-2px);
        }

        .success-progress {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
        }

        .progress-bar {
          width: 100%;
          height: 6px;
          background: #e5e7eb;
          border-radius: 3px;
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #10b981, #3b82f6);
          animation: progressFill 8s linear forwards;
        }

        .success-progress span {
          font-size: 0.9rem;
          color: #6b7280;
        }

        /* Animations */
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slideUp {
          from { 
            opacity: 0;
            transform: translateY(30px) scale(0.9);
          }
          to { 
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-10px); }
          60% { transform: translateY(-5px); }
        }

        @keyframes rainbow {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        @keyframes progressFill {
          from { width: 0%; }
          to { width: 100%; }
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .hero__badges {
            flex-direction: column;
            align-items: center;
          }
          
          .hero__form {
            padding: 1.5rem;
            margin: 0 1rem;
          }

          .success-message-modal {
            padding: 1.5rem;
            margin: 1rem;
          }
          
          .success-actions {
            flex-direction: column;
          }
          
          .success-icon {
            font-size: 3rem;
          }
          
          .success-message-modal h2 {
            font-size: 1.5rem;
          }
        }
      `}</style>
    </section>
  );
}