// C:\Users\User\Desktop\websetu\script.js
(function () {
  const root = document.documentElement;
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) root.setAttribute('data-theme', savedTheme);
  else root.setAttribute('data-theme', prefersDark ? 'dark' : 'light');

  const themeBtn = document.querySelector('.theme-toggle');
  themeBtn.addEventListener('click', () => {
    const current = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', current);
    localStorage.setItem('theme', current);
  });

  const nav = document.querySelector('.nav');
  const navToggle = document.querySelector('.nav-toggle');
  navToggle.addEventListener('click', () => {
    const open = nav.getAttribute('data-open') === 'true';
    nav.setAttribute('data-open', String(!open));
    navToggle.setAttribute('aria-expanded', String(!open));
  });
  nav.addEventListener('click', (e) => {
    const t = e.target;
    if (t.matches('a[href^="#"]')) {
      nav.setAttribute('data-open', 'false');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });

  document.getElementById('year').textContent = new Date().getFullYear();

  // AI prompt -> draft blueprint
  const promptEl = document.getElementById('promptInput');
  const genBtn = document.getElementById('generateBtn');
  const statusEl = document.getElementById('genStatus');
  const chips = document.querySelectorAll('.chip');
  const loader = document.getElementById('loader');
  const frame = document.getElementById('previewFrame');

  let currentStyle = 'clean';
  chips.forEach(c => c.addEventListener('click', () => {
    chips.forEach(x => x.removeAttribute('data-active'));
    c.setAttribute('data-active', 'true');
    currentStyle = c.getAttribute('data-style') || 'clean';
    // Re-apply style to iframe
    if (frame?.contentDocument) injectStylePreset(frame.contentDocument, currentStyle);
  }));

  // Studio editor tabs
  const tabBtns = document.querySelectorAll('.tab');
  const editor = document.getElementById('editor');
  const applyBtn = document.getElementById('applyBtn');
  const downloadBtn = document.getElementById('downloadBtn');

  const files = {
    html: starterHTML('Your AI Website', 'Crafted with WebSetu AI.'),
    css: starterCSS(),
    js: starterJS()
  };
  let activeTab = 'html';
  renderEditor();

  tabBtns.forEach(btn => btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.removeAttribute('data-active'));
    btn.setAttribute('data-active', 'true');
    activeTab = btn.getAttribute('data-tab') || 'html';
    renderEditor();
  }));

  editor.addEventListener('input', () => {
    files[activeTab] = editor.value;
  });

  genBtn.addEventListener('click', async () => {
    const text = (promptEl?.value || '').trim();
    if (!text) {
      statusEl.textContent = 'Describe your website idea to begin.';
      promptEl?.focus();
      return;
    }
    statusEl.textContent = 'Generating preview...';
    loader.hidden = false;
    await wait(700);

    // Draft new blueprint and regenerate files
    const bp = draftBlueprint(text);
    files.html = starterHTML(bp.title, bp.subtitle, bp.features);
    files.css = starterCSS();
    files.js = starterJS();
    renderEditor();
    applyToPreview();
    loader.hidden = true;
    statusEl.textContent = 'Preview generated. You can switch styles or edit the code.';
  });

  applyBtn.addEventListener('click', applyToPreview);

  downloadBtn.addEventListener('click', () => {
    const zipParts = [
      ['index.html', files.html],
      ['styles.css', files.css],
      ['script.js', files.js]
    ];
    // Simple data URL download (single file bundle)
    const bundle = [
      '/* WebSetu AI export (bundle) */',
      '/* index.html */', files.html,
      '/* styles.css */', files.css,
      '/* script.js */', files.js
    ].join('\n\n');
    const blob = new Blob([bundle], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'websetu-export.txt'; a.click();
    URL.revokeObjectURL(url);
  });

  function renderEditor() {
    editor.value = files[activeTab];
  }

  function applyToPreview() {
    const doc = frame.contentDocument;
    if (!doc) return;
    const srcdoc = buildSrcDoc(files.html, files.css, files.js);
    frame.srcdoc = srcdoc;
    // Give iframe a tick to mount before styling
    setTimeout(() => {
      if (frame.contentDocument) injectStylePreset(frame.contentDocument, currentStyle);
    }, 5);
  }

  function starterHTML(title, subtitle, feats = ['Responsive by default', 'On-brand typography', 'Accessible components']) {
    return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(title)}</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <header class="s-header">
    <a class="s-logo" href="#">${escapeHtml(title)}</a>
    <nav class="s-nav">
      <a href="#">Home</a><a href="#">Work</a><a href="#">Contact</a>
    </nav>
  </header>
  <main class="s-main">
    <section class="s-hero">
      <h1>${escapeHtml(title)}</h1>
      <p>${escapeHtml(subtitle || '')}</p>
      <div class="s-actions"><button class="s-btn">Get Started</button></div>
    </section>
    <section class="s-feats">
      ${feats.map(f => `<div class="s-card"><h3>${escapeHtml(f)}</h3></div>`).join('')}
    </section>
  </main>
  <footer class="s-footer">© ${new Date().getFullYear()} — Generated with WebSetu AI</footer>
  <script src="script.js"></script>
</body>
</html>`;
  }

  function starterCSS() {
    return `:root { --p:#3a5bff; --t:#0e1332; --bg:#ffffff; --m:#5e6592; }
*{box-sizing:border-box} html,body{margin:0;padding:0;font:16px/1.6 system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif;background:var(--bg);color:var(--t)}
.s-header{display:flex;gap:1rem;align-items:center;justify-content:space-between;padding:1rem;border-bottom:1px solid #eee}
.s-logo{font-weight:800;color:var(--t);text-decoration:none}
.s-nav a{color:var(--t);text-decoration:none;margin-left:.8rem}
.s-main{max-width:1000px;margin:0 auto;padding:1rem}
.s-hero{padding:3rem 0}
.s-hero h1{margin:0 0 .3rem;font-size:clamp(2rem,4vw,3rem)}
.s-hero p{color:var(--m);margin:0 0 1rem}
.s-actions .s-btn{background:var(--p);color:#fff;border:0;border-radius:10px;padding:.7rem 1rem;cursor:pointer}
.s-feats{display:grid;gap:1rem;grid-template-columns:repeat(3,minmax(0,1fr));padding:1.2rem 0}
.s-card{padding:1rem;border:1px solid #eee;border-radius:12px}
.s-footer{border-top:1px solid #eee;padding:1rem;color:var(--m);text-align:center}
@media (max-width:900px){.s-feats{grid-template-columns:1fr}}
`;
  }

  function starterJS() {
    return `document.querySelectorAll('.s-card').forEach(c=>c.addEventListener('mouseenter',()=>{c.style.boxShadow='0 10px 30px rgba(0,0,0,.1)'}));
document.querySelectorAll('.s-card').forEach(c=>c.addEventListener('mouseleave',()=>{c.style.boxShadow='none'}));
`;
  }

  function buildSrcDoc(html, css, js) {
    // Use provided HTML if it has <html>, else wrap
    if (/<html[\s\S]*<\/html>/i.test(html)) {
      return html.replace('</head>', `<style id="ws-style"></style></head>`).replace('</body>', `<script id="ws-script"></script></body>`);
    }
    return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style id="ws-style"></style></head><body><div id="app"></div><script id="ws-script"></script></body></html>`;
  }

  function injectStylePreset(doc, preset) {
    const styleEl = doc.getElementById('ws-style');
    if (!styleEl) return;
    const palettes = {
      clean: ':root{--p:#3a5bff;--t:#0e1332;--bg:#fff;--m:#616996}',
      bold: ':root{--p:#111827;--t:#111827;--bg:#fef08a;--m:#4b5563}',
      minimal: ':root{--p:#111827;--t:#111827;--bg:#ffffff;--m:#6b7280}'
    };
    const swap = palettes[preset] || palettes.clean;
    // Try to merge into existing CSS if present
    const cssTag = doc.querySelector('style:not(#ws-style), link[rel="stylesheet"]');
    styleEl.textContent = `${swap}\n/* theme injected by WebSetu AI */`;
    // Inject files.css if there is only ws-style present
    if (!cssTag) {
      styleEl.textContent += `\n${starterCSS()}`;
    }
  }

  function draftBlueprint(prompt) {
    const title = prompt.split(/[.!?]/)[0].slice(0, 80) || 'Your AI Website';
    const subtitle = 'Crafted instantly with WebSetu AI.';
    const features = [
      'Responsive by default', 'On-brand typography', 'Components you can edit'
    ];
    return { title, subtitle, features };
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
  }

  function wait(ms) { return new Promise(r => setTimeout(r, ms)); }

  // Templates seed -> fill prompt
  document.querySelectorAll('.template').forEach(t => {
    t.addEventListener('click', () => {
      const tpl = t.getAttribute('data-template');
      const seeds = {
        portfolio: 'A premium portfolio for a UX designer with case studies, skills grid, and a contact form.',
        startup: 'A bold SaaS landing with hero, features, testimonials, and pricing.',
        restaurant: 'A cozy restaurant site with seasonal menu, reservation CTA, and map.'
      };
      if (promptEl) promptEl.value = seeds[tpl] || '';
      promptEl?.focus();
    });
  });

  // Accordion
  document.querySelectorAll('.accordion__item').forEach(item => {
    item.setAttribute('aria-expanded', 'false');
    item.addEventListener('click', () => {
      const open = item.getAttribute('aria-expanded') === 'true';
      item.setAttribute('aria-expanded', String(!open));
      const icon = item.querySelector('.acc-icon');
      if (icon) icon.textContent = open ? '+' : '–';
    });
  });

  // Stats count-up
  const numbers = document.querySelectorAll('.stat__num[data-count]');
  if (numbers.length) {
    const observer = new IntersectionObserver((entries, obs) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const el = entry.target;
          const end = parseInt(el.getAttribute('data-count') || '0', 10);
          animateCount(el, end, 900);
          obs.unobserve(el);
        }
      }
    }, { threshold: 0.5 });
    numbers.forEach(n => observer.observe(n));
  }
  function animateCount(el, end, duration) {
    const start = 0;
    const t0 = performance.now();
    function frame(t) {
      const p = Math.min(1, (t - t0) / duration);
      const val = Math.floor(start + (end - start) * easeOutCubic(p));
      el.textContent = String(val);
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  function easeOutCubic(x) { return 1 - Math.pow(1 - x, 3); }

  // Waitlist form
  const form = document.getElementById('contactForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    const status = document.getElementById('formStatus');

    const errors = {
      name: validate(name.value.trim().length >= 2, 'Name must be at least 2 characters.'),
      email: validate(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()), 'Enter a valid email.'),
      message: validate(message.value.trim().length >= 10, 'Tell us a bit more (10+ chars).')
    };

    document.getElementById('nameError').textContent = errors.name;
    document.getElementById('emailError').textContent = errors.email;
    document.getElementById('messageError').textContent = errors.message;

    const hasError = Object.values(errors).some(Boolean);
    if (hasError) { status.textContent = 'Please fix the errors above.'; return; }

    status.textContent = 'Submitting...';
    setTimeout(() => {
      status.textContent = 'Thanks! We’ll email you when your spot opens.';
      form.reset();
    }, 800);
  });

  function validate(cond, msg) { return cond ? '' : msg; }
})();

