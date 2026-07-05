'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';

// ==========================================
// SCROLLYTELLING CONFIGURATION
// ==========================================
const TOTAL_FRAMES = 30; // Preload and run 30 frames for high performance
const FRAME_PREFIX = 'ezgif-frame-'; // Matches the user's asset naming prefix
const FRAME_EXTENSION = 'png'; // Naming format of the copied assets (can be 'webp')
const ORIGINAL_IMAGE_WIDTH = 1280;
const ORIGINAL_IMAGE_HEIGHT = 720;

// The color of the image background to match the page background perfectly (Seamless Blending)
// Based on analysis, the image background hex is #1fafde (a medical cyan/blue gradient).
// If your images are dark/black mode, change this to '#050505' or '#000000'.
const BACKGROUND_HEX = '#1fadde'; 

function getFrameSrc(index: number): string {
  // Samples every 10th frame from the 300 frames to get exactly 30 images
  const frameNum = Math.floor(index * (300 / TOTAL_FRAMES)) + 1;
  const numStr = String(frameNum).padStart(3, '0');
  return `/frames/${FRAME_PREFIX}${numStr}.${FRAME_EXTENSION}`;
}

export default function ScrollStory() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);

  // Framer Motion scroll tracker for the entire 400vh section height
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Preload the image sequence
  useEffect(() => {
    let loadedCount = 0;
    const images: HTMLImageElement[] = [];

    const preloadImages = async () => {
      const loadPromises = Array.from({ length: TOTAL_FRAMES }).map((_, i) => {
        return new Promise<void>((resolve) => {
          const img = new Image();
          img.src = getFrameSrc(i);
          img.onload = () => {
            loadedCount++;
            setLoadProgress(Math.round((loadedCount / TOTAL_FRAMES) * 100));
            images[i] = img;
            resolve();
          };
          img.onerror = () => {
            loadedCount++;
            setLoadProgress(Math.round((loadedCount / TOTAL_FRAMES) * 100));
            resolve();
          };
        });
      });

      await Promise.all(loadPromises);
      imagesRef.current = images;
      setImagesLoaded(true);
      
      // Draw first frame once loaded
      setTimeout(() => drawFrame(0), 50);
    };

    preloadImages();
  }, []);

  // Responsive drawing logic (maintain aspect ratio / contain fit)
  const drawFrame = (index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const img = imagesRef.current[index];
    if (!ctx || !img || !img.complete) return;

    const cw = canvas.width;
    const ch = canvas.height;
    
    // Clear canvas
    ctx.clearRect(0, 0, cw, ch);
    
    // Draw background color to blend seamlessly
    ctx.fillStyle = BACKGROUND_HEX;
    ctx.fillRect(0, 0, cw, ch);

    // Calculate aspect ratio for "contain fit"
    const imageRatio = ORIGINAL_IMAGE_WIDTH / ORIGINAL_IMAGE_HEIGHT;
    const canvasRatio = cw / ch;

    let drawWidth = cw;
    let drawHeight = ch;
    let dx = 0;
    let dy = 0;

    if (canvasRatio > imageRatio) {
      // Canvas is wider than the image -> fit height
      drawHeight = ch;
      drawWidth = ch * imageRatio;
      dx = (cw - drawWidth) / 2;
    } else {
      // Canvas is taller than the image -> fit width
      drawWidth = cw;
      drawHeight = cw / imageRatio;
      dy = (ch - drawHeight) / 2;
    }

    ctx.drawImage(img, dx, dy, drawWidth, drawHeight);
  };

  // Listen to scroll changes and update the canvas frame
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (!imagesLoaded) return;
    
    // Map scroll progress (0 -> 1) to frame index (0 -> TOTAL_FRAMES - 1)
    const frameIndex = Math.min(
      TOTAL_FRAMES - 1,
      Math.max(0, Math.floor(latest * (TOTAL_FRAMES - 1)))
    );
    
    requestAnimationFrame(() => drawFrame(frameIndex));
  });

  // Handle canvas resize and scale based on pixel ratio for sharp rendering
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = '100vw';
      canvas.style.height = '100vh';

      if (imagesLoaded) {
        // Redraw current frame at the current scroll position
        const currentIndex = Math.min(
          TOTAL_FRAMES - 1,
          Math.max(0, Math.floor(scrollYProgress.get() * (TOTAL_FRAMES - 1)))
        );
        drawFrame(currentIndex);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [imagesLoaded]);

  // Interpolated opacity and Y translate animations for the storytelling overlays
  // 0% Scroll: Centered Hero
  const opacityHero = useTransform(scrollYProgress, [0, 0.12, 0.22], [1, 1, 0]);
  const yHero = useTransform(scrollYProgress, [0, 0.22], [0, -60]);

  // 30% Scroll: Left aligned message
  const opacityFeature1 = useTransform(scrollYProgress, [0.18, 0.28, 0.36, 0.44], [0, 1, 1, 0]);
  const yFeature1 = useTransform(scrollYProgress, [0.18, 0.3, 0.44], [60, 0, -60]);

  // 60% Scroll: Right aligned message
  const opacityFeature2 = useTransform(scrollYProgress, [0.48, 0.58, 0.66, 0.74], [0, 1, 1, 0]);
  const yFeature2 = useTransform(scrollYProgress, [0.48, 0.6, 0.74], [60, 0, -60]);

  // 90% Scroll: Centered CTA
  const opacityCTA = useTransform(scrollYProgress, [0.78, 0.88, 0.95, 1.0], [0, 1, 1, 1]);
  const yCTA = useTransform(scrollYProgress, [0.78, 0.9, 1.0], [60, 0, 0]);

  return (
    <div 
      ref={containerRef} 
      className="relative w-full overflow-visible"
      style={{ height: '400vh', backgroundColor: BACKGROUND_HEX }}
    >
      {/* 1. Loading State */}
      {!imagesLoaded && (
        <div 
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 transition-opacity duration-500"
          style={{ backgroundColor: BACKGROUND_HEX }}
        >
          <div className="relative w-16 h-16">
            <div className="absolute inset-0 rounded-full border-4 border-white/10" />
            <div className="absolute inset-0 rounded-full border-4 border-t-white animate-spin" />
          </div>
          <p className="text-white/80 font-mono text-sm tracking-widest uppercase animate-pulse">
            Preloading Assets... {loadProgress}%
          </p>
        </div>
      )}

      {/* 2. Sticky Canvas Container */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden z-0 pointer-events-none">
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />
      </div>

      {/* 3. Storytelling Text Overlays */}
      <div className="absolute inset-0 w-full h-full z-10 pointer-events-none select-none">
        
        {/* Section 1: Hero (0% Scroll) */}
        <motion.div 
          style={{ opacity: opacityHero, y: yHero }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-4"
        >
          <span className="text-white/50 text-xs font-bold tracking-[0.4em] uppercase mb-4">
            Introducing
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white/95 uppercase tracking-tight max-w-4xl leading-none font-sans">
            Mobility Clinic
          </h1>
          <p className="text-white/60 text-sm md:text-base tracking-wider max-w-md mt-6 leading-relaxed font-mono">
            A visual study in skeletal disassembly & biological integration.
          </p>
        </motion.div>

        {/* Section 2: Product Separates (30% Scroll) */}
        <motion.div 
          style={{ opacity: opacityFeature1, y: yFeature1 }}
          className="absolute inset-0 flex items-center justify-start px-8 md:px-24"
        >
          <div className="max-w-md bg-black/30 p-8 rounded-3xl border border-white/5 backdrop-blur-md">
            <span className="text-white/40 font-mono text-[10px] uppercase tracking-widest block mb-2">
              Phase 01 // Deconstruction
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white/90 uppercase tracking-tight">
              Visual Explosion
            </h2>
            <div className="w-8 h-[2px] bg-white/20 my-4" />
            <p className="text-white/60 text-sm leading-relaxed">
              As scroll progress begins, the joint geometry expands outward, separating the load-bearing components to show interface tolerances.
            </p>
          </div>
        </motion.div>

        {/* Section 3: Full Exploded View (60% Scroll) */}
        <motion.div 
          style={{ opacity: opacityFeature2, y: yFeature2 }}
          className="absolute inset-0 flex items-center justify-end px-8 md:px-24"
        >
          <div className="max-w-md bg-black/30 p-8 rounded-3xl border border-white/5 backdrop-blur-md">
            <span className="text-white/40 font-mono text-[10px] uppercase tracking-widest block mb-2">
              Phase 02 // Engineering
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white/90 uppercase tracking-tight">
              Anatomical Precision
            </h2>
            <div className="w-8 h-[2px] bg-white/20 my-4" />
            <p className="text-white/60 text-sm leading-relaxed">
              At maximum expansion, the interior cross-sections are fully exposed, detailing the structural density and bio-compatible finish.
            </p>
          </div>
        </motion.div>

        {/* Section 4: Reassembly & Call To Action (90% Scroll) */}
        <motion.div 
          style={{ opacity: opacityCTA, y: yCTA }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-4"
        >
          <span className="text-white/50 text-xs font-bold tracking-[0.4em] uppercase mb-4">
            Phase 03 // Reintegration
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-white/95 uppercase tracking-tight max-w-xl leading-none">
            Restoring Natural Motion
          </h2>
          <p className="text-white/60 text-sm max-w-sm mt-4 leading-relaxed font-mono">
            Biomedical engineering meets restorative architecture.
          </p>
          <div className="mt-8 pointer-events-auto">
            <a 
              href="#assessment" 
              className="inline-block bg-white hover:bg-neutral-200 text-black text-[10px] font-bold tracking-widest uppercase px-8 py-4.5 rounded-full transition-all duration-300 shadow-xl"
            >
              Book Clinical Assessment
            </a>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
