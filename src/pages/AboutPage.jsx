import React, { useEffect } from 'react';
import { FaBullseye, FaEye, FaLaptopCode, FaHandsHelping, FaAward } from 'react-icons/fa';

const AboutPage = () => {
  // Automatically scroll to methodology if hash matches on page load
  useEffect(() => {
    if (window.location.hash === '#methodology') {
      const element = document.getElementById('methodology');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, []);

  return (
    <div className="about-page animate-fade-in">
      {/* Page Hero Header */}
      <section className="about-hero">
        <div className="container">
          <div className="hero-tag">Our Story</div>
          <h1>Empowering the Next Generation of <span>Builders</span></h1>
          <p className="hero-description" style={{ margin: '16px auto' }}>
            SkillPath is built by industry professionals and technical educators to bridge the gap between classroom theory and enterprise execution.
          </p>
        </div>
      </section>

      {/* Introduction and Platform Statistics Grid */}
      <section className="container">
        <div className="about-intro-grid">
          <div className="about-intro-content">
            <h2>Welcome to SkillPath</h2>
            <p>
              In a rapidly shifting technological economy, traditional college curriculums struggle to match modern development cycles. We started SkillPath with a clear, uncompromising premise: the best way to master a high-growth profession is through continuous building, backed by direct feedback from expert mentors.
            </p>
            <p>
              Our learning tracks are custom-designed by senior practitioners, ensuring you learn only the relevant tools, frameworks, and methodologies deployed in modern companies.
            </p>
          </div>
          <div className="about-visual-cards">
            <div className="about-mini-card">
              <div className="card-number">94%</div>
              <div className="card-label">Placement Rate</div>
            </div>
            <div className="about-mini-card">
              <div className="card-number">45k+</div>
              <div className="card-label">Active Learners</div>
            </div>
            <div className="about-mini-card">
              <div className="card-number">120+</div>
              <div className="card-label">Hiring Partners</div>
            </div>
            <div className="about-mini-card">
              <div className="card-number">1-on-1</div>
              <div className="card-label">Mentor Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="mission-vision-section">
        <div className="container mv-grid">
          {/* Mission Card */}
          <div className="glass-card mv-card mv-card-indigo">
            <div className="mv-icon">
              <FaBullseye />
            </div>
            <h3>Our Mission</h3>
            <p>
              To democratize technical education globally by providing accessible, structured, and practical pathways that enable anyone to build production-ready projects and launch fulfilling careers.
            </p>
          </div>

          {/* Vision Card */}
          <div className="glass-card mv-card">
            <div className="mv-icon">
              <FaEye />
            </div>
            <h3>Our Vision</h3>
            <p>
              To establish a global standard for credential-based hiring, where personal portfolio quality and verified skills surpass credentials, making employment direct and transparent.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose SkillPath Grids */}
      <section className="container" style={{ padding: '80px 0' }}>
        <div className="section-header">
          <span className="section-subtitle">Platform Advantages</span>
          <h2>The SkillPath Difference</h2>
          <p className="section-description">
            We focus on outcome-oriented learning structures that support active, engaged, and successful education.
          </p>
        </div>

        <div className="features-grid">
          <div className="glass-card feature-card">
            <div className="feature-icon-wrapper">
              <FaLaptopCode />
            </div>
            <h3>Interactive Environments</h3>
            <p>Write, compile, and execute code within your browser. Receive instant syntax verification and step-by-step assistance.</p>
          </div>

          <div className="glass-card feature-card">
            <div className="feature-icon-wrapper">
              <FaHandsHelping />
            </div>
            <h3>Direct Career Placement</h3>
            <p>Gain access to our job boards, get custom recruiter recommendations, and receive live mock interview training.</p>
          </div>

          <div className="glass-card feature-card">
            <div className="feature-icon-wrapper">
              <FaAward />
            </div>
            <h3>Verified Credentials</h3>
            <p>Earn cryptographic certificates and public portfolio profiles that you can link to your LinkedIn page and resumes.</p>
          </div>
        </div>
      </section>

      {/* Learning Methodology Stepper */}
      <section className="methodology-section" id="methodology" style={{ background: 'rgba(15, 23, 42, 0.3)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Our System</span>
            <h2>How You Learn on SkillPath</h2>
            <p className="section-description">
              Our educational framework is optimized for maximum memory retention and practical application.
            </p>
          </div>

          <div className="method-grid">
            <div className="method-card">
              <div className="method-step">Step 01</div>
              <h4>Select Your Route</h4>
              <p>Pick a professional path aligned with your ambitions, from Front-End engineering to Cloud management.</p>
            </div>
            <div className="method-card">
              <div className="method-step">Step 02</div>
              <h4>Solve Practical Labs</h4>
              <p>Tackle interactive coding challenges in our sandboxes, validation checks running locally.</p>
            </div>
            <div className="method-card">
              <div className="method-step">Step 03</div>
              <h4>Submit Milestone Projects</h4>
              <p>Build comprehensive projects and submit them to expert mentors for real pull request feedback.</p>
            </div>
            <div className="method-card">
              <div className="method-step">Step 04</div>
              <h4>Pitch to Hiring Partners</h4>
              <p>Display your verified portfolio pages directly to recruiters through our specialized networking channels.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
