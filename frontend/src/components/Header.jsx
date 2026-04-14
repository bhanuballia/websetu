// C:\Users\User\Desktop\websetu\frontend\src\components/Header.jsx
import React, { useState } from 'react';
import Login from './Login.jsx';

export default function Header({ theme, setTheme, currentPage, onNavigate }) {
  const [showLogin, setShowLogin] = useState(false);
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    setShowLogin(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
  };

  const handleNavigation = (pageName) => {
    onNavigate(pageName);
  };

  return (
    <>
      <header className="header">
        <a 
          href="#" 
          className="logo"
          onClick={(e) => {
            e.preventDefault();
            handleNavigation('home');
          }}
          style={{ cursor: 'pointer' }}
        >
          WebSetu<span className="logo-accent">AI</span>
        </a>
        
        <nav className="nav" aria-label="Main">
          <ul>
            <li>
              <button
                onClick={() => handleNavigation('home')}
                className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
                style={{
                  background: 'none',
                  border: 'none',
                  color: currentPage === 'home' ? 'var(--primary)' : 'var(--text)',
                  cursor: 'pointer',
                  fontSize: 'inherit',
                  padding: '0.5rem 1rem',
                  borderRadius: '8px',
                  transition: 'all 0.3s ease',
                  fontWeight: currentPage === 'home' ? '600' : '400'
                }}
              >
                Home
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavigation('how')}
                className={`nav-link ${currentPage === 'how' ? 'active' : ''}`}
                style={{
                  background: 'none',
                  border: 'none',
                  color: currentPage === 'how' ? 'var(--primary)' : 'var(--text)',
                  cursor: 'pointer',
                  fontSize: 'inherit',
                  padding: '0.5rem 1rem',
                  borderRadius: '8px',
                  transition: 'all 0.3s ease',
                  fontWeight: currentPage === 'how' ? '600' : '400'
                }}
              >
                How it works
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavigation('studio')}
                className={`nav-link ${currentPage === 'studio' ? 'active' : ''}`}
                style={{
                  background: 'none',
                  border: 'none',
                  color: currentPage === 'studio' ? 'var(--primary)' : 'var(--text)',
                  cursor: 'pointer',
                  fontSize: 'inherit',
                  padding: '0.5rem 1rem',
                  borderRadius: '8px',
                  transition: 'all 0.3s ease',
                  fontWeight: currentPage === 'studio' ? '600' : '400'
                }}
              >
                Frontend Studio
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavigation('templates')}
                className={`nav-link ${currentPage === 'templates' ? 'active' : ''}`}
                style={{
                  background: 'none',
                  border: 'none',
                  color: currentPage === 'templates' ? 'var(--primary)' : 'var(--text)',
                  cursor: 'pointer',
                  fontSize: 'inherit',
                  padding: '0.5rem 1rem',
                  borderRadius: '8px',
                  transition: 'all 0.3s ease',
                  fontWeight: currentPage === 'templates' ? '600' : '400'
                }}
              >
                Templates
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavigation('pricing')}
                className={`nav-link ${currentPage === 'pricing' ? 'active' : ''}`}
                style={{
                  background: 'none',
                  border: 'none',
                  color: currentPage === 'pricing' ? 'var(--primary)' : 'var(--text)',
                  cursor: 'pointer',
                  fontSize: 'inherit',
                  padding: '0.5rem 1rem',
                  borderRadius: '8px',
                  transition: 'all 0.3s ease',
                  fontWeight: currentPage === 'pricing' ? '600' : '400'
                }}
              >
                Pricing
              </button>
            </li>
          </ul>
        </nav>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button 
            className="theme-toggle" 
            onClick={toggleTheme}
            aria-label="Toggle theme" 
            title="Toggle theme"
            style={{
              background: 'none',
              border: 'none',
              fontSize: '20px',
              cursor: 'pointer',
              padding: '8px',
              borderRadius: '8px',
              color: 'var(--text)'
            }}
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
          
          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '14px', color: 'var(--text)' }}>
                  Welcome, {user.firstName}!
                </div>
                <button
                  onClick={handleLogout}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--muted)',
                    cursor: 'pointer',
                    fontSize: '12px',
                    textDecoration: 'underline'
                  }}
                >
                  Sign Out
                </button>
              </div>
            </div>
          ) : (
            <button 
              className="btn btn-primary"
              onClick={() => setShowLogin(true)}
              style={{
                padding: '8px 20px',
                background: 'var(--primary)',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: '500'
              }}
            >
              Sign In
            </button>
          )}
        </div>
      </header>

      {/* Login Modal */}
      {showLogin && (
        <Login
          onClose={() => setShowLogin(false)}
          onLoginSuccess={handleLoginSuccess}
        />
      )}
    </>
  );
}
