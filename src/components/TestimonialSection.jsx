import React from 'react';
import { FaStar } from 'react-icons/fa';

const testimonials = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "Front-End Developer at Stripe",
    quote: "SkillPath completely transformed how I learn. The combination of structured coding pathways and direct mentor critiques allowed me to secure my junior role in record time. It's a game-changer.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120"
  },
  {
    id: 2,
    name: "David Chen",
    role: "Software Engineer at Figma",
    quote: "The interactive playground coupled with direct feedback channels bridged all of my self-taught knowledge gaps. The UI design lessons in particular are outstanding.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120"
  },
  {
    id: 3,
    name: "Aisha Rahman",
    role: "UX Researcher at Canva",
    quote: "I appreciated the flexibility. The course material is deeply practical, focusing on building production-ready projects rather than purely theoretical quizzes. Highly recommend it!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120"
  }
];

const TestimonialSection = () => {
  return (
    <section className="testimonials-section" id="testimonials">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">Alumni Success</span>
          <h2>Loved by ambitious students</h2>
          <p className="section-description text-center">
            Hear directly from graduates who leveraged the SkillPath framework to transition their careers and build robust professional portfolios.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="glass-card testimonial-card">
              <div>
                <div className="testimonial-rating">
                  {Array.from({ length: testimonial.rating }).map((_, idx) => (
                    <FaStar key={idx} />
                  ))}
                </div>
                <p className="testimonial-quote">"{testimonial.quote}"</p>
              </div>

              <div className="testimonial-user">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.name} 
                  className="testimonial-avatar" 
                />
                <div>
                  <h4 className="testimonial-name">{testimonial.name}</h4>
                  <p className="testimonial-role">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
