import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Home from './components/Home';
import Stats from './components/Stats';
import HowItWorks from './components/HowItWorks';
import FrontendStudio from './components/FrontendStudio';
import Templates from './components/Templates';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import Waitlist from './components/Waitlist';
import Footer from './components/Footer';
import AIChatbot from './components/aiChatbot.jsx';

export default function App() {
  // State variables
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
  const [currentPage, setCurrentPage] = useState('home');
  const [prompt, setPrompt] = useState('');
  const [files, setFiles] = useState({
    html: '',
    css: '',
    js: ''
  });
  const [activeTab, setActiveTab] = useState('html');
  const [style, setStyle] = useState('clean'); // Add this line - style was missing!
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');

  // Apply theme on mount
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Generate website function
  const generate = async () => {
    if (!prompt.trim()) return;
    
    setLoading(true);
    setStatus('Generating your website...');
    
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          prompt, 
          style, // Now style is defined
          category: 'general' // You can add category state if needed
        })
      });
      
      if (!response.ok) throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      
      const data = await response.json();
      
      if (data.success) {
        console.log('🎉 Website generated successfully!');
        console.log('📄 Generated HTML length:', data.website.html?.length || 0);
        console.log('🎨 Generated CSS length:', data.website.css?.length || 0);
        console.log('⚡ Generated JS length:', data.website.js?.length || 0);
        
        setFiles({
          html: data.website.html,
          css: data.website.css,
          js: data.website.js
        });
        
        console.log('📁 Files state updated:', {
          html: data.website.html?.length || 0,
          css: data.website.css?.length || 0,
          js: data.website.js?.length || 0
        });
        
        setStatus('Website generated successfully! 🎉');
        
      } else {
        throw new Error(data.message || 'Generation failed');
      }
      
    } catch (error) {
      console.error('❌ Generation failed:', error);
      setStatus(`Generation failed: ${error.message}. Check console for details.`);
    } finally {
      setLoading(false);
    }
  };

  // Update preview function
  const updatePreview = () => {
    // This function will be implemented in FrontendStudio
    console.log('Update preview called');
  };

  // Edit files function
  const onEdit = (type, content) => {
    setFiles(prev => ({
      ...prev,
      [type]: content
    }));
  };

  // Download files function
  const downloadFiles = (type) => {
    if (type === 'all') {
      // Download all files as a zip or separate files
      const htmlBlob = new Blob([files.html], { type: 'text/html' });
      const cssBlob = new Blob([files.css], { type: 'text/css' });
      const jsBlob = new Blob([files.js], { type: 'text/javascript' });
      
      // Create download links
      const htmlLink = document.createElement('a');
      htmlLink.href = URL.createObjectURL(htmlBlob);
      htmlLink.download = 'index.html';
      htmlLink.click();
      
      const cssLink = document.createElement('a');
      cssLink.href = URL.createObjectURL(cssBlob);
      cssLink.download = 'styles.css';
      cssLink.click();
      
      const jsLink = document.createElement('a');
      jsLink.href = URL.createObjectURL(jsBlob);
      jsLink.download = 'script.js';
      jsLink.click();
    } else {
      const blob = new Blob([files[type]], { type: `text/${type === 'html' ? 'html' : type === 'css' ? 'css' : 'javascript'}` });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${type === 'html' ? 'index' : type === 'css' ? 'styles' : 'script'}.${type === 'html' ? 'html' : type === 'css' ? 'css' : 'js'}`;
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  // Navigation function
  const handleNavigate = (page) => {
    setCurrentPage(page);
    // Scroll to top when navigating
    window.scrollTo(0, 0);
  };

  // Render current page
  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home prompt={prompt} setPrompt={setPrompt} generate={generate} status={status} loading={loading} onNavigate={handleNavigate} />;
      case 'how':
        return <HowItWorks onNavigate={handleNavigate} />;
      case 'studio':
        return <FrontendStudio activeTab={activeTab} setActiveTab={setActiveTab} files={files} onEdit={onEdit} updatePreview={updatePreview} style={style} setStyle={setStyle} loading={loading} downloadFiles={downloadFiles} />;
      case 'templates':
        return <Templates setPrompt={setPrompt} onNavigate={handleNavigate} />;
      case 'pricing':
        return <Pricing onNavigate={handleNavigate} />;
      case 'faq':
        return <FAQ onNavigate={handleNavigate} />;
      case 'waitlist':
        return <Waitlist onNavigate={handleNavigate} />;
      default:
        return <Home prompt={prompt} setPrompt={setPrompt} generate={generate} status={status} loading={loading} onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="app" data-theme={theme}>
      <Header theme={theme} setTheme={setTheme} onNavigate={handleNavigate} />
      
      {/* Page Transition Overlay */}
      {/* This section is removed as per the new_code, as the transition is handled by the main content */}

      {/* Main Content */}
      <main className="main-content" style={{
        opacity: 1, // Always visible, transition handled by main content
        transition: 'opacity 0.3s ease-in-out'
      }}>
        {renderCurrentPage()}
      </main>

      {/* Footer - Show on all pages */}
      <Footer onNavigate={handleNavigate} />
      
      {/* AI Chatbot - Show on all pages */}
      <AIChatbot />

      {/* CSS for page transitions */}
      <style>{`
        @keyframes pageTransition {
          0% { opacity: 0; transform: scale(0.95); }
          100% { opacity: 1; transform: scale(1); }
        }
        
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        .main-content {
          min-height: 100vh;
        }
      `}</style>
    </div>
  );
}
