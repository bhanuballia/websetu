// C:\Users\User\Desktop\websetu\frontend\src\components\Footer.jsx
import React, { useMemo } from 'react';

export default function Footer() {
  const year = useMemo(() => new Date().getFullYear(), []);

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__col">
          <a className="logo" href="#">WebSetu<span className="logo-accent">AI</span></a>
          <p className="muted">Generate, refine, and ship professional websites with AI.</p>
        </div>
        <div className="footer__col">
          <h4>Product</h4>
          <ul className="linklist">
            <li><a href="#how">How it works</a></li>
            <li><a href="#studio">Frontend Studio</a></li>
            <li><a href="#templates">Templates</a></li>
          </ul>
        </div>
        <div className="footer__col">
          <h4>Company</h4>
          <ul className="linklist">
            <li><a href="#pricing">Pricing</a></li>
            <li><a href="#faq">FAQ</a></li>
            <li><a href="#waitlist">Contact</a></li>
          </ul>
        </div>
        <div className="footer__col">
          <span>© {year} WebSetu AI</span>
          <a href="#hero" className="back-to-top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
