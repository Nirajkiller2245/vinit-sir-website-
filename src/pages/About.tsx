import React from 'react';
import { Link } from 'react-router-dom';
import AboutUsSection from '../components/ui/about-us-section';

export default function About() {
  return (
    <main className="relative w-full min-h-screen bg-[#FAF9F6] text-[#1a2219] overflow-x-hidden antialiased">
      {/* Simple dark header for sub-pages */}
      <nav className="relative top-0 left-0 right-0 w-full z-50 px-4 sm:px-6 md:px-16 py-5 sm:py-8 bg-[#111611]">
        <div className="mx-auto max-w-7xl flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 cursor-pointer transition-transform duration-200 hover:scale-105">
            <div className="flex items-center justify-center w-8 h-8 rounded-full shadow-md bg-white">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-[#0082E6]">
                <circle cx="12" cy="12" r="7.5" stroke="currentColor" strokeWidth="2" />
                <path d="M12 7.5 V16.5 M7.5 12 H16.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <span className="text-[20px] font-bold tracking-tight font-sans text-white" style={{ letterSpacing: '-0.04em' }}>
              Kyealta
            </span>
          </Link>
          <div className="flex items-center">
             <Link to="/" className="bg-white/10 hover:bg-white/20 text-white px-5 py-2 rounded-full transition-colors text-[11px] font-bold tracking-widest uppercase font-mono">
               ← Back to Home
             </Link>
          </div>
        </div>
      </nav>

      <AboutUsSection />
      
    </main>
  );
}
