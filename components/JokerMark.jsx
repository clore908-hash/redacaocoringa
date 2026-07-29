"use client";

const JokerMark = ({ className = "w-7 h-7", stroke = 1.6, style }) => (
  <svg viewBox="0 0 32 36" className={className} style={style} fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2.5" y="1.5" width="27" height="33" rx="4.5" stroke="currentColor" strokeWidth={stroke} />
    <path d="M16 11.5 L18.1 16.9 L23.5 19 L18.1 21.1 L16 26.5 L13.9 21.1 L8.5 19 L13.9 16.9 Z" fill="currentColor" />
    <circle cx="8" cy="7.2" r="1.15" fill="currentColor" />
    <circle cx="24" cy="30.8" r="1.15" fill="currentColor" />
  </svg>
);

export default JokerMark;
