import React from 'react';

interface IconProps {
  className?: string;
}

export const MapMenuIcon: React.FC<IconProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path
      d="M6 12.5L18 8L30 12.5L42 8V35.5L30 40L18 35.5L6 40V12.5Z"
      fill="#F59E0B"
      stroke="#FFFFFF"
      strokeWidth="3"
      strokeLinejoin="round"
    />
    <path d="M18 8V35.5" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M30 12.5V40" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
    <rect x="21.5" y="16" width="5" height="15" rx="1" fill="#1E1E1E" opacity="0.85" />
  </svg>
);

export const SearchMenuIcon: React.FC<IconProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path
      d="M31.5 28.5L41.5 38.5L37.5 42.5L27.5 32.5"
      fill="#2563EB"
      stroke="#FFFFFF"
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="20.5" cy="20.5" r="12.5" fill="#2563EB" stroke="#FFFFFF" strokeWidth="3" />
    <circle cx="20.5" cy="20.5" r="7.5" fill="#1E1E1E" stroke="#FFFFFF" strokeWidth="2" />
  </svg>
);

export const QuizMenuIcon: React.FC<IconProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path
      d="M7 10H29V25H17L10 31V25H7V10Z"
      fill="#4ADE80"
      stroke="#FFFFFF"
      strokeWidth="2.8"
      strokeLinejoin="round"
    />
    <path
      d="M19 18H41V33H38V39L31 33H19V18Z"
      fill="#22C55E"
      stroke="#FFFFFF"
      strokeWidth="2.8"
      strokeLinejoin="round"
    />
  </svg>
);

export const PreferencesMenuIcon: React.FC<IconProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path
      d="M20.6 7H27.4L28.5 11.4C29.8 11.9 31 12.6 32.1 13.5L36.4 11.9L39.8 17.8L36.3 20.8C36.5 21.8 36.6 22.9 36.6 24C36.6 25.1 36.5 26.2 36.3 27.2L39.8 30.2L36.4 36.1L32.1 34.5C31 35.4 29.8 36.1 28.5 36.6L27.4 41H20.6L19.5 36.6C18.2 36.1 17 35.4 15.9 34.5L11.6 36.1L8.2 30.2L11.7 27.2C11.5 26.2 11.4 25.1 11.4 24C11.4 22.9 11.5 21.8 11.7 20.8L8.2 17.8L11.6 11.9L15.9 13.5C17 12.6 18.2 11.9 19.5 11.4L20.6 7Z"
      fill="#EF4444"
      stroke="#FFFFFF"
      strokeWidth="2.8"
      strokeLinejoin="round"
    />
    <circle cx="24" cy="24" r="5.5" fill="#1E1E1E" stroke="#FFFFFF" strokeWidth="2.5" />
  </svg>
);

export const FeedbackMenuIcon: React.FC<IconProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    {/* Thumbs up (top left) */}
    <path
      d="M9 15H13V24H9V15ZM14 24H22.2C23.1 24 23.8 23.4 24 22.6L25.2 17.2C25.4 16.2 24.6 15.2 23.5 15.2H18.5L19.4 10.6C19.6 9.8 18.9 9 18.1 9H17.4L14 14.2V24Z"
      fill="#9333EA"
      stroke="#FFFFFF"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    {/* Thumbs down (bottom right) */}
    <path
      d="M39 33H35V24H39V33ZM34 24H25.8C24.9 24 24.2 24.6 24 25.4L22.8 30.8C22.6 31.8 23.4 32.8 24.5 32.8H29.5L28.6 37.4C28.4 38.2 29.1 39 29.9 39H30.6L34 33.8V24Z"
      fill="#9333EA"
      stroke="#FFFFFF"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
  </svg>
);

export const FaqMenuIcon: React.FC<IconProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <circle cx="24" cy="24" r="16" fill="#0D9488" stroke="#FFFFFF" strokeWidth="3" />
    <path
      d="M19.5 19C19.5 16.5 21.5 14.8 24 14.8C26.7 14.8 28.5 16.4 28.5 18.8C28.5 20.8 27.3 21.8 25.6 22.8C24.4 23.5 23.8 24.3 23.8 26V27"
      stroke="#FFFFFF"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <circle cx="23.8" cy="32.2" r="1.8" fill="#FFFFFF" />
  </svg>
);

export const QuizFlagIcon: React.FC<IconProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 40V9H38V27H23V24H15V40H12Z"
      fill="#22C55E"
      stroke="#FFFFFF"
      strokeWidth="2.8"
      strokeLinejoin="round"
    />
  </svg>
);

export const QuizCapitalIcon: React.FC<IconProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path
      d="M24 7L28.9 17.5L40.4 19L32 27L34.1 38.4L24 32.9L13.9 38.4L16 27L7.6 19L19.1 17.5L24 7Z"
      fill="#22C55E"
      stroke="#FFFFFF"
      strokeWidth="2.8"
      strokeLinejoin="round"
    />
  </svg>
);

export const QuizAreaIcon: React.FC<IconProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <rect
      x="6"
      y="16"
      width="36"
      height="16"
      rx="3"
      fill="#22C55E"
      stroke="#FFFFFF"
      strokeWidth="2.8"
    />
    <path
      d="M13 16V23M18.5 16V21M24 16V23M29.5 16V21M35 16V23"
      stroke="#FFFFFF"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
  </svg>
);

export const QuizPopulationIcon: React.FC<IconProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <circle cx="19" cy="17" r="6" fill="#22C55E" stroke="#FFFFFF" strokeWidth="2.6" />
    <circle cx="31" cy="19" r="5" fill="#22C55E" stroke="#FFFFFF" strokeWidth="2.6" />
    <path
      d="M7 36C7 30.5 12.2 26.5 19 26.5C25.8 26.5 31 30.5 31 36H7Z"
      fill="#22C55E"
      stroke="#FFFFFF"
      strokeWidth="2.6"
      strokeLinejoin="round"
    />
    <path
      d="M28.5 27.2C34.5 27.6 40 31.1 40 36H31"
      fill="#22C55E"
      stroke="#FFFFFF"
      strokeWidth="2.6"
      strokeLinejoin="round"
    />
  </svg>
);

export const QuizCallingCodeIcon: React.FC<IconProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path
      d="M14.5 9.5C15.5 8.5 17 8.5 18 9.5L22.5 14C23.5 15 23.5 16.5 22.5 17.5L19.8 20.2C21.3 23.2 24.8 26.7 27.8 28.2L30.5 25.5C31.5 24.5 33 24.5 34 25.5L38.5 30C39.5 31 39.5 32.5 38.5 33.5L35.2 36.8C33.1 38.9 29.8 39.4 27 38C18.5 33.8 14.2 29.5 10 21C8.6 18.2 9.1 14.9 11.2 12.8L14.5 9.5Z"
      fill="#22C55E"
      stroke="#FFFFFF"
      strokeWidth="2.8"
      strokeLinejoin="round"
    />
  </svg>
);
