import React from 'react';

export const SectionTitle = ({ title, subtitle, description, center = true, badge }) => {
  return (
    <div className={`${center ? 'text-center' : ''} mb-12 sm:mb-16`}>
      {badge && (
        <div className="inline-flex items-center gap-2 bg-emerald-50 px-4 sm:px-5 py-2 rounded-full mb-6">
          {badge.icon}
          <span className="text-xs sm:text-sm font-semibold text-emerald-700">
            {badge.text}
          </span>
        </div>
      )}
      
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-5 text-gray-900">
        {title}
      </h2>
      
      {subtitle && (
        <p className="text-lg sm:text-xl text-emerald-600 font-medium mb-3">
          {subtitle}
        </p>
      )}
      
      {description && (
        <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionTitle;