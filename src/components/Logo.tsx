import React, { useState } from 'react';
import officialLogoImg from '../assets/images/iki_startup_logo_1786784977633.jpg';

interface LogoProps {
  className?: string;
  showSubtitle?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({ className = '', showSubtitle = true, size = 'md' }) => {
  const [imageError, setImageError] = useState(false);

  const sizeClasses = {
    sm: 'w-9 h-9',
    md: 'w-12 h-12 md:w-13 md:h-13',
    lg: 'w-16 h-16 md:w-20 md:h-20',
  };

  const textClasses = {
    sm: 'text-lg',
    md: 'text-xl md:text-2xl',
    lg: 'text-3xl md:text-4xl',
  };

  const subTextClasses = {
    sm: 'text-[9px]',
    md: 'text-[10px] md:text-xs',
    lg: 'text-xs md:text-sm',
  };

  return (
    <div className={`inline-flex items-center gap-3.5 select-none ${className}`}>
      {/* Official IKI STARTUP Logo Emblem with enhanced clarity */}
      <div className={`relative ${sizeClasses[size]} rounded-2xl overflow-hidden flex items-center justify-center p-0.5 bg-[#0A192F] border-2 border-orange-500/40 shadow-[0_0_20px_rgba(249,115,22,0.35)] transition-all duration-300 group-hover:scale-105 group-hover:border-orange-400 group-hover:shadow-[0_0_25px_rgba(249,115,22,0.5)]`}>
        {!imageError ? (
          <img
            src={officialLogoImg}
            alt="IKI STARTUP Logo"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover rounded-xl contrast-[1.12] brightness-[1.08] saturate-[1.15] filter drop-shadow-md"
            referrerPolicy="no-referrer"
          />
        ) : (
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full filter drop-shadow-[0_0_12px_rgba(249,115,22,0.4)]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Outer glow ring */}
            <circle cx="50" cy="50" r="45" stroke="url(#logoGlow)" strokeWidth="2" strokeDasharray="4 4" opacity="0.6" />
            
            {/* Lightbulb Base */}
            <path d="M40 75 H60 V82 C60 85 55 88 50 88 C45 88 40 85 40 82 V75 Z" fill="#E2E8F0" />
            <path d="M42 85 H58 V88 C58 89 54 91 50 91 C46 91 42 89 42 85 Z" fill="#94A3B8" />

            {/* Sprouting Leaf at Right */}
            <path d="M62 62 C72 58 82 64 80 75 C70 78 64 70 62 62 Z" fill="#22C55E" />
            <path d="M62 62 C68 68 74 72 80 75" stroke="#15803D" strokeWidth="2" />

            {/* Rocket Body / Lightbulb Dome */}
            <path d="M30 65 C22 55 25 40 38 28 L50 15 V65 H30 Z" fill="#F97316" />
            <path d="M70 65 C78 55 75 40 62 28 L50 15 V65 H70 Z" fill="#A855F7" />
            <path d="M50 12 L65 30 C68 45 62 65 50 72 C38 65 32 45 35 30 L50 12 Z" fill="#FFFFFF" />
            
            <circle cx="50" cy="36" r="6" fill="#0F172A" stroke="#F97316" strokeWidth="2" />
            <path d="M44 72 L50 85 L56 72 C53 76 47 76 44 72 Z" fill="#EF4444" />

            <defs>
              <linearGradient id="logoGlow" x1="0" y1="0" x2="100" y2="100">
                <stop offset="0%" stopColor="#F97316" />
                <stop offset="50%" stopColor="#22C55E" />
                <stop offset="100%" stopColor="#A855F7" />
              </linearGradient>
            </defs>
          </svg>
        )}
      </div>

      {/* Brand Typography */}
      <div className="flex flex-col">
        <div className={`font-extrabold tracking-tight font-['Cairo'] leading-none flex items-center ${textClasses[size]}`}>
          <span className="text-white">IKI </span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-orange-400 to-amber-300 mr-1.5">STARTUP</span>
        </div>
        {showSubtitle && (
          <span className={`font-medium tracking-wide text-slate-400 font-sans mt-0.5 ${subTextClasses[size]}`}>
            Entrepreneuriat • Création • Croissance
          </span>
        )}
      </div>
    </div>
  );
};
