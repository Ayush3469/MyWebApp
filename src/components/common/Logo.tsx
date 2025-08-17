import React from 'react';

interface LogoProps {
  className?: string;
  size?: number;
}

export function Logo({ className = "", size = 32 }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer circle */}
      <circle cx="50" cy="50" r="48" stroke="#06b6d4" strokeWidth="4" fill="none"/>
      
      {/* Three interlocking S shapes */}
      <path
        d="M30 35 Q45 25 60 35 Q75 45 70 60 Q65 75 50 65 Q35 55 30 35"
        fill="#06b6d4"
        stroke="#000000"
        strokeWidth="1"
      />
      <path
        d="M40 30 Q55 20 70 30 Q85 40 80 55 Q75 70 60 60 Q45 50 40 30"
        fill="#06b6d4"
        stroke="#000000"
        strokeWidth="1"
      />
      <path
        d="M20 40 Q35 30 50 40 Q65 50 60 65 Q55 80 40 70 Q25 60 20 40"
        fill="#06b6d4"
        stroke="#000000"
        strokeWidth="1"
      />
    </svg>
  );
}
