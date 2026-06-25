import React from 'react';
import HeroSection from '../components/HeroSection';
import FeatureCard from '../components/FeatureCard';
import TestimonialSection from '../components/TestimonialSection';
import CTABanner from '../components/CTABanner';
import { FaTerminal, FaUserGraduate, FaMapSigns } from 'react-icons/fa';

const features = [
  {
    id: 1,
    title: "Interactive Learning",
    description: "Write code directly in our built-in browser-based sandboxes with automatic tests, instant warnings, and live step-by-step visualizations. Learn by constructing.",
    icon: FaTerminal
  },
  {
    id: 2,
    title: "Expert Mentors",
    description: "Consult with engineers and product designers from industry-leading companies. Receive structural code reviews, resume optimizations, and weekly check-ins.",
    icon: FaUserGraduate
  },
  {
    id: 3,
    title: "Career Guidance",
    description: "Step-by-step career blueprints, behavioral mock interviews, LinkedIn profiles building assistance, and access to our platform's exclusive talent pool.",
    icon: FaMapSigns
  }
];

const LandingPage = () => {
  return (
    <div className="landing-page">
      {/* Hero Section */}
      <HeroSection />

      {/* Reusable dynamically-rendered Features Section */}
      <section className="features-section" id="features">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Features</span>
            <h2>Built For Modern Builders</h2>
            <p className="section-description">
              Skip the endless tutorial loops. Our custom ecosystem provides hands-on practice, peer support, and direct professional critique.
            </p>
          </div>

          <div className="features-grid">
            {features.map((feature) => (
              <FeatureCard 
                key={feature.id}
                title={feature.title}
                description={feature.description}
                icon={feature.icon}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Alumni Testimonials */}
      <TestimonialSection />

      {/* Action Banner */}
      <CTABanner />
    </div>
  );
};

export default LandingPage;
