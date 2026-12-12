import React from 'react';

export default function Banner({ children, title, subtitle, eyebrow }) {
  return (
    <div className="banner">
      {eyebrow && <span className="banner-eyebrow">{eyebrow}</span>}
      <h1>{title}</h1>
      <div className="banner-divider" />
      {subtitle && <p>{subtitle}</p>}
      {children && <div className="banner-actions">{children}</div>}
    </div>
  );
}
