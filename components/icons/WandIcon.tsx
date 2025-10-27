import React from 'react';

const WandIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 4V2m0 14v-2m-7.5-1.5L6 13m0 0L4.5 14.5M19.5 14.5L18 13m0 0l-1.5-1.5M12 10.5a2.5 2.5 0 0 0-5 0V12a2.5 2.5 0 0 0 5 0V10.5z"></path>
    <path d="M12 10.5V2.25A2.25 2.25 0 0 0 9.75 0h-1.5A2.25 2.25 0 0 0 6 2.25V18l3 3 3-3V10.5"></path>
  </svg>
);

export default WandIcon;