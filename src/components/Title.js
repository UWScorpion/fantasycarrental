import React from 'react';

const Title = ({ title, subtitle, eyebrow }) => {
  return (
    <div className="section-title">
      {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
      <h4>{title}</h4>
      <div className="section-divider" />
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
};

export default Title;
