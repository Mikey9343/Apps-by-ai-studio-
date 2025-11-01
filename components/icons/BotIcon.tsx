
import React from 'react';

const BotIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    {...props}>
    <path d="M14.25 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Z" />
    <path fillRule="evenodd" d="M3 8.25a5.25 5.25 0 0 1 5.25-5.25h7.5A5.25 5.25 0 0 1 21 8.25v7.5a5.25 5.25 0 0 1-5.25 5.25h-7.5A5.25 5.25 0 0 1 3 15.75v-7.5ZM5.25 8.25a3 3 0 0 1 3-3h7.5a3 3 0 0 1 3 3v7.5a3 3 0 0 1-3 3h-7.5a3 3 0 0 1-3-3v-7.5Z" clipRule="evenodd" />
  </svg>
);

export default BotIcon;
