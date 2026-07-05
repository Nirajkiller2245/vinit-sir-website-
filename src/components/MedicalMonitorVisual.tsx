import React from 'react';

export default function MedicalMonitorVisual() {
  return (
    <svg 
      id="medical-monitor-svg"
      viewBox="0 0 400 480" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full max-h-[380px] object-contain drop-shadow-2xl animate-fade-in"
    >
      {/* Background shadow glow */}
      <circle cx="200" cy="240" r="150" fill="#1f2a1d" fillOpacity="0.04" filter="blur(20px)" />

      {/* Modern Metal Bracket/Stand of the machine */}
      <rect x="185" y="180" width="30" height="240" rx="4" fill="#a1b5a5" />
      <rect x="192" y="180" width="16" height="240" fill="#cbd9ce" />
      <path d="M140 420 L260 420 L250 435 L150 435 Z" fill="#cbd9ce" />
      
      {/* Dynamic Base Wheels */}
      <circle cx="150" cy="445" r="12" fill="#1f2a1d" />
      <circle cx="150" cy="445" r="6" fill="#788b7d" />
      <circle cx="250" cy="445" r="12" fill="#1f2a1d" />
      <circle cx="250" cy="445" r="6" fill="#788b7d" />
      <rect x="130" y="410" width="140" height="10" rx="3" fill="#1f2a1d" />

      {/* Main Dial & Controller Plate under screen */}
      <rect x="150" y="220" width="100" height="40" rx="8" fill="#ecf1ee" stroke="#cbd9ce" strokeWidth="2" />
      {/* Knobs */}
      <circle cx="175" cy="240" r="10" fill="#cbd9ce" />
      <circle cx="175" cy="240" r="6" fill="#1f2a1d" />
      <circle cx="205" cy="240" r="8" fill="#1f2a1d" />
      <circle cx="228" cy="240" r="5" fill="#336443" />

      {/* Wire bundles / Tubing coming off the lower system */}
      <path d="M150 250 C 130 280, 120 330, 200 370" stroke="#788b7d" strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M155 252 C 140 290, 130 350, 180 390" stroke="#1f2a1d" strokeWidth="4" strokeLinecap="round" fill="none" />
      <path d="M245 250 C 265 290, 280 340, 210 395" stroke="#cbd9ce" strokeWidth="5" strokeLinecap="round" fill="none" />

      {/* Main Electronic Screen Housing */}
      <rect x="120" y="100" width="160" height="120" rx="16" fill="#ffffff" stroke="#cbd9ce" strokeWidth="4" />
      <rect x="128" y="108" width="144" height="104" rx="10" fill="#151e16" />

      {/* Simulated digital grid inside screen */}
      <pattern id="monitor-grid" width="10" height="10" patternUnits="userSpaceOnUse">
        <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#253527" strokeWidth="0.5" />
      </pattern>
      <rect x="128" y="108" width="144" height="104" rx="10" fill="url(#monitor-grid)" />

      {/* Clinical waveforms */}
      {/* Pulse Line - blue/cyan pulse line */}
      <path 
        d="M 134 160 L 150 160 L 155 140 L 160 185 L 165 155 L 175 160 L 195 160 L 200 130 L 205 190 L 210 150 L 216 160 L 266 160" 
        stroke="#38bdf8" 
        strokeWidth="2.5" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        fill="none" 
        className="animate-pulse"
      />
      <circle cx="210" cy="150" r="3" fill="#38bdf8" />
 
      {/* Oxygen / Secondary Line - blue wave */}
      <path 
        d="M 134 190 C 145 180, 155 200, 170 190 C 185 180, 195 200, 210 190 C 225 180, 235 200, 250 190 C 260 185, 265 190, 266 190" 
        stroke="#80c6ff" 
        strokeWidth="1.5" 
        strokeLinecap="round" 
        fill="none" 
      />
 
      {/* Monitor readouts */}
      <text x="138" y="128" fill="#38bdf8" fontSize="11" fontWeight="bold" fontFamily="monospace">98 bpm</text>
      <text x="215" y="128" fill="#80c6ff" fontSize="10" fontWeight="bold" fontFamily="monospace">O2 99%</text>
      <text x="138" y="202" fill="#cbd9ce" fontSize="8" fontWeight="medium" fontFamily="sans-serif">SYS: 120/80</text>
 
      {/* Blinking alarm indicators on top of the screen */}
      <circle cx="150" cy="90" r="5" fill="#38bdf8" />
      <circle cx="250" cy="90" r="5" fill="#f87171" className="animate-ping" style={{ animationDuration: '2s' }} />
      <circle cx="250" cy="90" r="4" fill="#ef4444" />
      
      {/* Branding Plate on Machine */}
      <rect x="160" y="280" width="80" height="30" rx="4" fill="#ffffff" stroke="#cbd9ce" strokeWidth="1" />
      <text x="200" y="299" fill="#1f2a1d" fontSize="9" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">Kyealta Systems</text>
    </svg>
  );
}
