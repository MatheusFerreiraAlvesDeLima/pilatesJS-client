import React from 'react';

export const Badge = ({ children, variant = 'default', gradient }) => {
  const variantClasses = {
    default: 'bg-gray-100 text-gray-700',
    success: 'bg-emerald-100 text-emerald-700',
    warning: 'bg-yellow-100 text-yellow-700',
    error: 'bg-red-100 text-red-700',
    info: 'bg-blue-100 text-blue-700'
  };

  return (
    <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold ${gradient ? gradient : variantClasses[variant]}`}>
      {children}
    </span>
  );
};

export default Badge;