import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

// CORS and middleware
app.use(cors({ 
  origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
  credentials: true 
}));

app.use(express.json());

// Logging middleware
app.use((req, res, next) => {
  console.log(`🔍 ${req.method} ${req.path} - ${new Date().toISOString()}`);
  if (req.body && Object.keys(req.body).length > 0) {
    console.log('📦 Request body:', req.body);
  }
  next();
});

// Health check route
app.get('/api/health', (req, res) => {
  console.log('✅ Health check requested');
  res.json({ ok: true, timestamp: new Date().toISOString() });
});

// Add this right after your imports in backend/index.js
app.get('/api/test', (req, res) => {
  res.json({ message: 'Backend is working!', routes: ['/api/health', '/api/generate', '/api/waitlist'] });
});

// Update the generate route to create multi-page websites

app.post('/api/generate', async (req, res) => {
  try {
    console.log('🚀 Generate request received:', req.body);
    
    const { prompt, style = 'clean', category = 'general' } = req.body || {};
    
    if (!prompt || !prompt.trim()) {
      console.log('❌ Missing prompt, returning 400');
      return res.status(400).json({ error: 'prompt_required', message: 'Prompt is required' });
    }

    // Simple, guaranteed-to-work multi-page template
    const simpleTemplate = {
      html: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Your Website</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: Arial, sans-serif; }
        .page { display: none; min-height: 100vh; padding: 20px; }
        .page.active { display: block; }
        .navbar { background: #333; padding: 1rem; position: fixed; top: 0; width: 100%; z-index: 1000; }
        .nav-menu { list-style: none; display: flex; gap: 2rem; }
        .nav-menu a { color: white; text-decoration: none; cursor: pointer; }
        .nav-menu a:hover { color: #ddd; }
        .nav-menu a.active { color: #4CAF50; }
        .hero { background: linear-gradient(45deg, #667eea, #764ba2); color: white; text-align: center; padding-top: 80px; }
        .btn { display: inline-block; padding: 10px 20px; background: #4CAF50; color: white; text-decoration: none; border-radius: 5px; margin: 10px; }
        .container { max-width: 1200px; margin: 0 auto; }
        .section { padding: 40px 0; }
    </style>
</head>
<body>
    <nav class="navbar">
        <ul class="nav-menu">
            <li><a onclick="showPage('home')" class="nav-link active">Home</a></li>
            <li><a onclick="showPage('about')" class="nav-link">About</a></li>
            <li><a onclick="showPage('services')" class="nav-link">Services</a></li>
            <li><a onclick="showPage('contact')" class="nav-link">Contact</a></li>
        </ul>
    </nav>

    <div id="home" class="page active">
        <div class="hero">
            <h1>Welcome to Your Website</h1>
            <p>${prompt}</p>
            <a href="#" onclick="showPage('contact')" class="btn">Get Started</a>
        </div>
    </div>

    <div id="about" class="page">
        <div class="container">
            <h2>About Us</h2>
            <p>This is the about page. We are dedicated to providing excellent service.</p>
        </div>
    </div>

    <div id="services" class="page">
        <div class="container">
            <h2>Our Services</h2>
            <p>We offer a wide range of services to meet your needs.</p>
        </div>
    </div>

    <div id="contact" class="page">
        <div class="container">
            <h2>Contact Us</h2>
            <p>Get in touch with us today!</p>
            <form>
                <input type="text" placeholder="Your Name" style="padding: 10px; margin: 10px; width: 200px;">
                <input type="email" placeholder="Your Email" style="padding: 10px; margin: 10px; width: 200px;">
                <textarea placeholder="Your Message" style="padding: 10px; margin: 10px; width: 200px; height: 100px;"></textarea>
                <button type="submit" class="btn">Send Message</button>
            </form>
        </div>
    </div>

    <script>
        function showPage(pageId) {
            console.log('showPage called with:', pageId);
            
            // Hide all pages
            var pages = document.querySelectorAll('.page');
            console.log('Found pages:', pages.length);
            
            pages.forEach(function(page) {
                page.style.display = 'none';
                page.classList.remove('active');
            });
            
            // Show selected page
            var selectedPage = document.getElementById(pageId);
            if (selectedPage) {
                selectedPage.style.display = 'block';
                selectedPage.classList.add('active');
                console.log('Page shown:', pageId);
            }
            
            // Update navigation
            var navLinks = document.querySelectorAll('.nav-link');
            navLinks.forEach(function(link) {
                link.classList.remove('active');
            });
            
            var activeLink = document.querySelector('[onclick*="' + pageId + '"]');
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
        
        // Initialize
        document.addEventListener('DOMContentLoaded', function() {
            console.log('DOM loaded, showing home page');
            showPage('home');
        });
        
        console.log('Navigation script loaded');
    </script>
</body>
</html>`,
      css: `/* This CSS is now embedded in the HTML */`,
      js: `/* This JS is now embedded in the HTML */`
    };

    console.log('✅ Simple multi-page website generated successfully');
    
    res.json({
      success: true,
      website: simpleTemplate,
      message: 'Simple multi-page website generated successfully!'
    });

  } catch (error) {
    console.error('❌ Error generating website:', error);
    res.status(500).json({ 
      error: 'generation_failed', 
      message: 'Failed to generate website. Please try again.' 
    });
  }
});

// Waitlist route
app.post('/api/waitlist', async (req, res) => {
  try {
    console.log('📧 Waitlist request received:', req.body);
    
    const { name, email, message } = req.body || {};
    
    if (!name || !email || !message) {
      console.log('❌ Missing fields, returning 400');
      return res.status(400).json({ 
        error: 'missing_fields', 
        message: 'Name, email, and message are required' 
      });
    }
    
    console.log('✅ Processing waitlist submission for:', email);
    await sleep(400);
    
    res.json({ ok: true, message: 'Successfully added to waitlist' });
    
  } catch (error) {
    console.error('❌ Error in /api/waitlist:', error);
    res.status(500).json({ 
      error: 'internal_error', 
      message: 'Internal server error' 
    });
  }
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('❌ Unhandled error:', error);
  res.status(500).json({ 
    error: 'internal_error', 
    message: 'Something went wrong' 
  });
});

// 404 handler
app.use('*', (req, res) => {
  console.log('❌ 404 for:', req.originalUrl);
  res.status(404).json({ error: 'not_found', message: 'Route not found' });
});

const port = Number(process.env.PORT || 5000);
app.listen(port, () => {
  console.log(`🚀 API running on http://localhost:${port}`);
  console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🌐 CORS enabled for: http://localhost:5173`);
  console.log(`✅ Routes available:`);
  console.log(`   GET  /api/health`);
  console.log(`   POST /api/generate`);
  console.log(`   POST /api/waitlist`);
});

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }
function escapeHtml(s) { return String(s).replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m])); }