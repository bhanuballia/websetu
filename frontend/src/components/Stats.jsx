// C:\Users\User\Desktop\websetu\frontend\src\components\Stats.jsx
import React from 'react';

export default function Stats() {
  return (
    <section className="section stats">
      <div className="container grid grid-3">
        <div className="stat">
          <span className="stat__num">1200</span>
          <span className="stat__label">projects generated</span>
        </div>
        <div className="stat">
          <span className="stat__num">98</span>
          <span className="stat__label">% customer satisfaction</span>
        </div>
        <div className="stat">
          <span className="stat__num">3</span>
          <span className="stat__label">minutes to first draft</span>
        </div>
      </div>
    </section>
  );
}


