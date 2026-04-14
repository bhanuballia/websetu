// C:\Users\User\Desktop\websetu\frontend\src\components/Templates.jsx
import React, { useState, useEffect, useRef } from 'react';

export default function Templates({ setPrompt, onNavigate }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [hoveredTemplate, setHoveredTemplate] = useState(null);
  const [animateElements, setAnimateElements] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const filterRef = useRef(null);

  const templates = [
    // Portfolio Templates
    {
      id: 'portfolio-modern',
      title: 'Modern Portfolio',
      category: 'portfolio',
      description: 'Clean, professional portfolio with case studies and skills.',
      prompt: 'A modern portfolio website for a UX designer with case studies, skills grid, testimonials, and a contact form. Use a clean, minimalist design.',
      gradient: 't1',
      color: '#3a5bff',
      features: ['Case Studies', 'Skills Grid', 'Testimonials', 'Contact Form'],
      difficulty: 'Beginner',
      popularity: '⭐⭐⭐⭐⭐',
      image: '🎨'
    },
    {
      id: 'portfolio-creative',
      title: 'Creative Portfolio',
      category: 'portfolio',
      description: 'Bold, artistic portfolio showcasing creative work.',
      prompt: 'A creative portfolio website for an artist with a gallery layout, project showcases, and an artistic design aesthetic.',
      gradient: 't2',
      color: '#10b981',
      features: ['Gallery Layout', 'Project Showcase', 'Artistic Design', 'Creative Elements'],
      difficulty: 'Intermediate',
      popularity: '⭐⭐⭐⭐',
      image: '🎭'
    },

    // Education Templates
    {
      id: 'education-platform',
      title: 'Learning Platform',
      category: 'education',
      description: 'Online course platform with video lessons and quizzes.',
      prompt: 'An educational website for online courses with video lessons, course catalog, student dashboard, and progress tracking.',
      gradient: 't3',
      color: '#8b5cf6',
      features: ['Video Lessons', 'Course Catalog', 'Student Dashboard', 'Progress Tracking'],
      difficulty: 'Advanced',
      popularity: '⭐⭐⭐⭐⭐',
      image: '📚'
    },
    {
      id: 'school-website',
      title: 'School Website',
      category: 'education',
      description: 'Professional school website with news and resources.',
      prompt: 'A school website with news updates, faculty profiles, student resources, and event calendar.',
      gradient: 't4',
      color: '#f59e0b',
      features: ['News Updates', 'Faculty Profiles', 'Student Resources', 'Event Calendar'],
      difficulty: 'Intermediate',
      popularity: '⭐⭐⭐⭐',
      image: '🏫'
    },

    // Health & Medical Templates
    {
      id: 'medical-clinic',
      title: 'Medical Clinic',
      category: 'health',
      description: 'Healthcare website with appointment booking and services.',
      prompt: 'A medical clinic website with doctor profiles, appointment booking system, services list, and patient resources.',
      gradient: 't5',
      color: '#ef4444',
      features: ['Doctor Profiles', 'Appointment Booking', 'Services List', 'Patient Resources'],
      difficulty: 'Intermediate',
      popularity: '⭐⭐⭐⭐⭐',
      image: '🏥'
    },
    {
      id: 'fitness-center',
      title: 'Fitness Center',
      category: 'health',
      description: 'Gym website with class schedules and membership info.',
      prompt: 'A fitness center website with class schedules, trainer profiles, membership plans, and workout tips.',
      gradient: 't6',
      color: '#06b6d4',
      features: ['Class Schedules', 'Trainer Profiles', 'Membership Plans', 'Workout Tips'],
      difficulty: 'Intermediate',
      popularity: '⭐⭐⭐⭐',
      image: '💪'
    },

    // E-commerce Templates
    {
      id: 'online-store',
      title: 'Online Store',
      category: 'ecommerce',
      description: 'Full e-commerce site with product catalog and cart.',
      prompt: 'An e-commerce website with product catalog, shopping cart, user accounts, and secure checkout.',
      gradient: 't7',
      color: '#84cc16',
      features: ['Product Catalog', 'Shopping Cart', 'User Accounts', 'Secure Checkout'],
      difficulty: 'Advanced',
      popularity: '⭐⭐⭐⭐⭐',
      image: '🛍️'
    },
    {
      id: 'dropshipping',
      title: 'Dropshipping Store',
      category: 'ecommerce',
      description: 'Dropshipping business with trending products.',
      prompt: 'A dropshipping store website with trending products, customer reviews, and mobile-optimized shopping experience.',
      gradient: 't8',
      color: '#f97316',
      features: ['Trending Products', 'Customer Reviews', 'Mobile Optimized', 'Quick Checkout'],
      difficulty: 'Intermediate',
      popularity: '⭐⭐⭐⭐',
      image: '📦'
    },

    // Restaurant Templates
    {
      id: 'restaurant-elegant',
      title: 'Elegant Restaurant',
      category: 'restaurant',
      description: 'Fine dining restaurant with online reservations.',
      prompt: 'An elegant restaurant website with menu showcase, online reservation system, location map, and customer testimonials.',
      gradient: 't9',
      color: '#ec4899',
      features: ['Menu Showcase', 'Online Reservations', 'Location Map', 'Customer Reviews'],
      difficulty: 'Intermediate',
      popularity: '⭐⭐⭐⭐⭐',
      image: '🍽️'
    },
    {
      id: 'cafe-cozy',
      title: 'Cozy Cafe',
      category: 'restaurant',
      description: 'Warm cafe website with menu and atmosphere.',
      prompt: 'A cozy cafe website with warm atmosphere, menu items, location details, and social media integration.',
      gradient: 't10',
      color: '#a855f7',
      features: ['Warm Atmosphere', 'Menu Items', 'Location Details', 'Social Media'],
      difficulty: 'Beginner',
      popularity: '⭐⭐⭐⭐',
      image: '☕'
    },

    // Real Estate Templates
    {
      id: 'real-estate-agency',
      title: 'Real Estate Agency',
      category: 'realestate',
      description: 'Property listings with search and contact forms.',
      prompt: 'A real estate agency website with property listings, search filters, agent profiles, and mortgage calculator.',
      gradient: 't11',
      color: '#14b8a6',
      features: ['Property Listings', 'Search Filters', 'Agent Profiles', 'Mortgage Calculator'],
      difficulty: 'Advanced',
      popularity: '⭐⭐⭐⭐⭐',
      image: '🏠'
    },
    {
      id: 'property-developer',
      title: 'Property Developer',
      category: 'realestate',
      description: 'New development showcase with virtual tours.',
      prompt: 'A property developer website showcasing new developments with virtual tours, floor plans, and investment opportunities.',
      gradient: 't12',
      color: '#f43f5e',
      features: ['Virtual Tours', 'Floor Plans', 'Investment Info', 'Development Showcase'],
      difficulty: 'Advanced',
      popularity: '⭐⭐⭐⭐',
      image: '🏗️'
    },

    // Blog Templates
    {
      id: 'personal-blog',
      title: 'Personal Blog',
      category: 'blog',
      description: 'Personal blog with categories and comments.',
      prompt: 'A personal blog website with article categories, comment system, author profile, and newsletter signup.',
      gradient: 't13',
      color: '#8b5cf6',
      features: ['Article Categories', 'Comment System', 'Author Profile', 'Newsletter Signup'],
      difficulty: 'Beginner',
      popularity: '⭐⭐⭐⭐',
      image: '✍️'
    },
    {
      id: 'tech-blog',
      title: 'Tech Blog',
      category: 'blog',
      description: 'Technology blog with tutorials and reviews.',
      prompt: 'A technology blog with tutorial articles, product reviews, code snippets, and developer resources.',
      gradient: 't14',
      color: '#06b6d4',
      features: ['Tutorial Articles', 'Product Reviews', 'Code Snippets', 'Developer Resources'],
      difficulty: 'Intermediate',
      popularity: '⭐⭐⭐⭐⭐',
      image: '💻'
    },

    // Non-Profit Templates
    {
      id: 'charity-organization',
      title: 'Charity Organization',
      category: 'nonprofit',
      description: 'Non-profit website with donation system.',
      prompt: 'A charity organization website with mission statement, donation system, volunteer signup, and impact stories.',
      gradient: 't15',
      color: '#10b981',
      features: ['Mission Statement', 'Donation System', 'Volunteer Signup', 'Impact Stories'],
      difficulty: 'Intermediate',
      popularity: '⭐⭐⭐⭐',
      image: '❤️'
    },
    {
      id: 'community-center',
      title: 'Community Center',
      category: 'nonprofit',
      description: 'Community center with events and programs.',
      prompt: 'A community center website with event calendar, program information, volunteer opportunities, and community news.',
      gradient: 't16',
      color: '#f59e0b',
      features: ['Event Calendar', 'Program Info', 'Volunteer Opportunities', 'Community News'],
      difficulty: 'Beginner',
      popularity: '⭐⭐⭐⭐',
      image: '🏘️'
    },

    // Technology Templates
    {
      id: 'saas-startup',
      title: 'SaaS Startup',
      category: 'technology',
      description: 'Software service with pricing and demos.',
      prompt: 'A SaaS startup website with product features, pricing plans, demo videos, and customer testimonials.',
      gradient: 't17',
      color: '#3a5bff',
      features: ['Product Features', 'Pricing Plans', 'Demo Videos', 'Customer Testimonials'],
      difficulty: 'Advanced',
      popularity: '⭐⭐⭐⭐⭐',
      image: '🚀'
    },
    {
      id: 'tech-consultancy',
      title: 'Tech Consultancy',
      category: 'technology',
      description: 'IT consulting services and expertise.',
      prompt: 'A technology consultancy website with service offerings, case studies, team expertise, and client testimonials.',
      gradient: 't18',
      color: '#8b5cf6',
      features: ['Service Offerings', 'Case Studies', 'Team Expertise', 'Client Testimonials'],
      difficulty: 'Intermediate',
      popularity: '⭐⭐⭐⭐',
      image: '🔧'
    },

    // Beauty & Fashion Templates
    {
      id: 'beauty-salon',
      title: 'Beauty Salon',
      category: 'beauty',
      description: 'Salon website with services and booking.',
      prompt: 'A beauty salon website with service menu, online booking system, stylist profiles, and beauty tips blog.',
      gradient: 't19',
      color: '#ec4899',
      features: ['Service Menu', 'Online Booking', 'Stylist Profiles', 'Beauty Tips Blog'],
      difficulty: 'Intermediate',
      popularity: '⭐⭐⭐⭐',
      image: '💄'
    },
    {
      id: 'fashion-boutique',
      title: 'Fashion Boutique',
      category: 'beauty',
      description: 'Fashion store with lookbook and shopping.',
      prompt: 'A fashion boutique website with lookbook gallery, product collections, size guide, and fashion blog.',
      gradient: 't20',
      color: '#f43f5e',
      features: ['Lookbook Gallery', 'Product Collections', 'Size Guide', 'Fashion Blog'],
      difficulty: 'Intermediate',
      popularity: '⭐⭐⭐⭐⭐',
      image: '👗'
    }
  ];

  const categories = [
    { value: 'all', label: 'All Templates', icon: '🎨', count: templates.length },
    { value: 'portfolio', label: 'Portfolio', icon: '🎨', count: templates.filter(t => t.category === 'portfolio').length },
    { value: 'education', label: 'Education', icon: '📚', count: templates.filter(t => t.category === 'education').length },
    { value: 'health', label: 'Health & Medical', icon: '⚕️', count: templates.filter(t => t.category === 'health').length },
    { value: 'ecommerce', label: 'E-commerce', icon: '🛍️', count: templates.filter(t => t.category === 'ecommerce').length },
    { value: 'restaurant', label: 'Restaurant', icon: '🍽️', count: templates.filter(t => t.category === 'restaurant').length },
    { value: 'realestate', label: 'Real Estate', icon: '🏠', count: templates.filter(t => t.category === 'realestate').length },
    { value: 'blog', label: 'Blog', icon: '✍️', count: templates.filter(t => t.category === 'blog').length },
    { value: 'nonprofit', label: 'Non-Profit', icon: '❤️', count: templates.filter(t => t.category === 'nonprofit').length },
    { value: 'technology', label: 'Technology', icon: '🚀', count: templates.filter(t => t.category === 'technology').length },
    { value: 'beauty', label: 'Beauty & Fashion', icon: '✨', count: templates.filter(t => t.category === 'beauty').length }
  ];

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

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const filteredTemplates = templates.filter(template => {
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory;
    const matchesSearch = template.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getGradientStyle = (gradient) => {
    const gradients = {
      t1: 'linear-gradient(135deg, #3a5bff, #2d49df)',
      t2: 'linear-gradient(135deg, #10b981, #059669)',
      t3: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
      t4: 'linear-gradient(135deg, #f59e0b, #d97706)',
      t5: 'linear-gradient(135deg, #ef4444, #dc2626)',
      t6: 'linear-gradient(135deg, #06b6d4, #0891b2)',
      t7: 'linear-gradient(135deg, #84cc16, #65a30d)',
      t8: 'linear-gradient(135deg, #f97316, #ea580c)',
      t9: 'linear-gradient(135deg, #ec4899, #db2777)',
      t10: 'linear-gradient(135deg, #a855f7, #9333ea)',
      t11: 'linear-gradient(135deg, #14b8a6, #0d9488)',
      t12: 'linear-gradient(135deg, #f43f5e, #e11d48)',
      t13: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
      t14: 'linear-gradient(135deg, #06b6d4, #0891b2)',
      t15: 'linear-gradient(135deg, #10b981, #059669)',
      t16: 'linear-gradient(135deg, #f59e0b, #d97706)',
      t17: 'linear-gradient(135deg, #3a5bff, #2d49df)',
      t18: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
      t19: 'linear-gradient(135deg, #ec4899, #db2777)',
      t20: 'linear-gradient(135deg, #f43f5e, #e11d48)'
    };
    return gradients[gradient] || gradients.t1;
  };

  return (
    <div 
      id="templates" 
      ref={sectionRef}
      className="templates-page"
      style={{
        margin: 0,
        padding: 0,
        minHeight: '100vh',
        background: 'var(--bg)',
        position: 'relative',
        marginTop: '-6rem', // More aggressive negative margin
        paddingTop: '6rem',  // Add padding back
        boxSizing: 'border-box',
        top: 0,
        left: 0,
        right: 0
      }}
    >
      {/* Animated Background */}
      <div className="templates-background" style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 1
      }}>
        <div className="floating-dots">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="floating-dot"
              style={{
                position: 'absolute',
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${Math.random() * 6 + 2}px`,
                height: `${Math.random() * 6 + 2}px`,
                background: `linear-gradient(135deg, ${templates[i % templates.length]?.color || '#3a5bff'}40, transparent)`,
                borderRadius: '50%',
                animation: `floatDot ${Math.random() * 4 + 3}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 5}s`,
                opacity: 0.4
              }}
            />
          ))}
        </div>
      </div>

      <div className="container" style={{ 
        position: 'relative', 
        zIndex: 3,
        paddingTop: '0',
        paddingBottom: '2rem',
        marginTop: '0'
      }}>
        {/* Animated Header */}
        <div 
          className="templates__head"
          ref={titleRef}
          style={{
            textAlign: 'center',
            marginBottom: '2rem',
            marginTop: '0',
            opacity: animateElements ? 1 : 0,
            transform: animateElements ? 'translateY(0)' : 'translateY(50px)',
            transition: 'all 0.8s ease-out'
          }}
        >
          <h2 
            className="section__title"
            style={{
              fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
              fontWeight: '800',
              margin: '0 0 1rem 0',
              background: 'linear-gradient(135deg, var(--primary), #8b5cf6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundSize: '200% 200%',
              animation: 'gradientShift 3s ease-in-out infinite'
            }}
          >
            Brand-Ready Templates
          </h2>
          <p 
            className="muted"
            style={{
              fontSize: 'clamp(1.1rem, 2.5vw, 1.3rem)',
              color: 'var(--muted)',
              maxWidth: '700px',
              margin: '0 auto',
              lineHeight: '1.6'
            }}
          >
            Choose from our professionally designed templates or use them as inspiration for your next project
          </p>
        </div>

        {/* Enhanced Search and Filter */}
        <div 
          className="templates__controls"
          ref={filterRef}
          style={{
            marginBottom: '1.5rem',
            opacity: animateElements ? 1 : 0,
            transform: animateElements ? 'translateY(0)' : 'translateY(50px)',
            transition: 'all 0.8s ease-out 0.3s'
          }}
        >
          {/* Search Bar */}
          <div className="search-container" style={{
            maxWidth: '500px',
            margin: '0 auto 1rem auto',
            position: 'relative'
          }}>
            <div className="search-input-wrapper" style={{
              position: 'relative',
              background: 'var(--card)',
              borderRadius: '25px',
              border: '2px solid var(--border)',
              overflow: 'hidden',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
            }}>
              <input
                type="text"
                placeholder="🔍 Search templates by name or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: '100%',
                  padding: '16px 20px',
                  border: 'none',
                  background: 'transparent',
                  color: 'var(--text)',
                  fontSize: '16px',
                  outline: 'none'
                }}
              />
              <div className="search-icon" style={{
                position: 'absolute',
                right: '20px',
                top: '50%',
                transform: 'translateY(-50%)',
                fontSize: '20px',
                color: 'var(--muted)'
              }}>
                🔍
              </div>
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div className="templates__filter">
            <div className="filter-tabs" style={{
              display: 'flex',
              gap: '0.5rem',
              flexWrap: 'wrap',
              justifyContent: 'center',
              alignItems: 'center'
            }}>
              {categories.map(category => (
                <button
                  key={category.value}
                  className={`filter-tab ${selectedCategory === category.value ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(category.value)}
                  style={{
                    padding: '12px 20px',
                    border: '2px solid var(--border)',
                    borderRadius: '25px',
                    background: selectedCategory === category.value ? 'var(--primary)' : 'transparent',
                    color: selectedCategory === category.value ? 'white' : 'var(--text)',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: '500',
                    transition: 'all 0.3s ease',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    boxShadow: selectedCategory === category.value ? '0 4px 20px rgba(58, 91, 255, 0.3)' : 'none',
                    transform: selectedCategory === category.value ? 'translateY(-2px)' : 'translateY(0)'
                  }}
                  onMouseEnter={(e) => {
                    if (selectedCategory !== category.value) {
                      e.target.style.transform = 'translateY(-2px)';
                      e.target.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (selectedCategory !== category.value) {
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.boxShadow = 'none';
                    }
                  }}
                >
                  <span>{category.icon}</span>
                  {category.label}
                  <span className="category-count" style={{
                    background: selectedCategory === category.value ? 'rgba(255,255,255,0.2)' : 'var(--muted)',
                    color: selectedCategory === category.value ? 'white' : 'var(--text)',
                    padding: '2px 8px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    fontWeight: '600'
                  }}>
                    {category.count}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Enhanced Templates Grid */}
        <div className="templates__grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
          gap: '2rem',
          marginBottom: '1.5rem'
        }}>
          {filteredTemplates.map((template, index) => (
            <div 
              key={template.id} 
              className={`template template--${template.gradient}`}
              style={{
                opacity: 0,
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s forwards`
              }}
              onMouseEnter={() => setHoveredTemplate(template.id)}
              onMouseLeave={() => setHoveredTemplate(null)}
            >
              <div 
                className="template__card"
                style={{
                  background: 'var(--card)',
                  borderRadius: '20px',
                  overflow: 'hidden',
                  border: '1px solid var(--border)',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  position: 'relative',
                  transform: hoveredTemplate === template.id ? 'translateY(-10px) scale(1.02)' : 'translateY(0) scale(1)',
                  boxShadow: hoveredTemplate === template.id 
                    ? `0 20px 60px ${template.color}20` 
                    : '0 8px 30px rgba(0,0,0,0.1)'
                }}
              >
                {/* Template Header */}
                <div className="template__header" style={{
                  background: getGradientStyle(template.gradient),
                  padding: '2rem',
                  color: 'white',
                  textAlign: 'center',
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  {/* Background Pattern */}
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    width: '100px',
                    height: '100px',
                    background: 'rgba(255,255,255,0.1)',
                    borderRadius: '0 0 0 100%'
                  }} />
                  
                  <div className="template__icon" style={{
                    fontSize: '4rem',
                    marginBottom: '1rem',
                    filter: 'drop-shadow(0 4px 20px rgba(0,0,0,0.2))'
                  }}>
                    {template.image}
                  </div>
                  
                  <h3 className="template__title" style={{
                    margin: '0 0 0.5rem 0',
                    fontSize: '1.5rem',
                    fontWeight: '700'
                  }}>
                    {template.title}
                  </h3>
                  
                  <p className="template__description" style={{
                    margin: 0,
                    opacity: 0.9,
                    fontSize: '1rem',
                    lineHeight: '1.5'
                  }}>
                    {template.description}
                  </p>
                </div>

                {/* Template Content */}
                <div className="template__content" style={{ padding: '1.5rem' }}>
                  {/* Features */}
                  <div className="template__features" style={{ marginBottom: '1.5rem' }}>
                    <h4 style={{ 
                      margin: '0 0 1rem 0', 
                      color: template.color,
                      fontSize: '1.1rem',
                      fontWeight: '600'
                    }}>
                      ✨ Key Features:
                    </h4>
                    <div className="features-grid" style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, 1fr)',
                      gap: '0.5rem'
                    }}>
                      {template.features.map((feature, idx) => (
                        <div 
                          key={idx}
                          className="feature-tag"
                          style={{
                            background: `${template.color}15`,
                            color: template.color,
                            padding: '6px 12px',
                            borderRadius: '15px',
                            fontSize: '12px',
                            fontWeight: '500',
                            textAlign: 'center',
                            border: `1px solid ${template.color}30`
                          }}
                        >
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Template Meta */}
                  <div className="template__meta" style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '1.5rem',
                    padding: '1rem',
                    background: 'var(--bg-alt)',
                    borderRadius: '12px'
                  }}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '0.25rem' }}>
                        Difficulty
                      </div>
                      <div style={{ 
                        fontSize: '14px', 
                        fontWeight: '600',
                        color: template.color
                      }}>
                        {template.difficulty}
                      </div>
                    </div>
                    
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '0.25rem' }}>
                        Popularity
                      </div>
                      <div style={{ fontSize: '14px' }}>
                        {template.popularity}
                      </div>
                    </div>
                  </div>

                  {/* Use Template Button */}
                  <button 
                    className="btn btn-primary"
                    onClick={() => setPrompt(template.prompt)}
                    style={{
                      width: '100%',
                      padding: '14px',
                      background: getGradientStyle(template.gradient),
                      color: 'white',
                      border: 'none',
                      borderRadius: '12px',
                      fontSize: '16px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      boxShadow: `0 4px 20px ${template.color}30`
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = 'translateY(-2px)';
                      e.target.style.boxShadow = `0 8px 30px ${template.color}40`;
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.boxShadow = `0 4px 20px ${template.color}30`;
                    }}
                  >
                    Use This Template
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results Message */}
        {filteredTemplates.length === 0 && (
          <div style={{ 
            textAlign: 'center', 
            padding: '3rem', 
            color: 'var(--muted)',
            background: 'var(--card)',
            borderRadius: '20px',
            border: '1px solid var(--border)'
          }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🔍</div>
            <h3 style={{ margin: '0 0 1rem 0', color: 'var(--text)' }}>
              No templates found
            </h3>
            <p style={{ margin: '0 0 2rem 0' }}>
              Try adjusting your search or category filter to find what you're looking for.
            </p>
            <button 
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              style={{
                padding: '12px 24px',
                background: 'var(--primary)',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '16px'
              }}
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Call to Action */}
        <div style={{ 
          textAlign: 'center', 
          padding: '2rem',
          background: 'var(--card)',
          borderRadius: '20px',
          border: '1px solid var(--border)',
          marginTop: '1.5rem'
        }}>
          <h3 style={{ 
            margin: '0 0 1rem 0', 
            fontSize: '1.8rem',
            fontWeight: '700',
            color: 'var(--text)'
          }}>
            Can't find the perfect template?
          </h3>
          <p style={{ 
            margin: '0 0 1.5rem 0',
            color: 'var(--muted)',
            fontSize: '1rem'
          }}>
            Let our AI create a custom website just for you!
          </p>
          <button 
            className="btn btn-primary btn-large"
            onClick={() => onNavigate('home')}
            style={{
              padding: '14px 28px',
              background: 'linear-gradient(135deg, var(--primary), #8b5cf6)',
              color: 'white',
              border: 'none',
              borderRadius: '12px',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 8px 25px rgba(58, 91, 255, 0.3)'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-3px)';
              e.target.style.boxShadow = '0 12px 35px rgba(58, 91, 255, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 8px 25px rgba(58, 91, 255, 0.3)';
            }}
          >
            🎨 Create Custom Website
          </button>
        </div>
      </div>

      {/* CSS Animations and Overrides */}
      <style>{`
        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        @keyframes floatDot {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .template {
          transition: all 0.3s ease;
        }
        
        .template:hover {
          transform: translateY(-10px);
        }
        
        .filter-tab {
          transition: all 0.3s ease;
        }
        
        .filter-tab:hover {
          transform: translateY(-2px);
        }
        
        .search-input-wrapper:focus-within {
          border-color: var(--primary);
          box-shadow: 0 0 0 3px rgba(58, 91, 255, 0.1);
        }
        
        /* Aggressive CSS overrides to remove all gaps */
        .templates-page {
          margin: 0 !important;
          padding: 0 !important;
        }
        
        .templates-page.section {
          margin: 0 !important;
          padding: 0 !important;
        }
        
        .templates-page.section-alt {
          margin: 0 !important;
          padding: 0 !important;
        }
        
        /* Override any global section styles */
        .section {
          margin: 0 !important;
          padding: 0 !important;
        }
        
        .section-alt {
          margin: 0 !important;
          padding: 0 !important;
        }
        
        /* Ensure no gaps from any source */
        #templates {
          margin: 0 !important;
          padding: 0 !important;
        }
        
        #templates.section {
          margin: 0 !important;
          padding: 0 !important;
        }
        
        #templates.section-alt {
          margin: 0 !important;
          padding: 0 !important;
        }
        
        /* Override any container margins */
        .container {
          margin-top: 0 !important;
        }
        
        @media (max-width: 768px) {
          .templates__grid {
            grid-template-columns: 1fr;
          }
          
          .filter-tabs {
            justify-content: flex-start;
            overflow-x: auto;
            padding-bottom: 1rem;
          }
          
          .features-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
