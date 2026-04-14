// C:\Users\User\Desktop\websetu\frontend\src\components\Pricing.jsx
import React from 'react';

export default function Pricing() {
  const scrollToWaitlist = () => {
    const waitlistSection = document.getElementById('waitlist');
    if (waitlistSection) {
      waitlistSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const plans = [
    {
      name: 'Free',
      description: 'Great to try',
      features: ['3 generations/day', 'Basic templates', 'Export static files'],
      cta: 'Get started',
      secondary: true
    },
    {
      name: 'Pro',
      description: 'For creators',
      features: ['Unlimited generations', 'Brand themes + fonts', 'Custom components'],
      cta: 'Upgrade',
      popular: true
    },
    {
      name: 'Teams',
      description: 'For startups',
      features: ['Collaboration', 'Version history', 'Priority support'],
      cta: 'Contact sales',
      secondary: true
    }
  ];

  return (
    <section id="pricing" className="section">
      <div className="container">
        <h2 className="section__title">Simple pricing</h2>
        <div className="grid grid-3">
          {plans.map((plan) => (
            <article key={plan.name} className={`card price ${plan.popular ? 'price--pro' : ''}`}>
              {plan.popular && <div className="tag">Popular</div>}
              <h3>{plan.name}</h3>
              <p className="muted">{plan.description}</p>
              <ul className="list">
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <button 
                onClick={scrollToWaitlist}
                className={`btn ${plan.secondary ? 'btn-secondary' : ''}`}
              >
                {plan.cta}
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
    );
}
