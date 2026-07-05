import { useEffect, useRef, useState } from 'react';
import { Heart, Phone } from 'lucide-react';
import { motion } from 'framer-motion';
import { GetStartedButton } from './ui/get-started-button';

const TOTAL_FRAMES = 300;
const FRAME_PATH = '/frames/ezgif-frame-';
const BG_COLOR = '#0EA5E9'; 

function getFrameSrc(i: number): string {
  return `${FRAME_PATH}${String(Math.min(Math.max(i, 1), TOTAL_FRAMES)).padStart(3, '0')}.png`;
}

export default function ScrollFrameHero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const rafRef = useRef(0);
  const lastDrawnIdx = useRef(-1);

  const [loadProgress, setLoadProgress] = useState(0);
  const [allLoaded, setAllLoaded] = useState(false);
  const [textOpacity, setTextOpacity] = useState(1);
  const [fixedY, setFixedY] = useState(0);

  // ── Preload ──
  useEffect(() => {
    let loaded = 0;
    const imgs: HTMLImageElement[] = new Array(TOTAL_FRAMES);
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = getFrameSrc(i + 1);
      img.onload = () => {
        loaded++;
        setLoadProgress(Math.round((loaded / TOTAL_FRAMES) * 100));
        if (loaded === TOTAL_FRAMES) {
          imagesRef.current = imgs;
          setAllLoaded(true);
        }
      };
      img.onerror = () => { loaded++; setLoadProgress(Math.round((loaded / TOTAL_FRAMES) * 100)); };
      imgs[i] = img;
    }
  }, []);

  // ── Draw frame — cover fit, perfectly centered ──
  const drawFrame = (idx: number, force = false) => {
    if (!force && idx === lastDrawnIdx.current) return;
    lastDrawnIdx.current = idx;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const img = imagesRef.current[idx];
    if (!img || !img.complete) return;

    const cw = canvas.width, ch = canvas.height;
    const iw = img.naturalWidth, ih = img.naturalHeight;

    ctx.fillStyle = BG_COLOR;
    ctx.fillRect(0, 0, cw, ch);

    let scale, xOffset, yOffset;

    if (cw < 768) {
      // Mobile: scale to 55% of screen height to show more width without heavy cropping
      scale = Math.max((ch * 0.55) / ih, cw / iw);
      xOffset = (cw - (iw * scale)) / 2;
      yOffset = (ch - (ih * scale)) / 4; // Shift towards the top
    } else if (cw < 1024) {
      // Tablet: scale to 70% of screen height
      scale = Math.max((ch * 0.7) / ih, cw / iw);
      xOffset = (cw - (iw * scale)) / 2;
      yOffset = (ch - (ih * scale)) / 3;
    } else {
      // Desktop: cover the entire screen
      scale = Math.max(cw / iw, ch / ih);
      xOffset = (cw - (iw * scale)) / 2;
      yOffset = (ch - (ih * scale)) / 2;
    }

    const sw = iw * scale, sh = ih * scale;
    
    // Disabled high quality smoothing for performance
    ctx.imageSmoothingEnabled = true;
    
    ctx.drawImage(img, xOffset, yOffset, sw, sh);
  };

  // ── Resize canvas ──
  useEffect(() => {
    const resize = () => {
      const c = canvasRef.current;
      if (!c) return;
      const dpr = window.devicePixelRatio || 1;
      c.width = window.innerWidth * dpr;
      c.height = window.innerHeight * dpr;
      if (allLoaded) drawFrame(lastDrawnIdx.current >= 0 ? lastDrawnIdx.current : 0, true);
    };
    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, [allLoaded]);

  // ── Scroll handler ──
  useEffect(() => {
    if (!allLoaded) return;
    drawFrame(0);

    const onScroll = () => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const section = sectionRef.current;
        if (!section) return;

        const rect = section.getBoundingClientRect();
        const scrolled = -rect.top;
        const sH = section.offsetHeight;
        const wH = window.innerHeight;

        const totalScrollable = sH - wH;
        if (totalScrollable <= 0) return;

        let p = 0;
        if (scrolled > 0 && scrolled < totalScrollable) {
          p = scrolled / totalScrollable;
        } else if (scrolled >= totalScrollable) {
          p = 1;
        }

        const idx = Math.min(
          TOTAL_FRAMES - 1,
          Math.max(0, Math.floor(p * (TOTAL_FRAMES - 1)))
        );
        drawFrame(idx);

        setFixedY(Math.max(0, Math.min(scrolled, totalScrollable)));

        const fadeOutProgress = 0.3;
        if (p < fadeOutProgress) {
          setTextOpacity(1 - (p / fadeOutProgress));
        } else {
          setTextOpacity(0);
        }
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(rafRef.current); };
  }, [allLoaded]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full"
      style={{ height: '500vh', backgroundColor: BG_COLOR }}
    >
      {/* ═══ SCROLL HINT ═══ */}
      <div className="absolute top-0 left-0 w-full h-screen z-[30] pointer-events-none flex flex-col justify-end pb-8 items-center h-screen-safe">
        <div className="flex flex-col items-center gap-2 pointer-events-auto">
          <span className="text-white/80 text-[9px] font-mono font-bold tracking-[0.3em] uppercase">Scroll to Explore</span>
          <div className="w-[22px] h-[36px] rounded-full border-[1.5px] border-white/40 flex items-start justify-center pt-1.5">
            <div className="w-[3px] h-[7px] rounded-full bg-white/80 animate-bounce" />
          </div>
        </div>
      </div>

      {/* ═══ PERFECTLY FIXED CANVAS ═══ */}
      <div 
        className="absolute top-0 left-0 w-full overflow-hidden z-[1] will-change-transform"
        style={{ height: '100dvh', transform: `translate3d(0, ${fixedY}px, 0)` }}
      >
        {/* Preloader */}
        {!allLoaded && (
          <div className="absolute inset-0 z-50 flex items-center justify-center" style={{ backgroundColor: BG_COLOR }}>
            <div className="flex flex-col items-center gap-6">
              <div className="relative w-16 h-16">
                <div className="absolute inset-0 rounded-full border-[3px] border-white/20" />
                <div className="absolute inset-0 rounded-full border-[3px] border-t-white animate-spin" />
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-48 h-[3px] bg-white/20 rounded-full overflow-hidden">
                  <div className="h-full bg-white rounded-full transition-all duration-300 ease-out" style={{ width: `${loadProgress}%` }} />
                </div>
                <span className="text-white/80 text-[10px] font-mono tracking-[0.25em] uppercase">
                  Loading Animation · {loadProgress}%
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Canvas */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" style={{ maxWidth: 'none', height: '100%' }} />
      </div>

      {/* ═══ HERO TEXT OVERLAY — Matching the reference image exactly ═══ */}
      <div 
        className="absolute top-0 left-0 w-full z-[20] overflow-hidden pointer-events-none flex flex-col justify-center will-change-transform"
        style={{ height: '100dvh', opacity: textOpacity, transform: `translate3d(0, ${fixedY}px, 0)` }}
      >
        <div className="w-full flex items-center px-5 sm:px-6 md:px-16 pointer-events-auto">
          <div className="max-w-7xl mx-auto w-full">
            <div className="max-w-2xl">

              {/* ── New Hero Text from 3D Interactive Navbar Demo ── */}
              <motion.h1 
                className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-light tracking-tight leading-[1.1] sm:leading-[0.9] text-white mb-4 sm:mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                Navbar
                <br />
                With Interactive
                <br />
                3D Element
              </motion.h1>
              
              <motion.p 
                className="text-base sm:text-lg md:text-xl font-medium text-white/90 mb-6 sm:mb-8 max-w-[95%] sm:max-w-none"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              >
                 A sophisticated, interactive navbar with 3D effects powered by Three.js and React Three Fiber. Features smooth animations, hover effects, and responsive design. Includes custom card components with reflective materials and dynamic lighting.
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                className="flex flex-wrap items-center gap-3 sm:gap-4 mt-2 sm:mt-4"
              >
                <a 
                  href="/contact"
                  className="inline-flex items-center justify-center bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#0EA5E9] font-bold text-sm sm:text-base py-3 px-6 sm:py-3.5 sm:px-8 rounded-full transition-all duration-300 shadow-xl h-12 sm:h-14"
                >
                  Contact Us
                </a>
                <GetStartedButton text="Book Appointment" className="text-sm sm:text-base py-3 px-6 sm:py-6 sm:px-8 shadow-xl h-12 sm:h-14" />
              </motion.div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
