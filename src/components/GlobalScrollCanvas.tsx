import { useEffect, useRef, useState } from 'react';

const TOTAL_FRAMES = 300;
const FRAME_PATH = '/frames/ezgif-frame-';
const BG_COLOR = '#1eafde'; // matches image background for seamless blending

function getFrameSrc(i: number): string {
  return `${FRAME_PATH}${String(Math.min(Math.max(i, 1), TOTAL_FRAMES)).padStart(3, '0')}.png`;
}

export default function GlobalScrollCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const rafRef = useRef(0);

  const [loadProgress, setLoadProgress] = useState(0);
  const [allLoaded, setAllLoaded] = useState(false);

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
      img.onerror = () => {
        loaded++;
        setLoadProgress(Math.round((loaded / TOTAL_FRAMES) * 100));
      };
      imgs[i] = img;
    }
  }, []);

  // ── Draw frame — Cover fit, perfectly centered (no panning) ──
  const drawFrame = (idx: number) => {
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

    const scale = Math.max(cw / iw, ch / ih);
    const sw = iw * scale, sh = ih * scale;
    ctx.drawImage(img, (cw - sw) / 2, (ch - sh) / 2, sw, sh);
  };

  // ── Resize canvas ──
  useEffect(() => {
    const resize = () => {
      const c = canvasRef.current;
      if (!c) return;
      const dpr = window.devicePixelRatio || 1;
      c.width = window.innerWidth * dpr;
      c.height = window.innerHeight * dpr;
      c.style.width = '100vw';
      c.style.height = '100vh';
      if (allLoaded) drawFrame(0);
    };
    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, [allLoaded]);

  // ── Global Scroll Handler ──
  useEffect(() => {
    if (!allLoaded) return;
    drawFrame(0);

    const onScroll = () => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        // Calculate scrollable distance of the ENTIRE document
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        
        let p = 0;
        if (scrollable > 0) {
          p = Math.min(1, Math.max(0, scrollY / scrollable));
        }

        const idx = Math.min(
          TOTAL_FRAMES - 1,
          Math.max(0, Math.floor(p * (TOTAL_FRAMES - 1)))
        );
        drawFrame(idx);
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    // Trigger once on mount
    onScroll();
    
    // Also trigger on layout shifts just in case the document height changes
    const observer = new ResizeObserver(() => onScroll());
    observer.observe(document.body);

    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafRef.current);
      observer.disconnect();
    };
  }, [allLoaded]);

  return (
    <div className="fixed inset-0 w-screen h-screen z-0 bg-[#1eafde] pointer-events-none overflow-hidden">
      {/* Preloader */}
      {!allLoaded && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-[#1eafde]">
          <div className="flex flex-col items-center gap-6">
            <div className="relative w-16 h-16">
              <div className="absolute inset-0 rounded-full border-[3px] border-white/10" />
              <div className="absolute inset-0 rounded-full border-[3px] border-t-white/80 animate-spin" />
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-48 h-[3px] bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-white/80 rounded-full transition-all duration-300 ease-out"
                  style={{ width: `${loadProgress}%` }}
                />
              </div>
              <span className="text-white/50 text-[10px] font-mono tracking-[0.25em] uppercase">
                Loading Experience · {loadProgress}%
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
