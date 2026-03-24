import React from 'react';

export const Card = ({ children, className = '', hoverEffect = true, gradient }) => {
  const baseClasses = 'bg-white rounded-2xl shadow-lg border border-gray-100';
  const hoverClasses = hoverEffect ? 'hover:shadow-2xl hover:-translate-y-2 transition-all duration-300' : '';
  const gradientClasses = gradient ? `relative before:absolute before:inset-0 before:bg-gradient-to-br ${gradient} before:opacity-0 before:group-hover:opacity-10 before:transition-opacity before:duration-300 before:-z-10` : '';

  return (
    <div className={`group ${baseClasses} ${hoverClasses} ${gradientClasses} ${className}`}>
      {children}
    </div>
  );
};

export default Card;