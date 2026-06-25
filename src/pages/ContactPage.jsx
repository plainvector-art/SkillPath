import React, { useState } from 'react';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Controlled component handleChange handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    
    // Clear error label when user starts modifying input
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  // Form Client-side Validation Checks
  const validate = () => {
    let tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = "Name is required";
    
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Please enter a valid email address";
    }
    
    if (!formData.subject.trim()) tempErrors.subject = "Subject is required";
    if (!formData.message.trim()) tempErrors.message = "Message is required";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  // Form Submit Handler
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      // Simulate database submit delay
      setSubmitted(true);
      
      // Reset form controls
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });

      // Clear error states
      setErrors({});

      // Set timeout to dismiss success box
      setTimeout(() => {
        setSubmitted(false);
      }, 6000);
    }
  };

  return (
    <div className="contact-page animate-fade-in">
      <div className="container contact-section">
        <div className="contact-grid">
          
          {/* Column 1: Info and Support Detail panel */}
          <div className="contact-info-panel">
            <div>
              <div className="hero-tag" style={{ marginBottom: '12px' }}>Contact Us</div>
              <h2>Connect With SkillPath</h2>
              <p style={{ marginTop: '8px' }}>
                Need help deciding which learning track suits your goals? Have questions about syllabus, scheduling, or enterprise packages? Send us a message and our support team will respond within 24 hours.
              </p>
            </div>

            <ul className="contact-info-list">
              <li className="contact-info-item">
                <div className="contact-info-icon">
                  <FaMapMarkerAlt />
                </div>
                <div className="contact-info-text">
                  <h4>Headquarters</h4>
                  <p>100 Tech Venture Way, Suite 400, San Francisco, CA 94107</p>
                </div>
              </li>
              <li className="contact-info-item">
                <div className="contact-info-icon">
                  <FaPhoneAlt />
                </div>
                <div className="contact-info-text">
                  <h4>Call Details</h4>
                  <p>+1 (800) 555-PATH (Mon-Fri, 9am - 6pm EST)</p>
                </div>
              </li>
              <li className="contact-info-item">
                <div className="contact-info-icon">
                  <FaEnvelope />
                </div>
                <div className="contact-info-text">
                  <h4>Email Admissions</h4>
                  <p>support@skillpath.dev | admissions@skillpath.dev</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Column 2: Controlled input Form Card */}
          <div className="glass-card contact-form-card">
            
            {/* Conditional Rendering of Submission Alerts */}
            {submitted && (
              <div className="alert alert-success">
                <FaCheckCircle size={20} style={{ flexShrink: 0 }} />
                <div>
                  <strong>Success!</strong> Your message has been received. Our team will follow up shortly.
                </div>
              </div>
            )}

            {Object.keys(errors).length > 0 && (
              <div className="alert alert-error">
                <FaExclamationCircle size={20} style={{ flexShrink: 0 }} />
                <div>
                  <strong>Validation Warning!</strong> Please fill in all required fields.
                </div>
              </div>
            )}

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              
              {/* Name Input */}
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className={`form-control ${errors.name ? 'error-field' : ''}`}
                  placeholder="Jane Doe"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
                {errors.name && <span className="error-text">{errors.name}</span>}
              </div>

              {/* Email Input */}
              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className={`form-control ${errors.email ? 'error-field' : ''}`}
                  placeholder="jane.doe@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
                {errors.email && <span className="error-text">{errors.email}</span>}
              </div>

              {/* Subject Input */}
              <div className="form-group">
                <label htmlFor="subject">Subject *</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  className={`form-control ${errors.subject ? 'error-field' : ''}`}
                  placeholder="Inquiry about full-stack curriculum"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
                {errors.subject && <span className="error-text">{errors.subject}</span>}
              </div>

              {/* Message Input */}
              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  className={`form-control ${errors.message ? 'error-field' : ''}`}
                  placeholder="Type your questions or details here..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
                {errors.message && <span className="error-text">{errors.message}</span>}
              </div>

              {/* Submit Action */}
              <button 
                type="submit" 
                className="btn btn-primary" 
                style={{ marginTop: '8px', alignSelf: 'flex-start' }}
              >
                Submit Form
              </button>
            </form>

          </div>

        </div>
      </div>
    </div>
  );
};

export default ContactPage;
