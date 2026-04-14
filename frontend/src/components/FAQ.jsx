// C:\Users\User\Desktop\websetu\frontend\src\components\FAQ.jsx
import React, { useState } from 'react';

function Accordion({ q, a, isOpen, onToggle }) {
  return (
    <button className="accordion__item" aria-expanded={isOpen} onClick={onToggle}>
      <span>{q}</span>
      <span className="acc-icon">{isOpen ? '–' : '+'}</span>
      <div className="accordion__content">{a}</div>
    </button>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: 'Can I export the code?',
      answer: 'Yes. Export clean HTML, CSS, and JS ready to host anywhere.'
    },
    {
      question: 'Does it match my brand?',
      answer: 'Use brand colors and fonts, or choose a theme and tweak.'
    },
    {
      question: 'Do I own the result?',
      answer: 'Yes. You fully own and can modify exported code.'
    }
  ];

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="section section-alt">
      <div className="container">
        <h2 className="section__title">FAQ</h2>
        <div className="accordion">
          {faqs.map((faq, index) => (
            <Accordion 
              key={index} 
              q={faq.question} 
              a={faq.answer} 
              isOpen={openIndex === index}
              onToggle={() => toggleAccordion(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
