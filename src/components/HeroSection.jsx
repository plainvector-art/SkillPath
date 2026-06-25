import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaCode, FaChartLine } from 'react-icons/fa';

const HeroSection = () => {
  return (
    <section className="hero">
      <div className="container hero-grid">
        {/* Left Column: Heading, Subtext, Call to Action */}
        <div className="hero-content animate-fade-in">
          <div className="hero-tag">Elevate Your Expertise</div>
          <h1 className="hero-title">
            Master Skills, Build Projects, <span>Shape Your Future</span>
          </h1>
          <p className="hero-description">
            SkillPath is a structured learning platform connecting motivated students with personalized pathways, real-world project portfolios, and career-advancing mentorship.
          </p>
          <div className="hero-actions">
            <Link to="/contact" className="btn btn-primary">
              Start Learning Now <FaArrowRight />
            </Link>
            <Link to="/about" className="btn btn-secondary">
              Explore Methodology
            </Link>
          </div>
        </div>

        {/* Right Column: Visual Layout with Glassmorphic Floating Badges */}
        <div className="hero-visual animate-fade-in">
          <div className="hero-image-wrapper">
            <div className="hero-graphic">
              {/* Floating Badge 1 */}
              <div className="floating-element fe-1">
                <div className="fe-icon fe-indigo">
                  <FaCode />
                </div>
                <div className="fe-text">
                  <div>Interactive Coding</div>
                  <div>Zero local setup needed</div>
                </div>
              </div>
              
              {/* Floating Badge 2 */}
              <div className="floating-element fe-2">
                <div className="fe-icon fe-cyan">
                  <FaChartLine />
                </div>
                <div className="fe-text">
                  <div>Mentorship Progress</div>
                  <div>Weekly expert evaluations</div>
                </div>
              </div>

              {/* Graphic Center Content */}
              <div style={{ textAlign: 'center', zIndex: 2 }}>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '8px' }}>Full-Stack Path</h3>
                <div style={{
                  height: '8px', 
                  width: '180px', 
                  background: 'rgba(255,255,255,0.08)', 
                  borderRadius: '4px',
                  margin: '16px auto',
                  overflow: 'hidden',
                  position: 'relative'
                }}>
                  <div style={{
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    height: '100%',
                    width: '74%',
                    background: 'linear-gradient(90deg, var(--color-primary), var(--color-accent))',
                    borderRadius: '4px'
                  }}></div>
                </div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                  74% of syllabus finished
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
