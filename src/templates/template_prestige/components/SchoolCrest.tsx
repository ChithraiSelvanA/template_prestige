"use client";
import React from 'react';

interface SchoolCrestProps {
  className?: string;
  size?: number;
}

export default function SchoolCrest({ className = "w-12 h-12", size }: SchoolCrestProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      style={size ? { width: size, height: size } : undefined}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer dual premium gold concentric rings */}
      <circle cx="60" cy="60" r="56" fill="none" stroke="#C9A84C" strokeWidth="2" />
      <circle cx="60" cy="60" r="51" fill="#1B3C8A" stroke="#C9A84C" strokeWidth="1" />
      
      {/* Outer Circle Ribbon Text Backplane (Shadow ring) */}
      <circle cx="60" cy="60" r="41" fill="none" stroke="#C9A84C" strokeWidth="1" strokeDasharray="3 2" />

      {/* Embedded circular text helper or traditional school moniker letters */}
      <g fill="#FAF8F4" fontSize="5" fontWeight="900" fontFamily="sans-serif" letterSpacing="0.8">
        <text x="60" y="16" textAnchor="middle">ST. THOMAS PRESTIGE ACADEMY</text>
        <text x="60" y="108" textAnchor="middle" fill="#C9A84C" fontSize="4.5">ESTD 1987 • CHENNAI</text>
      </g>

      {/* Traditional Shield of Integrity */}
      <path
        d="M60 26 
           C78 26, 81 31, 81 48 
           C81 68, 60 88, 60 92 
           C60 88, 39 68, 39 48 
           C39 31, 42 26, 60 26 Z"
        fill="#102760"
        stroke="#C9A84C"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Left/Right Laurel Wreath branches (Wreath of outstanding excellence) */}
      <g fill="#C9A84C">
        {/* Left Branch Leaves */}
        <path d="M31 40 c-2,-2 -5,-1 -6,1 c1,1 3,1 4.5,-0.5" />
        <path d="M29 48 c-3,-1 -6,0 -6,3 c2,0 4,-1 5,-2" />
        <path d="M29 57 c-3,1 -5,3 -4,6 c2,-1 3,-3 3.5,-5" />
        <path d="M32 66 c-2,2 -3,5 -1,7 c1,-1 2,-4 2,-6" />
        <path d="M38 74 c-1,2 -1,6 2,7 c0,-2 0,-5 -1,-6" />
        {/* Right Branch Leaves */}
        <path d="M89 40 c2,-2 5,-1 6,1 c-1,1 -3,1 -4.5,-0.5" />
        <path d="M91 48 c3,-1 6,0 6,3 c-2,0 -4,-1 -5,-2" />
        <path d="M91 57 c3,1 5,3 4,6 c-2,-1 -3,-3 -3.5,-5" />
        <path d="M88 66 c2,2 3,5 1,7 c-1,-1 -2,-4 -2,-6" />
        <path d="M82 74 c1,2 1,6 -2,7 c0,-2 0,-5 1,-6" />
      </g>

      {/* Internal Shield details: Three Gold Stars of Virtue, Truth, Merit */}
      <g fill="#C9A84C">
        {/* Star 1 */}
        <polygon points="60,30 61.5,33.5 65,33.5 62,35.5 63,39 60,37 57,39 58,35.5 55,33.5 58.5,33.5" />
        {/* Star 2 */}
        <polygon points="49,34 50,36.5 53,36.5 50.5,38 51.5,41 49,39.5 46.5,41 47.5,38 45,36.5 48,36.5" />
        {/* Star 3 */}
        <polygon points="71,34 72,36.5 75,36.5 72.5,38 73.5,41 71,39.5 68.5,41 69.5,38 67,36.5 70,36.5" />
      </g>

      {/* Glowing Torch of Knowledge / Enlightenment */}
      <g>
        {/* Torch Flame */}
        <path d="M60 38 c-2.5 0 -4.5 4 -2.5 8 c1.5 3 3.5 3 5 0 c2 -4 0 -8 -2.5 -8 z" fill="#E25C3C" />
        <path d="M60 41 c-1 0 -1.8 1.5 -1 3.2 c0.6 1.2 1.4 1.2 2 0 c0.8 -1.6 0 -3.2 -1 -3.2 z" fill="#FAF8F4" />
        {/* Handle */}
        <path d="M58.5 47 L61.5 47 L60 55 Z" fill="#C9A84C" stroke="#FAF8F4" strokeWidth="0.5" />
      </g>

      {/* Open Book of Academics & Wisdom */}
      <path
        d="M48 58 
           C54 55, 59 56, 60 59 
           C61 56, 66 55, 72 58 
           V73 
           C66 70, 61 71, 60 74 
           C59 71, 54 70, 48 73 Z"
        fill="#FAF8F4"
        stroke="#C9A84C"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Book Center spine divider */}
      <line x1="60" y1="59" x2="60" y2="74" stroke="#C9A84C" strokeWidth="1.2" />

      {/* Fine lines on pages representing text */}
      <g stroke="#1B3C8A" strokeWidth="0.5" strokeLinecap="round" opacity="0.6">
        <line x1="51" y1="62" x2="56" y2="61.5" />
        <line x1="51" y1="65" x2="56" y2="64.5" />
        <line x1="51" y1="68" x2="56" y2="67.5" />
        <line x1="64" y1="61.5" x2="69" y2="62" />
        <line x1="64" y1="64.5" x2="69" y2="65" />
        <line x1="64" y1="67.5" x2="69" y2="68" />
      </g>

      {/* Noble Ribbon Scroll banner at bottom */}
      <g>
        {/* Main Banner body */}
        <path
          d="M32 80 
             C45 85, 75 85, 88 80 
             C84 87, 36 87, 32 80 Z"
          fill="#FAF8F4"
          stroke="#C9A84C"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Left Fold back */}
        <path d="M32 80 L26 84 L32 86 Z" fill="#C9A84C" stroke="#C9A84C" strokeWidth="0.5" />
        {/* Right Fold back */}
        <path d="M88 80 L94 84 L88 86 Z" fill="#C9A84C" stroke="#C9A84C" strokeWidth="0.5" />

        {/* Scroll Ribbon Banner text */}
        <text
          x="60"
          y="84.5"
          fill="#102760"
          fontSize="4.5"
          fontWeight="900"
          fontFamily="serif"
          fontStyle="italic"
          textAnchor="middle"
          letterSpacing="0.4"
        >
          VIRTUS ET EXCELLENTIA
        </text>
      </g>
    </svg>
  );
}
