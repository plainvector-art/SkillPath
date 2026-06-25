import React from 'react';

const FeatureCard = ({ title, description, icon: Icon }) => {
  return (
    <article className="glass-card feature-card">
      <div className="feature-icon-wrapper">
        <Icon aria-hidden="true" />
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
};

export default FeatureCard;
