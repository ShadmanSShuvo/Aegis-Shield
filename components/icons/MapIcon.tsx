
import React from 'react';

const MapIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    fill="none" 
    viewBox="0 0 24 24" 
    strokeWidth={1.5} 
    stroke="currentColor" 
    className={className}
  >
    <path 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      d="M9 6.75V15m6-6v8.25m.503-8.495l-9 4.5a.75.75 0 000 1.342l9 4.5a.75.75 0 00.997-.513V7.26a.75.75 0 00-.997-.513z" 
    />
  </svg>
);

export default MapIcon;
