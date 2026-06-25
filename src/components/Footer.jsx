import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FaGraduationCap, 
  FaFacebookF, 
  FaTwitter, 
  FaLinkedinIn, 
  FaGithub, 
  FaPhoneAlt, 
  FaEnvelope, 
  FaMapMarkerAlt 
} from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Introduction */}
          <div className="footer-about">
            <Link to="/" className="logo footer-logo">
              <FaGraduationCap size={28} />
              <span>SkillPath</span>
            </Link>
            <p>
              Empowering global learners to acquire tech and creative competencies through guided pathways, custom interactive environments, and dedicated community feedback.
            </p>
            <div className="footer-socials">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="social-icon" 
                aria-label="Visit Facebook"
              >
                <FaFacebookF />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="social-icon" 
                aria-label="Visit Twitter"
              >
                <FaTwitter />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="social-icon" 
                aria-label="Visit LinkedIn"
              >
                <FaLinkedinIn />
              </a>
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="social-icon" 
                aria-label="Visit GitHub"
              >
                <FaGithub />
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div>
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/about">About Us</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Platform Resource Links */}
          <div>
            <h4 className="footer-heading">Resources</h4>
            <ul className="footer-links">
              <li>
                <a href="#features">Features</a>
              </li>
              <li>
                <a href="#testimonials">Testimonials</a>
              </li>
              <li>
                <Link to="/about#methodology">Methodology</Link>
              </li>
            </ul>
          </div>

          {/* Platform Contacts */}
          <div>
            <h4 className="footer-heading">Contact Info</h4>
            <ul className="footer-contact-info">
              <li>
                <FaMapMarkerAlt />
                <span>100 Tech Venture Way, Suite 400, San Francisco, CA 94107</span>
              </li>
              <li>
                <FaPhoneAlt />
                <span>+1 (800) 555-PATH</span>
              </li>
              <li>
                <FaEnvelope />
                <span>support@skillpath.dev</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright details */}
        <div className="footer-bottom">
          <p>&copy; {currentYear} SkillPath. All rights reserved.</p>
          <p>Built as a modern React Project.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
