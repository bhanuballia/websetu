// C:\Users\User\Desktop\websetu\frontend\src\utils\helpers.js

export function buildCompleteHTML(html, css, js, currentStyle) {
  const styleVariables = getStyleVariables(currentStyle);
  
  if (html.includes('<style>') || html.includes('<script>')) {
    return html
      .replace(/<style[^>]*>([^<]*)<\/style>/g, `<style>${styleVariables}\n$1\n${css}</style>`)
      .replace(/<script[^>]*>([^<]*)<\/script>/g, `<script>$1\n${js}</script>`);
  }
  
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Preview</title>
  <style>
    ${styleVariables}
    ${css}
  </style>
</head>
<body>
  ${html}
  <script>${js}</script>
</body>
</html>`;
}

export function getStyleVariables(preset) {
  const palettes = {
    clean: ':root{--p:#3a5bff;--t:#0e1332;--bg:#fff;--m:#616996}',
    bold: ':root{--p:#111827;--t:#111827;--bg:#fef08a;--m:#4b5563}',
    minimal: ':root{--p:#111827;--t:#111827;--bg:#ffffff;--m:#6b7280}'
  };
  return palettes[preset] || palettes.clean;
}

export function starterHTML(t, s) {
  return `<header class="s-header">
  <a class="s-logo" href="#">${t}</a>
  <nav class="s-nav">
    <a href="#">Home</a><a href="#">Work</a><a href="#">Contact</a>
  </nav>
</header>
<main class="s-main">
  <section class="s-hero">
    <h1>${t}</h1>
    <p>${s || ''}</p>
    <div class="s-actions"><button class="s-btn">Get Started</button></div>
  </section>
  <section class="s-feats">
    <div class="s-card"><h3>Responsive by default</h3></div>
    <div class="s-card"><h3>On-brand typography</h3></div>
    <div class="s-card"><h3>Components you can edit</h3></div>
  </section>
</main>
<footer class="s-footer">© ${new Date().getFullYear()} — Generated with WebSetu AI</footer>`;
}

export function starterCSS() {
  return `:root{--p:#3a5bff;--t:#0e1332;--bg:#ffffff;--m:#5e6592}
*{box-sizing:border-box}html,body{margin:0;padding:0;font:16px/1.6 system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif;background:var(--bg);color:var(--t)}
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
@media (max-width:900px){.s-feats{grid-template-columns:1fr}}`;
}

export function starterJS() {
  return `document.querySelectorAll('.s-card').forEach(c=>c.addEventListener('mouseenter',()=>{c.style.boxShadow='0 10px 30px rgba(0,0,0,.1)'}));
document.querySelectorAll('.s-card').forEach(c=>c.addEventListener('mouseleave',()=>{c.style.boxShadow='none'}));`;
}