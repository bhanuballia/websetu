// C:\Users\User\Desktop\websetu\frontend\src\components\FrontendStudio.jsx
import React, { useRef, useEffect, useState } from 'react';

export default function FrontendStudio({ 
  activeTab, 
  setActiveTab, 
  files, 
  onEdit, 
  updatePreview, 
  style, 
  setStyle, 
  loading,
  downloadFiles
}) {
  const iframeRef = useRef(null);
  const [showAiPanel, setShowAiPanel] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [previewStatus, setPreviewStatus] = useState('Ready to preview');
  const [isPreviewRunning, setIsPreviewRunning] = useState(false);
  const [previewError, setPreviewError] = useState('');

  // Style editor state
  const [styleSettings, setStyleSettings] = useState({
    primaryColor: '#007bff',
    secondaryColor: '#6c757d',
    backgroundColor: '#ffffff',
    textColor: '#212529',
    accentColor: '#28a745',
    fontFamily: 'Arial, sans-serif',
    baseFontSize: 16,
    h1Size: 32,
    h2Size: 24,
    lineHeight: 1.6,
    containerWidth: 1200,
    sectionPadding: 40,
    elementMargin: 20,
    borderRadius: 8
  });
  const [showStyleEditor, setShowStyleEditor] = useState(false);

  // Page Manager state
  const [showPageManager, setShowPageManager] = useState(false);
  const [pages, setPages] = useState([
    { id: 'home', title: 'Home', content: 'Welcome to your website!', active: true },
    { id: 'about', title: 'About', content: 'About us content goes here.', active: true },
    { id: 'contact', title: 'Contact', content: 'Contact us at contact@example.com', active: true }
  ]);
  const [editingPage, setEditingPage] = useState(null);
  const [newPage, setNewPage] = useState({ id: '', title: '', content: '' });
  const [showAddForm, setShowAddForm] = useState(false);

  // Image Manager state
  const [showImageManager, setShowImageManager] = useState(false);
  const [images, setImages] = useState([]);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [imageError, setImageError] = useState('');
  const [imagePlacement, setImagePlacement] = useState({});

  // Function to update the iframe preview with working navigation
  const updateIframePreview = () => {
    console.log('🔍 updateIframePreview called');
    console.log('📁 Current files:', files);
    console.log('📄 HTML content length:', files.html?.length || 0);
    console.log(' CSS content length:', files.css?.length || 0);
    console.log('⚡ JS content length:', files.js?.length || 0);

    if (!iframeRef.current) {
      setPreviewError('Preview frame not found');
      return;
    }

    if (!files.html) {
      setPreviewError('No HTML content to preview');
      console.error('❌ files.html is empty or undefined');
      return;
    }

    try {
      setPreviewStatus('Updating preview...');
      setIsPreviewRunning(true);
      setPreviewError('');

      // Log the actual HTML content being set
      console.log('📝 Setting iframe srcdoc with HTML length:', files.html.length);
      console.log('📄 HTML preview (first 200 chars):', files.html.substring(0, 200));

      const iframe = iframeRef.current;
      
      // Remove sandbox restrictions
      iframe.removeAttribute('sandbox');
      
      // Set the HTML content directly
      iframe.srcdoc = files.html;
      
      // Verify srcdoc was set
      console.log('✅ srcdoc set, current value length:', iframe.srcdoc?.length || 0);
      
      // Handle iframe load events
      iframe.onload = () => {
        console.log('🎉 Iframe onload triggered');
        setPreviewStatus('Preview loaded successfully! ✨');
        setIsPreviewRunning(false);
        setPreviewError('');
        // Apply current theme after load
        applyThemeToIframe();
        
        // Debug the structure
        setTimeout(() => {
          debugHTMLStructure();
        }, 500);
      };

      iframe.onerror = () => {
        console.error('❌ Iframe onerror triggered');
        setPreviewError('Failed to load preview');
        setIsPreviewRunning(false);
        setPreviewStatus('Preview failed to load');
      };

    } catch (error) {
      console.error('❌ Preview update error:', error);
      setPreviewError(`Preview error: ${error.message}`);
      setIsPreviewRunning(false);
      setPreviewStatus('Preview failed');
    }
  };

  // Auto-update preview when files change
  useEffect(() => {
    if (files.html && !loading) {
      updateIframePreview();
    }
  }, [files, style]);

  const handleStyleChange = (newStyle) => {
    setStyle(newStyle);
    setTimeout(() => {
      applyThemeToIframe(newStyle);
    }, 50);
  };

  const handleRunPreview = () => {
    updateIframePreview();
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    // Auto-update preview when switching tabs
    setTimeout(() => updateIframePreview(), 100);
  };

  const testNavigation = (pageId) => {
    if (iframeRef.current) {
      try {
        const iframe = iframeRef.current;
        const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
        
        if (iframeDoc.defaultView && iframeDoc.defaultView.showPage) {
          iframeDoc.defaultView.showPage(pageId);
          setPreviewStatus(`Navigated to ${pageId} page! 🚀`);
        } else {
          setPreviewError('Navigation function not found in preview');
        }
      } catch (error) {
        setPreviewError(`Navigation test failed: ${error.message}`);
      }
    }
  };

  // Apply light/dark theme inside iframe without regenerating HTML
  const applyThemeToIframe = (currentStyle = style) => {
    if (!iframeRef.current) return;
    try {
      const iframe = iframeRef.current;
      const doc = iframe.contentDocument || iframe.contentWindow?.document;
      if (!doc) return;

      // Set data-theme attribute for anyone using it
      doc.documentElement.setAttribute('data-theme', currentStyle);

      // Ensure a style tag exists that we control
      let themeStyle = doc.getElementById('websetu-theme');
      if (!themeStyle) {
        themeStyle = doc.createElement('style');
        themeStyle.id = 'websetu-theme';
        doc.head.appendChild(themeStyle);
      }

      const isDark = currentStyle === 'dark';
      // Minimal overrides to demonstrate theme switch in preview
      themeStyle.textContent = isDark
        ? `body{background:#0b0f1a !important;color:#e9ecff !important;} a{color:#7c89ff !important;} .card{background:#121736 !important; color:#e9ecff !important;}`
        : `body{background:#ffffff !important;color:#0f1332 !important;} a{color:#2f55ff !important;} .card{background:#ffffff !important; color:#0f1332 !important;}`;
    } catch (e) {
      console.log('applyThemeToIframe failed:', e);
    }
  };

  // Page Manager handlers
  const addPage = () => {
    if (!newPage.id.trim() || !newPage.title.trim()) return;
    if (pages.some(p => p.id === newPage.id)) {
      alert('Page ID must be unique.');
      return;
    }
    setPages(prev => [...prev, { id: newPage.id, title: newPage.title, content: newPage.content || '', active: true }]);
    setNewPage({ id: '', title: '', content: '' });
    setShowAddForm(false);
  };

  const deletePage = (id) => {
    setPages(prev => prev.filter(p => p.id !== id));
    if (editingPage && editingPage.id === id) setEditingPage(null);
  };

  const togglePageActive = (id) => {
    setPages(prev => prev.map(p => p.id === id ? { ...p, active: !p.active } : p));
  };

  const startEditPage = (page) => {
    setEditingPage({ ...page });
  };

  const savePageEdit = () => {
    if (!editingPage) return;
    setPages(prev => prev.map(p => p.id === editingPage.id ? { ...editingPage } : p));
    setEditingPage(null);
  };

  // Image Manager handlers
  const handleImageUpload = async (file) => {
    if (!file) return;
    setImageError('');
    setUploadingImage(true);
    try {
      const reader = new FileReader();
      reader.onload = () => {
        setImages(prev => [
      { id: Date.now().toString(), name: file.name, size: file.size, type: file.type, url: reader.result },
        ...prev
        ]);
        setUploadingImage(false);
      };
      reader.onerror = () => {
        setImageError('Failed to read image');
        setUploadingImage(false);
      };
      reader.readAsDataURL(file);
    } catch (e) {
      setImageError(e.message);
      setUploadingImage(false);
    }
  };

  const deleteImage = (id) => {
    setImages(prev => prev.filter(img => img.id !== id));
  };

  const copyImageUrl = async (url) => {
    try {
      await navigator.clipboard.writeText(url);
      setPreviewStatus('Image URL copied to clipboard ✅');
    } catch (e) {
      setPreviewError('Failed to copy URL');
    }
  };

  // Image insertion helpers
  const insertImageIntoHtml = (html, imgUrl, opts) => {
    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(html, 'text/html');
      let target = null;
      if (opts.pageId) {
        target = doc.getElementById(opts.pageId) || doc.querySelector(`#${opts.pageId}`);
      }
      if (!target) target = doc.body;

      const wrapper = doc.createElement('div');
      wrapper.className = 'websetu-img-wrapper';

      const img = doc.createElement('img');
      img.src = imgUrl;
      img.alt = opts.alt || 'image';

      // Size
      let widthPct = '50%';
      if (opts.size === 'small') widthPct = '25%';
      if (opts.size === 'large') widthPct = '100%';
      img.style.width = widthPct;
      img.style.height = 'auto';
      img.style.borderRadius = '8px';

      // Alignment
      if (opts.align === 'center') {
        img.style.display = 'block';
        img.style.margin = '1rem auto';
      } else if (opts.align === 'right') {
        img.style.display = 'block';
        img.style.margin = '1rem 0 1rem auto';
      } else { // left
        img.style.display = 'block';
        img.style.margin = '1rem auto 1rem 0';
      }

      wrapper.appendChild(img);

      if (opts.position === 'bottom') {
        target.appendChild(wrapper);
      } else {
        target.insertBefore(wrapper, target.firstChild);
      }

      const doctype = '<!DOCTYPE html>';
      const result = doctype + '\n' + doc.documentElement.outerHTML;
      return result;
    } catch (e) {
      console.error('Failed to insert image:', e);
      return html;
    }
  };

  const handlePlaceImage = (img) => {
    const opts = imagePlacement[img.id] || {};
    const merged = {
      pageId: opts.pageId || (pages[0]?.id || ''),
      align: opts.align || 'center',
      size: opts.size || 'medium',
      position: opts.position || 'top',
      alt: img.name || 'image'
    };
    if (!files.html) {
      setPreviewError('No HTML to place image into');
      return;
    }
    const updated = insertImageIntoHtml(files.html, img.url, merged);
    onEdit('html', updated);
    setTimeout(() => updateIframePreview(), 50);
    setPreviewStatus(`Placed image on ${merged.pageId || 'page'} ✔️`);
  };

  const debugHTMLStructure = () => {
    if (iframeRef.current) {
      try {
        const iframe = iframeRef.current;
        const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
        
        console.log('=== 🔍 HTML STRUCTURE DEBUG ===');
        console.log('📄 Document title:', iframeDoc.title);
        console.log('🏷️ Document ready state:', iframeDoc.readyState);
        
        // Check body content
        if (iframeDoc.body) {
          console.log('📝 Body exists:', true);
          console.log('📏 Body children count:', iframeDoc.body.children.length);
          console.log('🔤 Body text content length:', iframeDoc.body.textContent?.length || 0);
          
          // Show first 500 characters of body HTML
          const bodyHTML = iframeDoc.body.innerHTML;
          console.log('📄 Body HTML (first 500 chars):', bodyHTML.substring(0, 500) + (bodyHTML.length > 500 ? '...' : ''));
          
          // Check for specific elements
          ['div', 'section', 'nav', 'a', 'ul', 'li', 'h1', 'h2', 'p'].forEach(tag => {
            const elements = iframeDoc.querySelectorAll(tag);
            console.log(`🏷️ ${tag} elements:`, elements.length);
            if (elements.length > 0) {
              console.log(`   First ${tag}:`, elements[0].outerHTML.substring(0, 200));
            }
          });
          
          // Check for elements with specific classes or IDs
          const pages = iframeDoc.querySelectorAll('.page, [id]');
          console.log('📄 Potential pages found:', pages.length);
          pages.forEach((page, index) => {
            console.log(`   Page ${index + 1}:`, {
              tag: page.tagName,
              id: page.id,
              className: page.className,
              text: page.textContent?.substring(0, 100) + '...'
            });
          });
          
          // Check navigation elements
          const navElements = iframeDoc.querySelectorAll('nav, .nav, .navbar, a[onclick], a[href^="#"]');
          console.log('🧭 Navigation elements found:', navElements.length);
          navElements.forEach((nav, index) => {
            console.log(`   Nav ${index + 1}:`, {
              tag: nav.tagName,
              className: nav.className,
              onclick: nav.onclick,
              href: nav.href,
              text: nav.textContent?.substring(0, 50)
            });
          });
          
          // Check for JavaScript errors
          const scripts = iframeDoc.querySelectorAll('script');
          console.log('📜 Script tags found:', scripts.length);
          scripts.forEach((script, index) => {
            console.log(`   Script ${index + 1}:`, {
              src: script.src,
              inline: script.innerHTML ? 'Yes' : 'No',
              length: script.innerHTML?.length || 0
            });
          });
          
        } else {
          console.log('❌ Body not found!');
        }
        
        // Check iframe properties
        console.log('️ Iframe properties:', {
          src: iframe.src,
          srcdoc: iframe.srcdoc ? 'Present' : 'Not set',
          contentDocument: !!iframe.contentDocument,
          contentWindow: !!iframe.contentWindow
        });
        
        console.log('=== 🎯 END DEBUG ===');
        
        // Show debug info in UI
        setPreviewStatus(`Debug complete - Check console for details! 🐛`);
        
      } catch (error) {
        console.error('❌ Debug failed:', error);
        setPreviewError(`Debug failed: ${error.message}`);
      }
    } else {
      setPreviewError('No iframe reference found for debugging');
    }
  };

  const toggleFullscreen = () => {
    if (iframeRef.current) {
      iframeRef.current.requestFullscreen().catch(err => {
        console.log('Fullscreen failed:', err);
      });
    }
  };

  return (
    <section id="studio" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Frontend Studio</h2>
          <p className="section-subtitle">Edit, preview, and customize your generated website</p>
        </div>

        {/* Manager Buttons */}
        <div className="manager-buttons">
          <button className="manager-btn page-manager-btn" onClick={() => setShowPageManager(v => !v)}>
            📄 {showPageManager ? 'Hide' : 'Show'} Page Manager
          </button>
          <button className="manager-btn image-manager-btn" onClick={() => setShowImageManager(v => !v)}>
            🖼️ {showImageManager ? 'Hide' : 'Show'} Image Manager
          </button>
          <div className="manager-stats">
            <div className="page-count">Pages: {pages.length}</div>
            <div className="image-count">Images: {images.length}</div>
          </div>
        </div>

        {/* Page Manager Panel */}
        {showPageManager && (
          <div className="page-manager-panel">
            <div className="page-manager-header">
              <h3>Page Manager</h3>
              <button className="add-page-btn" onClick={() => setShowAddForm(v => !v)}>
                {showAddForm ? 'Close' : 'Add New Page'}
              </button>
            </div>

            {showAddForm && (
              <div className="page-form">
                <h4>Create New Page</h4>
                <div className="form-group">
                  <label>Page ID (no spaces)</label>
                  <input className="page-input" value={newPage.id} onChange={e => setNewPage({ ...newPage, id: e.target.value.trim() })} placeholder="e.g., services" />
                </div>
                <div className="form-group">
                  <label>Title</label>
                  <input className="page-input" value={newPage.title} onChange={e => setNewPage({ ...newPage, title: e.target.value })} placeholder="e.g., Our Services" />
                </div>
                <div className="form-group">
                  <label>Content</label>
                  <textarea className="page-textarea" value={newPage.content} onChange={e => setNewPage({ ...newPage, content: e.target.value })} placeholder="Short page content"></textarea>
                </div>
                <div className="form-actions">
                  <button className="save-btn" onClick={addPage}>Save Page</button>
                  <button className="cancel-btn" onClick={() => { setShowAddForm(false); setNewPage({ id: '', title: '', content: '' }); }}>Cancel</button>
                </div>
              </div>
            )}

            <div className="pages-list">
              <h4>Pages</h4>
              {pages.length === 0 && <p className="muted">No pages yet.</p>}
              {pages.map(page => (
                <div key={page.id} className={`page-item ${page.active ? 'active' : 'inactive'} ${editingPage && editingPage.id === page.id ? 'editing' : ''}`}>
                  {editingPage && editingPage.id === page.id ? (
                    <>
                      <div className="form-group">
                        <label>Title</label>
                        <input className="page-input" value={editingPage.title} onChange={e => setEditingPage({ ...editingPage, title: e.target.value })} />
                      </div>
                      <div className="form-group">
                        <label>Content</label>
                        <textarea className="page-textarea" value={editingPage.content} onChange={e => setEditingPage({ ...editingPage, content: e.target.value })} />
                      </div>
                      <div className="form-actions">
                        <button className="save-btn" onClick={savePageEdit}>Save</button>
                        <button className="cancel-btn" onClick={() => setEditingPage(null)}>Cancel</button>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="page-info">
                        <h5>{page.title} <span className={`page-status ${page.active ? 'active' : 'inactive'}`}>{page.active ? 'Active' : 'Inactive'}</span></h5>
                        <p className="page-preview">{page.content || 'No content yet.'}</p>
                      </div>
                      <div className="page-actions">
                        <button className={`toggle-btn ${page.active ? 'deactivate' : 'activate'}`} onClick={() => togglePageActive(page.id)}>
                          {page.active ? 'Deactivate' : 'Activate'}
                        </button>
                        <button className="edit-btn" onClick={() => startEditPage(page)}>Edit</button>
                        <button className="delete-btn" onClick={() => deletePage(page.id)} disabled={pages.length <= 1}>Delete</button>
                        <button className="test-btn" onClick={() => testNavigation(page.id)}>Test in Preview</button>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Image Manager Panel */}
        {showImageManager && (
          <div className="image-manager-panel">
            <div className="image-manager-header">
              <h3>Image Manager</h3>
              <div className="upload-section">
                {imageError && (
                  <div className="upload-error">
                    <span className="error-icon">⚠️</span>
                    <span className="error-text">{imageError}</span>
                  </div>
                )}
                <label className="upload-btn">
                  {uploadingImage ? (<><span className="spinner"></span> Uploading...</>) : (<>⬆️ Upload Image</>)}
                  <input className="file-input" type="file" accept="image/*" onChange={e => handleImageUpload(e.target.files[0])} />
                </label>
                <span className="upload-hint">Supported: JPG, PNG, GIF, SVG</span>
              </div>
            </div>
            <div className="images-grid">
              <h4>Images</h4>
              {images.length === 0 ? (
                <div className="no-images">
                  <div className="no-images-icon">🗂️</div>
                  <h4>No images uploaded yet</h4>
                  <p>Use the Upload button above to add images.</p>
                </div>
              ) : (
                <div className="images-container">
                  {images.map(img => (
                    <div key={img.id} className="image-card">
                      <div className="image-preview">
                        <img className="preview-image" src={img.url} alt={img.name} />
                      </div>
                      <div className="image-details">
                        <h5 className="image-name">{img.name}</h5>
                        <p className="image-size">{Math.round(img.size / 1024)} KB</p>
                        <p className="image-type">{img.type}</p>
                        {/* Placement Controls */}
                        <div className="form-group">
                          <label>Target Page</label>
                          <select
                            className="page-input"
                            value={(imagePlacement[img.id]?.pageId) || (pages[0]?.id || '')}
                            onChange={e => setImagePlacement(prev => ({
                              ...prev,
                              [img.id]: { ...(prev[img.id] || {}), pageId: e.target.value }
                            }))}
                          >
                            {pages.map(p => (
                              <option key={p.id} value={p.id}>{p.title} ({p.id})</option>
                            ))}
                          </select>
                        </div>
                        <div className="form-group" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                          <div>
                            <label>Alignment</label>
                            <select
                              className="page-input"
                              value={imagePlacement[img.id]?.align || 'center'}
                              onChange={e => setImagePlacement(prev => ({
                                ...prev,
                                [img.id]: { ...(prev[img.id] || {}), align: e.target.value }
                              }))}
                            >
                              <option value="left">Left</option>
                              <option value="center">Center</option>
                              <option value="right">Right</option>
                            </select>
                          </div>
                          <div>
                            <label>Size</label>
                            <select
                              className="page-input"
                              value={imagePlacement[img.id]?.size || 'medium'}
                              onChange={e => setImagePlacement(prev => ({
                                ...prev,
                                [img.id]: { ...(prev[img.id] || {}), size: e.target.value }
                              }))}
                            >
                              <option value="small">Small</option>
                              <option value="medium">Medium</option>
                              <option value="large">Large</option>
                            </select>
                          </div>
                        </div>
                        <div className="form-group">
                          <label>Position</label>
                          <select
                            className="page-input"
                            value={imagePlacement[img.id]?.position || 'top'}
                            onChange={e => setImagePlacement(prev => ({
                              ...prev,
                              [img.id]: { ...(prev[img.id] || {}), position: e.target.value }
                            }))}
                          >
                            <option value="top">Top of page</option>
                            <option value="bottom">Bottom of page</option>
                          </select>
                        </div>
                        <div className="form-actions">
                          <button className="copy-btn" onClick={() => copyImageUrl(img.url)}>Copy URL</button>
                          <button className="delete-btn" onClick={() => deleteImage(img.id)}>Delete</button>
                          <button className="save-btn" onClick={() => handlePlaceImage(img)}>Place on Page</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
        {/* Preview Status Bar */}
        <div className="preview-status-bar">
          <div className="status-indicator">
            <span className={`status-dot ${isPreviewRunning ? 'running' : previewError ? 'error' : 'ready'}`}></span>
            <span className="status-text">{previewStatus}</span>
          </div>
          {previewError && (
            <div className="error-message">
              <span className="error-icon">⚠️</span>
              {previewError}
            </div>
          )}
          <button 
            onClick={handleRunPreview}
            disabled={isPreviewRunning || !files.html}
            className={`run-btn ${isPreviewRunning ? 'running' : ''}`}
          >
            {isPreviewRunning ? (
              <>
                <span className="spinner"></span>
                Running...
              </>
            ) : (
              <>
                ▶️ Run Code
                <span className="btn-glow"></span>
              </>
            )}
          </button>
        </div>

        <div className="studio-grid">
          {/* Code Editor Panel */}
          <div className="code-panel">
            <div className="code-tabs">
              <button 
                className={`tab ${activeTab === 'html' ? 'active' : ''}`}
                onClick={() => handleTabChange('html')}
              >
                HTML
              </button>
              <button 
                className={`tab ${activeTab === 'css' ? 'active' : ''}`}
                onClick={() => handleTabChange('css')}
              >
                CSS
              </button>
              <button 
                className={`tab ${activeTab === 'js' ? 'active' : ''}`}
                onClick={() => handleTabChange('js')}
              >
                JavaScript
              </button>
            </div>
            
            <div className="code-editor">
              <textarea
                value={files[activeTab] || ''}
                onChange={(e) => onEdit(activeTab, e.target.value)}
                placeholder={`Enter your ${activeTab.toUpperCase()} code here...`}
                className="code-textarea"
                spellCheck="false"
              />
            </div>
          </div>

          {/* Preview Panel */}
          <div className="preview-panel large">
            <div className="preview-header">
              <h3>🖥️ Live Preview</h3>
              <div className="preview-controls">
                <button 
                  onClick={() => handleStyleChange('light')}
                  className={`style-btn ${style === 'light' ? 'active' : ''}`}
                >
                  ☀️ Light
                </button>
                <button 
                  onClick={() => handleStyleChange('dark')}
                  className={`style-btn ${style === 'dark' ? 'active' : ''}`}
                >
                  🌙 Dark
                </button>
                <button 
                  onClick={debugHTMLStructure}
                  className="debug-btn"
                  title="Debug HTML Structure"
                >
                  🐛 Debug
                </button>
                <button 
                  onClick={() => toggleFullscreen()}
                  className="fullscreen-btn"
                  title="Toggle Fullscreen"
                >
                  ⛶ Fullscreen
                </button>
              </div>
            </div>
            
            <div className="preview-frame-container large">
              <iframe
                ref={iframeRef}
                title="Website Preview"
                className="preview-frame large"
                sandbox="allow-scripts allow-same-origin"
              />
              
              {/* Loading overlay */}
              {isPreviewRunning && (
                <div className="preview-loading">
                  <div className="loading-spinner"></div>
                  <p>Loading preview...</p>
                </div>
              )}
              
              {/* Error overlay */}
              {previewError && (
                <div className="preview-error">
                  <span className="error-icon">❌</span>
                  <p>{previewError}</p>
                  <button onClick={handleRunPreview} className="retry-btn">
                    🔄 Retry
                  </button>
                </div>
              )}
            </div>
            
            {/* Navigation Test Instructions */}
            <div className="preview-instructions">
              <h4> Test Navigation:</h4>
              <p>Click the navigation links (Home, About, Projects, Contact) to see different pages!</p>
            </div>
          </div>
        </div>

        {/* Download Section */}
        <div className="download-section">
          <h3>Export Your Website</h3>
          <div className="download-buttons">
            <button onClick={() => downloadFiles('html')} className="download-btn">
              📄 Download HTML
            </button>
            <button onClick={() => downloadFiles('css')} className="download-btn">
              🎨 Download CSS
            </button>
            <button onClick={() => downloadFiles('js')} className="download-btn">
              ⚡ Download JavaScript
            </button>
            <button onClick={() => downloadFiles('all')} className="download-btn primary">
              💾 Download All Files
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
 