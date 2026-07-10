import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Menu, 
  X, 
  ChevronDown, 
  TrendingUp, 
  ShieldCheck, 
  Cpu, 
  Heart,
  Plus,
  Minus,
  Star,
  CheckCircle2
} from 'lucide-react';
import Lenis from 'lenis';
import MedicalMonitorVisual from '../components/MedicalMonitorVisual';
import ScrollFrameHero from '../components/ScrollFrameHero';
import NavigationMenuDemo from '../components/NavigationMenuDemo';
import FluidMenuDemo from '../components/FluidMenuDemo';
import ExpandingCardsDemo from '../components/ExpandingCardsDemo';
import ProjectCardDemo from '../components/ProjectCardDemo';
import GlobalPresenceMap from '../components/GlobalPresenceMap';
import CtaCardDemo from '../components/CtaCardDemo';
import FAQs from '../components/ui/text-reveal-faqs';
import RuixenFeatureDemo from '../components/RuixenFeatureDemo';
import StackingCardDemo from '../components/StackingCardDemo';
import { Header } from '../components/ui/header-3';
import { Footer } from '../components/FooterDemo';
import { Feature as WhyChooseUs } from '../components/ui/feature-with-advantages';
import AboutSection from '../components/AboutSection';

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [emailInput, setEmailInput] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [showFluidMenu, setShowFluidMenu] = useState(false);

  // Simple state for sliders / interactive elements
  const [activeExpertPage, setActiveExpertPage] = useState(0);
  const [activeTestimonialPage, setActiveTestimonialPage] = useState(0);

  // Interactive 3D tilt states for parent frame of doctor
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: -3, scale: 1 });
  const [scrollRotation, setScrollRotation] = useState(0);

  // Gentle scroll listener to scale/rotate frame dynamically
  useEffect(() => {
    // Initialize Lenis for buttery smooth global scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    const handleScroll = () => {
      const scrolledY = window.scrollY;
      // Gentle oscillation responsive to scroll position
      const wave = Math.sin(scrolledY * 0.005) * 4;
      setScrollRotation(wave);
      setScrolled(scrolledY > 50);
      setShowFluidMenu(scrolledY > window.innerHeight * 5);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      lenis.destroy();
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left; // x inside element
    const y = e.clientY - rect.top;  // y inside element
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Smooth responsive tilt multiplier
    const rotateY = 8 * ((x - centerX) / centerX);
    const rotateX = -8 * ((y - centerY) / centerY);
    
    setTilt({
      rotateX,
      rotateY,
      scale: 1.02
    });
  };

  const handleMouseLeave = () => {
    // Returns to a resting tilted left side with very small motion
    setTilt({
      rotateX: 0,
      rotateY: -3,
      scale: 1
    });
  };

  // Simulated slider cards for "Meet the minds behind your claim"
  const mindsCards = [
    {
      title: "Easy to create your website",
      pills: ["Business", "Clinical"],
      bg: "bg-[#E9FAF1]",
      border: "border-[#bcebd3]/40",
      hasWave: true
    },
    {
      title: "Optimized Legal Pipelines",
      pills: ["Corporate", "Verified"],
      bg: "bg-[#EDF2FA]",
      border: "border-[#ccdcf2]/40",
      hasWave: false,
      badge: "USA",
      trend: "+50.7%"
    },
    {
      title: "See All",
      subtitle: "Meet our specialists",
      bg: "bg-[#F2F2F2]",
      isLink: true
    }
  ];

  return (
    <main id="main-content" className="relative w-full min-h-screen bg-[#FAF9F6] text-[#1a2219] overflow-x-hidden antialiased selection:bg-[#93c5fd] selection:text-[#111611]">
      
      {/* NEW HEADER 3 */}
      <Header />

      {/* 0. FLUID MENU (Fixed top-left, visible after hero section) */}
      <div 
        className={`fixed top-8 left-6 md:left-12 z-[100] transition-all duration-500 ${showFluidMenu ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-4 pointer-events-none"}`}
      >
        <FluidMenuDemo />
      </div>

      {/* 0. THE SCROLL ANIMATION (Also contains Hero 1) */}
      <ScrollFrameHero />

      {/* Next section wrapper — no overlap! Appears only AFTER animation completes */}
      <div className="relative z-10 w-full bg-[#FAF9F6]">
        {/* 2. HERO SECTION 2 (Defending your future) */}
        <section id="hero" className="relative w-full pt-16 md:pt-24 pb-16 md:pb-24 px-4 sm:px-6 md:px-16 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center bg-[#FAF9F6]">
        
        {/* Left column */}
        <div className="lg:col-span-6 flex flex-col items-start text-left">
          
          {/* Avatar stack + badge */}
          <div className="flex items-center gap-2.5 bg-white px-3.5 py-1.5 rounded-full border border-neutral-200/80 shadow-2xs mb-6 hover:scale-[1.01] transition-transform">
            <div className="flex -space-x-2">
              <img className="w-6.5 h-6.5 rounded-full border border-white object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=60&fit=crop&q=80" alt="C1" />
              <img className="w-6.5 h-6.5 rounded-full border border-white object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&fit=crop&q=80" alt="C2" />
              <img className="w-6.5 h-6.5 rounded-full border border-white object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&fit=crop&q=80" alt="C3" />
            </div>
            <span className="text-[11px] font-bold text-[#111611]">
              +20K <span className="font-semibold text-neutral-450 tracking-tight ml-0.5">Happy client</span>
            </span>
          </div>

          {/* Headline - Exact styling, line breaks, and oval inline serif italics Proven badge */}
          <h1
            className="text-[2.25rem] sm:text-[3rem] md:text-[3.8rem] font-bold text-[#111611] leading-[1.08] tracking-tight mb-6 font-sans"
            style={{ letterSpacing: '-0.025em' }}
          >
            Defending Your Future <br />
            with <span className="inline-flex items-center justify-center border border-[#111611]/80 rounded-full px-5 py-0.5 text-[1.4rem] sm:text-[1.8rem] md:text-[2.2rem] font-serif italic font-normal bg-white shadow-2xs -translate-y-1.5 mx-1">Proven</span> Legal <br />
            Powerhealth
          </h1>

          {/* Subtext */}
          <p className="text-[13px] md:text-[14px] text-neutral-500 leading-relaxed max-w-lg mb-8 font-normal">
            Whether you're facing a complex legal battle or planning your next business move, our attorneys ready to deliver.
          </p>

          {/* Action buttons matching the image exactly */}
          <div className="flex flex-wrap items-center gap-3.5 mb-14">
            <a href="#about" className="bg-[#111611] hover:bg-neutral-800 text-white text-[11px] font-bold tracking-widest uppercase px-8 py-4.5 rounded-full transition-all duration-200 flex items-center gap-2 group shadow-sm z-10">
              <span>Get Started</span>
              <span className="font-mono text-xs">➔</span>
            </a>
            <a href="#about" className="bg-[#EBF2FC] hover:bg-[#deebfc] text-[#111611] text-[11px] font-bold tracking-widest uppercase px-8 py-4.5 rounded-full transition-all shadow-3xs z-10">
              Book Discovery Call
            </a>
          </div>

          {/* Slider title / triggers */}
          <div className="w-full flex flex-col items-start gap-4 border-t border-neutral-200/60 pt-6">
            <div className="flex items-center justify-between w-full">
              <span className="text-[10px] font-black uppercase tracking-wider text-neutral-400 font-mono">
                Meet the minds behind your claim
              </span>
              <div className="flex items-center gap-1.5">
                <button className="w-8 h-8 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-600 hover:bg-white hover:text-[#111611] transition-all bg-neutral-100/50">
                  <span className="font-mono text-xs">←</span>
                </button>
                <button className="w-8 h-8 rounded-full border border-neutral-200 flex items-center justify-center text-[#38bdf8] transition-all bg-[#0082e6] hover:bg-neutral-800">
                  <span className="font-mono text-[11px]">➔</span>
                </button>
              </div>
            </div>

            {/* Micro Slider cards - 3 columns aligned beautifully */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
              
              {/* Slider Card 1: Blue wavy card */}
              <div className="bg-[#E0F2FE] p-5 rounded-2.5xl relative overflow-hidden group hover:scale-[1.01] transition-transform duration-300 border border-[#bae6fd]/30 text-left">
                <p className="text-[11.5px] font-black text-[#111611] mb-4.5 max-w-[85%] leading-snug">Easy to create your website</p>
                <div className="flex gap-1 mt-2.5">
                  <span className="bg-[#bae6fd]/50 text-[#004b87] text-[8.5px] font-black px-2.2 py-0.5 rounded-full uppercase">Business</span>
                  <span className="bg-[#bae6fd]/50 text-[#004b87] text-[8.5px] font-black px-2.2 py-0.5 rounded-full uppercase">Clinical</span>
                </div>
                {/* Vector waves */}
                <div className="absolute right-0 bottom-0 w-16 h-12 opacity-30">
                  <svg viewBox="0 0 100 100" fill="none" className="w-full h-full text-[#0082e6]">
                    <path d="M0 80 Q 40 100 60 50 T 100 30" stroke="currentColor" strokeWidth="8" fill="none" />
                  </svg>
                </div>
              </div>

              {/* Slider Card 2: Light blue metrics card */}
              <div className="bg-[#EDF2FA] p-5 rounded-2.5xl relative overflow-hidden group hover:scale-[1.01] transition-transform duration-300 border border-[#ccdcf2]/30 text-left">
                <div className="absolute top-4 right-4 bg-white text-[#111611] text-[8px] font-black px-1.5 py-0.5 rounded border border-neutral-100">
                  USA
                </div>
                <p className="text-[11.5px] font-black text-[#111611] mb-4.5 max-w-[80%] leading-snug">Easy to create your website</p>
                <div className="flex items-center gap-1 mt-2.5">
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-[12px] font-bold text-[#111611] font-mono">+50.7%</span>
                </div>
              </div>

              {/* Slider Card 3: See All dark pill action */}
              <a href="#about" className="bg-[#F2F2F2] hover:bg-neutral-200 p-5 rounded-2.5xl flex items-center justify-between transition-colors group text-left">
                <div>
                  <p className="text-[11.5px] font-black text-[#111611]">See All</p>
                  <p className="text-[9px] text-[#556953] font-bold mt-1">Meet our specialists</p>
                </div>
                <div className="w-8.5 h-8.5 bg-[#111611] rounded-full flex items-center justify-center text-white transition-all group-hover:scale-105 shadow-xs">
                  <span className="font-mono text-xs">➔</span>
                </div>
              </a>

            </div>
          </div>
        </div>

        {/* Right column: High-fidelity portrait doctor block with complex micro-badges & dynamic tilts */}
        <div className="lg:col-span-6 relative flex items-start lg:-mt-12 justify-center w-full mt-10 px-2 sm:px-4 overflow-hidden lg:overflow-visible">
          
          {/* Main Rounded Stage Card with mouse tilt and scroll tilt */}
          <div 
            id="doctor-banner-card"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY + scrollRotation}deg) scale(${tilt.scale})`,
              transition: 'transform 0.15s ease-out',
              transformStyle: 'preserve-3d'
            }}
            className="relative w-full h-[400px] sm:h-[540px] rounded-[2rem] sm:rounded-[3rem] bg-[#0082e6] p-4 sm:p-6 overflow-hidden sm:overflow-visible border border-[#005cb3] shadow-xl flex items-end justify-center cursor-default"
          >
            {/* Ambient white inner border frame just like image */}
            <div className="absolute inset-5 rounded-[2.5rem] border border-white/30 pointer-events-none" />

            {/* Main high fidelity doctor image sitting perfectly on bottom of green container */}
            <img 
              src="/vinit-sir.webp" 
              alt="Dr. Vinit Yadav" 
              className="w-[90%] sm:w-[84%] h-auto max-h-[100%] object-contain object-bottom select-none pointer-events-none sticky bottom-0 z-10"
              onError={(e) => {
                e.currentTarget.src = "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&fit=crop&q=80";
              }}
            />

            {/* HIGH-FIDELITY FLOATING INTUITIVE HUD OVERLAY ACCENTS */}
            
            {/* 1. "+15 Years Expert" with indicator pointer (Top-Left) */}
            <div 
              style={{ transform: 'translateZ(40px)' }}
              className="absolute top-16 left-2 sm:-left-8 scale-75 sm:scale-100 origin-left bg-white py-2 px-4.5 rounded-full shadow-lg border border-neutral-100 flex items-center gap-2 z-20 hover:scale-[1.02] transition-transform"
            >
              <span className="text-[9.5px] font-black tracking-wider text-[#111611] uppercase font-mono">+15 Years Expert</span>
              <span className="w-2 h-2 rounded-full bg-[#0082e6]" />
            </div>

            {/* 2. "1# Graduate Harvard" with pointer line (Upper-Right) */}
            <div 
              style={{ transform: 'translateZ(40px)' }}
              className="absolute top-26 right-2 sm:-right-8 scale-75 sm:scale-100 origin-right bg-white py-2 px-4.5 rounded-full shadow-lg border border-neutral-100 flex items-center gap-2 z-20 hover:scale-[1.02] transition-transform"
            >
              <span className="w-2 h-2 rounded-full bg-[#0082e6] animate-pulse" />
              <span className="text-[9.5px] font-bold text-[#111611] uppercase tracking-wider font-mono">1# Gold Medalist BHU</span>
            </div>

            {/* 3. Bottom left: "IssueFound" doctor ID tag - Clean Glassmorphic block */}
            <div 
              style={{ transform: 'translateZ(50px)' }}
              className="absolute bottom-14 left-2 sm:-left-12 scale-75 sm:scale-100 origin-bottom-left bg-white/95 backdrop-blur-md p-3.5 rounded-2.5xl shadow-xl border border-white/40 w-52 flex flex-col gap-2 z-20 text-left"
            >
              <div className="flex items-center gap-1.5 text-blue-600 font-bold text-[9.5px] uppercase tracking-wider">
                <span className="inline-block w-2 h-2 rounded-full bg-[#0082e6] animate-ping" />
                <span className="font-bold text-[#0082e6]">Active Specialist</span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-8.5 h-8.5 rounded-full overflow-hidden border border-neutral-200 shrink-0">
                  <img className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=100&fit=crop&q=80" alt="Dr. Vinit Yadav" />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-[#111611] leading-tight">Dr. Vinit Yadav</p>
                  <p className="text-[8.5px] text-neutral-400 font-bold uppercase tracking-wider leading-tight mt-0.5">Joint Replacement Surgeon</p>
                </div>
              </div>
            </div>

            {/* 4. Bottom right: "Blood Pressure" responsive widget */}
            <div 
              style={{ transform: 'translateZ(50px)' }}
              className="absolute bottom-11 right-2 sm:-right-10 scale-75 sm:scale-100 origin-bottom-right bg-white/95 backdrop-blur-md p-4 rounded-2.5xl shadow-xl border border-white/40 w-44 flex flex-col gap-1.5 z-20 text-left"
            >
              <div className="flex items-center justify-between">
                <span className="text-[9px] text-neutral-400 font-black uppercase tracking-wider">Blood Pressure</span>
                <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 animate-pulse" />
              </div>
              <div className="flex items-baseline gap-1 mt-0.5 justify-start">
                <span className="text-xl font-black text-[#111611] tracking-tight">120/80</span>
                <span className="text-[9.5px] font-bold text-neutral-400 font-mono">Bpm</span>
              </div>
            </div>

            {/* 5. Overlapping Left Edge: Vertical Zoom Control Slider block exactly as shown in mockup */}
            <div 
              style={{ transform: 'translateZ(30px)' }}
              className="absolute left-1 sm:-left-3.5 top-1/2 -translate-y-1/2 scale-75 sm:scale-100 w-7 py-5 rounded-full bg-white shadow-xl border border-neutral-200/55 flex flex-col gap-4.5 items-center justify-center z-20"
            >
              <span className="text-neutral-405 hover:text-[#111611] cursor-pointer hover:scale-110 transition-transform">
                <Plus className="w-3.5 h-3.5" />
              </span>
              <div className="w-3 h-3 rounded-full bg-[#0082e6] border border-[#005cb3] cursor-pointer animate-pulse" />
              <span className="text-neutral-405 hover:text-[#111611] cursor-pointer hover:scale-110 transition-transform">
                <Minus className="w-3.5 h-3.5" />
              </span>
            </div>

          </div>

        </div>
      </section>

      {/* 3. TRUSTED & PROVEN STATS - Pixel-perfect layout matching Image 1 exactly */}
      <section id="stats" className="w-full bg-[#FAF9F6] text-[#1a2219] border-t border-neutral-200/40 py-18 px-4 sm:px-6 md:px-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Title descriptor */}
          <div className="lg:col-span-5 text-left">
            <h2 className="text-3xl md:text-[2.5rem] font-bold text-[#111611] tracking-tight mb-4" style={{ letterSpacing: '-0.02em' }}>
              Trusted & Proven
            </h2>
            <p className="text-sm text-neutral-500 leading-relaxed max-w-sm font-normal">
              Whether you're facing a complex legal battle or planning your next business move, our attorneys.
            </p>
          </div>

          {/* Right Stats - 3 clean side-by-side columns */}
          <div className="lg:col-span-7 grid grid-cols-3 gap-4 sm:gap-6 pt-2">
            
            <div className="flex flex-col text-left">
              <p className="text-3xl sm:text-5xl md:text-[3.6rem] font-black text-[#111611] tracking-tight mb-1" style={{ letterSpacing: '-0.03em' }}>+5K</p>
              <div className="text-[10px] sm:text-[11px] font-black text-neutral-400 uppercase tracking-widest leading-tight font-mono">
                Clients <br /> Represented
              </div>
            </div>

            <div className="flex flex-col text-left">
              <p className="text-3xl sm:text-5xl md:text-[3.6rem] font-black text-[#111611] tracking-tight mb-1" style={{ letterSpacing: '-0.03em' }}>10+</p>
              <div className="text-[10px] sm:text-[11px] font-black text-neutral-400 uppercase tracking-widest leading-tight font-mono">
                Our Years of <br /> Experience
              </div>
            </div>

            <div className="flex flex-col text-left">
              <p className="text-3xl sm:text-5xl md:text-[3.6rem] font-black text-[#111611] tracking-tight mb-1" style={{ letterSpacing: '-0.03em' }}>96%</p>
              <div className="text-[10px] sm:text-[11px] font-black text-neutral-400 uppercase tracking-widest leading-tight font-mono">
                Learn Case <br /> Success
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 4. ABOUT US (Removed from Home Page) */}
      
      {/* WHY CHOOSE US SECTION */}
      <WhyChooseUs />

      {/* 4.5 OUR CAPABILITIES / EXPANDING CARDS */}
      <section className="w-full bg-[#FAF9F6] text-[#1a2219] py-16 px-6 md:px-16 border-t border-neutral-200/40">
        <ExpandingCardsDemo />
      </section>

      {/* 5. CONNECT AND SHARE WITH A SUPPORTIVE COMMUNITY - Bento & List view */}
      <section id="services" className="w-full bg-[#FAF9F6] text-[#1a2219] py-18 px-6 md:px-16 border-t border-neutral-200/40">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left panel: Anesthesia Medical Monitor Frame + Adjacent bento blocks */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            
            {/* Blue Machine Frame containing the custom high fidelity SVG monitor machine */}
            <div className="bg-[#E0F2FE] rounded-[2.5rem] p-7 flex flex-col items-center justify-center relative shadow-3xs border border-[#bae6fd]/50 min-h-[385px] hover:shadow-xs transition-shadow">
              <MedicalMonitorVisual />
            </div>

            {/* Adjacent short stat cards - white & black side-by-side matches picture exactly */}
            <div className="grid grid-cols-2 gap-5">
              
              {/* Stats card left - white */}
              <div className="bg-white p-5.5 rounded-2.5xl border border-neutral-200/40 flex flex-col justify-between shadow-2xs text-left min-h-[115px] hover:-translate-y-0.5 transition-transform">
                <div className="flex items-center justify-between">
                  <span className="text-xl font-black tracking-tight text-[#111611]">5 Years</span>
                  <div className="w-6 h-6 rounded-full bg-neutral-100 flex items-center justify-center text-[#0082e6] border border-neutral-150">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                </div>
                <p className="text-[11px] text-neutral-450 leading-tight font-bold">Our team features an automation</p>
              </div>

              {/* Stats card right - dark */}
              <div className="bg-[#111611] p-5.5 rounded-2.5xl flex flex-col justify-between text-white text-left min-h-[115px] hover:-translate-y-0.5 transition-transform">
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold tracking-tight text-white">Top 2#</span>
                  <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-[#38bdf8]">
                    <span className="font-mono text-[9px] font-black">★</span>
                  </div>
                </div>
                <p className="text-[11px] text-white/75 leading-tight font-bold">Global rating on our system</p>
              </div>

            </div>

          </div>

          {/* Right panel: Community details and feature lists rows */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left lg:pl-6">
            <span className="text-[11px] font-black text-neutral-400 tracking-widest mb-2 block uppercase font-mono">
              • Explore Facilitation
            </span>
            <h2 className="text-3xl md:text-[2.6rem] font-bold text-[#111611] tracking-tight mb-5 leading-[1.1]" style={{ letterSpacing: '-0.025em' }}>
              Connect and Share with a Supportive Community.
            </h2>

            <button className="bg-[#111611] hover:bg-neutral-800 text-white text-[11px] font-bold tracking-widest uppercase px-7 py-4.5 rounded-full transition-all self-start flex items-center gap-2 mb-8 shadow-xs">
              <span>Join Community</span>
              <span className="font-mono text-xs">➔</span>
            </button>

            {/* List blocks matching mockup layout exactly */}
            <div className="flex flex-col gap-4.5 w-full">
              
              {/* Row 1 */}
              <div className="bg-white p-5 rounded-[1.5rem] border border-neutral-150 flex flex-col sm:flex-row sm:items-center justify-between gap-4.5 shadow-3xs hover:shadow-2xs transition-all duration-300">
                <div className="flex-1 text-left">
                  <span className="text-[9px] font-black uppercase text-neutral-400 tracking-widest block mb-1 font-mono">TRIGGER - ACTIVE - OUTCOMES</span>
                  <div className="flex items-center gap-2.5 mb-1.5 flex-wrap">
                    <h3 className="text-[16px] font-bold text-[#111611]">Finora Dashboard</h3>
                    <span className="inline-flex items-center gap-1 bg-[#E0F2FE] text-[#004b87] text-[9px] font-black px-2.5 py-0.5 rounded-full uppercase">
                      +75% <span className="font-semibold opacity-80">Monthly active users</span>
                    </span>
                  </div>
                  <p className="text-[12px] text-neutral-500 leading-relaxed max-w-xl">
                    Create/move seamlessly with custom automated connections configuring responsive data pipelines.
                  </p>
                </div>
                <button className="shrink-0 text-[10px] font-black tracking-widest uppercase text-[#111611] border border-neutral-100 hover:bg-[#111611] hover:text-[#0082e6] px-5 py-3 rounded-full transition-all self-start sm:self-center bg-white shadow-3xs">
                  Learn More ➔
                </button>
              </div>

              {/* Row 2 */}
              <div className="bg-white p-5 rounded-[1.5rem] border border-neutral-150 flex flex-col sm:flex-row sm:items-center justify-between gap-4.5 shadow-3xs hover:shadow-2xs transition-all duration-300">
                <div className="flex-1 text-left">
                  <span className="text-[9px] font-black uppercase text-neutral-400 tracking-widest block mb-1 font-mono">TRIGGER - ACTIVE - OUTCOMES</span>
                  <div className="flex items-center gap-2.5 mb-1.5 flex-wrap">
                    <h3 className="text-[16px] font-bold text-[#111611]">Finora Dashboard</h3>
                    <span className="inline-flex items-center gap-1 bg-neutral-100 text-[#111611]/80 text-[9px] font-black px-2.5 py-0.5 rounded-full uppercase">
                      +100% Verified
                    </span>
                  </div>
                  <p className="text-[12px] text-neutral-500 leading-relaxed max-w-xl">
                    Real-time clinical legal files system ensures compliance parameters seamlessly.
                  </p>
                </div>
                <button className="shrink-0 text-[10px] font-black tracking-widest uppercase text-[#111611] border border-neutral-100 hover:bg-[#111611] hover:text-[#0082e6] px-5 py-3 rounded-full transition-all self-start sm:self-center bg-white shadow-3xs">
                  Learn More ➔
                </button>
              </div>

              {/* Row 3 */}
              <div className="bg-white p-5 rounded-[1.5rem] border border-neutral-150 flex flex-col sm:flex-row sm:items-center justify-between gap-4.5 shadow-3xs hover:shadow-2xs transition-all duration-300">
                <div className="flex-1 text-left">
                  <span className="text-[9px] font-black uppercase text-neutral-400 tracking-widest block mb-1 font-mono">TRIGGER - ACTIVE - OUTCOMES</span>
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <h3 className="text-[16px] font-bold text-[#111611]">Finora Dashboard</h3>
                  </div>
                  <p className="text-[12px] text-neutral-500 leading-relaxed max-w-xl">
                    Robust tracking with integrated clinical support databases.
                  </p>
                </div>
                <button className="shrink-0 text-[10px] font-black tracking-widest uppercase text-[#111611] border border-neutral-100 hover:bg-[#111611] hover:text-[#0082e6] px-5 py-3 rounded-full transition-all self-start sm:self-center bg-white shadow-3xs">
                  Learn More ➔
                </button>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 6. WHY CHOOSE US - Ruixen Feature Section */}
      <RuixenFeatureDemo />

      {/* 6.5 STACKING CARDS - Our Impact */}
      <StackingCardDemo />

      {/* 6.75 RECENT SUCCESS STORIES */}
      <section className="w-full bg-white text-[#1a2219] py-18 px-4 sm:px-6 md:px-16 border-t border-neutral-200/40">
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <div className="text-center">
            <span className="text-[11px] font-black text-[#0EA5E9] tracking-widest mb-2 block uppercase font-mono">
              • Patient Transformations
            </span>
            <h2 className="text-3xl md:text-[2.6rem] font-bold text-[#111611] tracking-tight">
              Recent Success Stories
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              "bDgChZ95nio",
              "Y4sB_1uG9FA",
              "KGqZHNXxmgY"
            ].map((id, index) => (
              <div 
                key={id} 
                className="relative w-full flex flex-col rounded-[1.5rem] overflow-hidden shadow-lg border border-neutral-200 transform transition-all duration-500 hover:scale-[1.05] hover:z-10 hover:shadow-2xl bg-white"
              >
                {/* Video Container */}
                <div className="w-full aspect-video relative">
                  <iframe
                    width="100%"
                    height="100%"
                    src={`https://www.youtube.com/embed/${id}?rel=0`}
                    title="Recent Success Story"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="w-full h-full absolute inset-0"
                  ></iframe>
                </div>
                
                {/* Bottom Text Frame */}
                <div className="p-4 sm:p-5 flex items-center justify-between bg-white border-t border-neutral-100">
                  <div>
                    <h3 className="text-[15px] font-bold text-[#111611] leading-tight">Recent Success Story</h3>
                    <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mt-1">Patient Transformation</p>
                  </div>
                  <div className="w-8 h-8 shrink-0 rounded-full bg-[#0082e6]/10 flex items-center justify-center text-[#0082e6]">
                    <span className="font-mono text-xs font-bold">➔</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. WHAT OUR CUSTOMERS SAY & PROFESSIONAL COUNSELS */}
      <section id="news" className="w-full bg-[#FAF9F6] text-[#1a2219] py-18 px-6 md:px-16 border-t border-neutral-200/40">
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between w-full gap-4">
            <div className="text-left">
              <span className="text-[11px] font-black text-neutral-400 tracking-widest mb-2 block uppercase font-mono">
                • Explore Facilitation
              </span>
              <h2 className="text-3xl md:text-[2.6rem] font-bold text-[#111611] tracking-tight" style={{ letterSpacing: '-0.02em' }}>
                What our customers say
              </h2>
            </div>
            
            {/* Custom styled control arrows */}
            <div className="flex gap-2 shrink-0">
              <button 
                onClick={() => setActiveTestimonialPage((prev) => (prev > 0 ? prev - 1 : 1))}
                className="w-9 h-9 rounded-full border border-neutral-300 flex items-center justify-center text-[#111611] hover:bg-neutral-55 transition-colors bg-white shadow-3xs"
              >
                <span className="font-mono text-xs">←</span>
              </button>
              <button 
                onClick={() => setActiveTestimonialPage((prev) => (prev < 1 ? prev + 1 : 0))}
                className="w-9 h-9 rounded-full bg-[#111611] flex items-center justify-center text-white hover:bg-neutral-800 transition-colors shadow-xs"
              >
                <span className="font-mono text-xs">→</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-4">
            
            {/* Left side: Testimonial layout with quote */}
            <div className="lg:col-span-5 text-left flex flex-col items-start pr-6 bg-white/40 p-6 rounded-[2rem] border border-neutral-100">
              <div className="text-[5.5rem] font-serif text-[#0082e6] leading-none h-8 select-none tracking-tighter">“</div>
              
              <p className="text-[15px] sm:text-[16px] text-[#111611] leading-relaxed font-bold mb-6 mt-1">
                {activeTestimonialPage === 0 
                  ? "Working with Clandestine was a pleasure. Their team was professional and our project was on time."
                  : "Exceptional clinical precision with prompt support. Highly recommended for full-pipeline monitoring."}
              </p>
              
              <div className="flex items-center gap-3.5">
                <img 
                  className="w-10 h-10 rounded-full object-cover border border-neutral-200 shadow-3xs" 
                  src={activeTestimonialPage === 0 
                    ? "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&fit=crop&q=80" 
                    : "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&fit=crop&q=80"} 
                  alt="Michael Setiawan Clinical Coordinator" 
                />
                <div>
                  <p className="text-xs font-black text-[#111611]">
                    {activeTestimonialPage === 0 ? "Michael Setiawan" : "Dr. Edwin Harris"}
                  </p>
                  <p className="text-[9.5px] text-neutral-400 font-bold uppercase tracking-widest mt-0.5">
                    {activeTestimonialPage === 0 ? "Clinical Operations Lead" : "Chief of Healthcare Advocacy"}
                  </p>
                </div>
              </div>

              {/* Gold Ratings stars */}
              <div className="flex gap-0.5 mt-4 text-amber-500">
                <Star className="w-3.5 h-3.5 fill-amber-400 stroke-none" />
                <Star className="w-3.5 h-3.5 fill-amber-400 stroke-none" />
                <Star className="w-3.5 h-3.5 fill-amber-400 stroke-none" />
                <Star className="w-3.5 h-3.5 fill-amber-400 stroke-none" />
                <Star className="w-3.5 h-3.5 fill-amber-400 stroke-none" />
              </div>
            </div>

            {/* Right side: Specialist Profile cards with exact overlapping white tags matching mockup */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8 pb-8">
              
              {/* Profile Card 1 */}
              <div className="relative flex flex-col items-center group">
                <div className="w-full h-[280px] sm:h-[335px] bg-[#0082e6]/20 rounded-[2.5rem] overflow-hidden relative border border-[#0082e6]/30 shadow-xs">
                  <img 
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=450&fit=crop&q=80" 
                    alt="Clinical Specialist" 
                    className="w-full h-full object-cover object-center filter group-hover:scale-[1.01] transition-all duration-500" 
                  />
                </div>
                {/* Overlapping white card tag matching mockup layout exactly */}
                <div className="absolute -bottom-6 left-4 right-4 bg-white p-5 rounded-[1.8rem] shadow-lg border border-neutral-200/50 flex flex-col text-left group-hover:-translate-y-1 transition-all duration-300">
                  <p className="text-xs font-black text-[#111611]">Michael Setiawan</p>
                  <p className="text-[10px] text-neutral-450 font-bold tracking-tight mb-3">Director of Clinical Success</p>
                  
                  {/* Subtle divider line matches mock */}
                  <div className="h-[1px] bg-neutral-100 mb-3 w-full" />
                  
                  {/* Connect channels */}
                  <div className="flex items-center justify-between w-full">
                    <span className="text-[8.5px] text-neutral-400 font-bold uppercase tracking-wider">Connect specialist</span>
                    <div className="flex gap-1.5">
                      <span className="w-5 h-5 rounded-full bg-neutral-50 border border-neutral-200 flex items-center justify-center text-[8.5px] font-bold text-neutral-500 cursor-pointer hover:bg-neutral-100 hover:text-[#111611] transition-colors">𝕏</span>
                      <span className="w-5 h-5 rounded-full bg-neutral-50 border border-neutral-200 flex items-center justify-center text-[8.5px] font-bold text-neutral-500 cursor-pointer hover:bg-neutral-100 hover:text-[#111611] transition-colors">in</span>
                      <span className="w-5 h-5 rounded-full bg-neutral-50 border border-neutral-200 flex items-center justify-center text-[8.5px] font-bold text-neutral-500 cursor-pointer hover:bg-neutral-100 hover:text-[#111611] transition-colors">✉</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Profile Card 2 */}
              <div className="relative flex flex-col items-center group">
                <div className="w-full h-[280px] sm:h-[335px] bg-[#0082e6]/20 rounded-[2.5rem] overflow-hidden relative border border-[#0082e6]/30 shadow-xs">
                  <img 
                    src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=450&fit=crop&q=80" 
                    alt="Senior Counsel Specialist" 
                    className="w-full h-full object-cover object-center filter group-hover:scale-[1.01] transition-all duration-500" 
                  />
                </div>
                {/* Overlapping white card tag */}
                <div className="absolute -bottom-6 left-4 right-4 bg-white p-5 rounded-[1.8rem] shadow-lg border border-neutral-200/50 flex flex-col text-left group-hover:-translate-y-1 transition-all duration-300">
                  <p className="text-xs font-black text-[#111611]">Michael Setiawan</p>
                  <p className="text-[10px] text-neutral-450 font-bold tracking-tight mb-3">General Practitioner Counsel</p>
                  
                  {/* Subtle divider line */}
                  <div className="h-[1px] bg-neutral-150 mb-3 w-full" />
                  
                  {/* Connect channels */}
                  <div className="flex items-center justify-between w-full">
                    <span className="text-[8.5px] text-neutral-400 font-bold uppercase tracking-wider font-sans">Connect specialist</span>
                    <div className="flex gap-1.5">
                      <span className="w-5 h-5 rounded-full bg-neutral-50 border border-neutral-200 flex items-center justify-center text-[8.5px] font-bold text-neutral-500 cursor-pointer hover:bg-neutral-100 hover:text-[#111611] transition-colors">𝕏</span>
                      <span className="w-5 h-5 rounded-full bg-neutral-50 border border-neutral-200 flex items-center justify-center text-[8.5px] font-bold text-neutral-500 cursor-pointer hover:bg-neutral-100 hover:text-[#111611] transition-colors">in</span>
                      <span className="w-5 h-5 rounded-full bg-[#111611] border border-neutral-250 flex items-center justify-center text-[8.5px] font-bold text-[#0082e6] cursor-pointer hover:bg-neutral-800 transition-colors">✉</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 7.5 FEATURED WORK (ProjectCards) */}
      <section className="w-full bg-[#FAF9F6] text-[#1a2219] py-18 px-6 md:px-16 border-t border-neutral-200/40">
        <ProjectCardDemo />
      </section>

      {/* 7.6 GLOBAL MAP PRESENCE */}
      <section className="w-full bg-[#FAF9F6] text-[#1a2219] py-18 px-0 border-t border-neutral-200/40">
        <GlobalPresenceMap />
      </section>

      {/* FAQs Section */}
      <section className="w-full bg-[#FAF9F6] text-[#1a2219] pb-18 px-6 md:px-16 border-t border-neutral-200/40">
        <FAQs />
      </section>

      {/* 8. Let's Collaborate CTA SECTOR - COMPLETELY SEPARATED FROM FOOTER */}
      <CtaCardDemo />

      {/* 9. STANDALONE MAIN FOOTER */}
      <footer id="footer" className="w-full bg-[#0E140F] text-white pt-20 pb-12 px-6 md:px-16 relative overflow-hidden border-t border-neutral-900">
        
        {/* Soft background hum */}
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-[#0082e6]/2 blur-[100px] pointer-events-none" />

        {/* New Footerdemo integrated here */}
        <div className="-mx-4 sm:-mx-6 md:-mx-16">
          <Footer />
        </div>

        <div className="max-w-7xl mx-auto flex flex-col gap-4 relative z-10 text-left">
          {/* Absolute bottom: GIGANTIC "Kyealta" outlined watermark text with luxurious layout and fade gradient mask */}
          <div className="w-full text-center select-none pointer-events-none mt-4 overflow-hidden relative">
            <h1 
              className="font-sans font-black uppercase text-transparent tracking-widest leading-none select-none"
              style={{
                fontSize: 'clamp(3.5rem, 16vw, 16rem)',
                letterSpacing: '0.08em',
                WebkitTextStroke: '1.5px rgba(0, 130, 230, 0.04)',
                background: 'linear-gradient(to top, rgba(0, 130, 230, 0.09) 0%, transparent 85%)',
                WebkitBackgroundClip: 'text',
              }}
            >
              Kyealta
            </h1>
          </div>

        </div>
      </footer>
      </div>

    </main>
  );
}
