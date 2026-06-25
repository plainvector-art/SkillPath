import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';

const CTABanner = () => {
  return (
    <section className="cta-banner">
      <div className="container">
        <div className="cta-glass-wrapper">
          <div className="cta-content">
            <h2 className="cta-title">Ready to accelerate your career?</h2>
            <p className="cta-desc">
              Unlock immediate access to structured interactive guides, personal milestones tracking, and professional communities. Sign up today and get your custom learning checklist.
            </p>
            <div className="cta-buttons">
              <Link to="/contact" className="btn btn-accent">
                Start For Free <FaArrowRight />
              </Link>
              <Link to="/about" className="btn btn-secondary">
                See How It Works
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTABanner;
