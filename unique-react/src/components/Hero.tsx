import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CardStack, CardStackItem } from './ui/card-stack';

const items: CardStackItem[] = [
  // {
  //   id: 1,
  //   title: "Placeholder Title 1",
  //   description: "Placeholder description text for the first card.",
  //   imageSrc: "https://placehold.co/520x320/png?text=Placeholder+1",
  // },
  // {
  //   id: 2,
  //   title: "Placeholder Title 2",
  //   description: "Placeholder description text for the second card.",
  //   imageSrc: "https://placehold.co/520x320/png?text=Placeholder+2",
  // },
  // {
  //   id: 3,
  //   title: "Placeholder Title 3",
  //   description: "Placeholder description text for the third card.",
  //   imageSrc: "https://placehold.co/520x320/png?text=Placeholder+3",
  // },
];

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  width: number,
  height: number,
) {
  const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
  const sourceWidth = width / scale;
  const sourceHeight = height / scale;
  const sourceX = (image.naturalWidth - sourceWidth) / 2;
  const sourceY = (image.naturalHeight - sourceHeight) / 2;

  ctx.drawImage(
    image,
    sourceX,
    sourceY,
    sourceWidth,
    sourceHeight,
    0,
    0,
    width,
    height,
  );
}

export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const stateRef = useRef({ progress: 0, target: 0, raf: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Load both images
    const img1 = new Image();
    const img2 = new Image();
    img1.src = '/2.webp';
    img2.src = '/1.webp';
    let loadedCount = 0;
    img1.onload = () => { loadedCount++; };
    img2.onload = () => { loadedCount++; };

    // Handle canvas sizing with DPR for sharpness
    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    // Scroll handler — maps scroll through 200vh section → 0..1 progress
    const onScroll = () => {
      const rect = section.getBoundingClientRect();
      const scrollable = section.offsetHeight - window.innerHeight;
      const scrolled = Math.max(0, -rect.top);
      stateRef.current.target = Math.max(0, Math.min(1, scrolled / scrollable));
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    // Main render loop
    const draw = (now: number) => {
      stateRef.current.raf = requestAnimationFrame(draw);

      // Smooth lerp toward target
      stateRef.current.progress += (stateRef.current.target - stateRef.current.progress) * 0.07;
      const p = stateRef.current.progress;

      if (loadedCount < 2) return;

      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      const t = now / 1000; // seconds

      // ── Draw img1 (base) ──────────────────────────────────────────────────
      ctx.clearRect(0, 0, w, h);
      drawCoverImage(ctx, img1, w, h);

      // Subtle dark overlay
      ctx.fillStyle = 'rgba(0,0,0,0.28)';
      ctx.fillRect(0, 0, w, h);

      if (p < 0.002) {
        return;
      }

      // ── Ripple parameters ─────────────────────────────────────────────────
      // waveProgress drives how far right the wave front has moved
      const waveProgress = Math.min(p * 1.15, 1);
      // Leading edge X: starts off-left, sweeps to off-right
      const leadingX = -80 + waveProgress * (w + 160);
      // Amplitude peaks in the middle of the transition, zeroes at ends
      const amplitude = 55 * Math.sin(Math.PI * waveProgress);
      const frequency = 2.8; // number of wave cycles across height
      const waveSpeed = 2.8; // oscillation speed (radians/sec)
      const steps = Math.ceil(h / 2);

      // Helper: X of wave edge at a given Y
      const waveX = (y: number) =>
        leadingX + Math.sin((y / h) * Math.PI * frequency * 2 + t * waveSpeed) * amplitude;

      // ── Draw img2 clipped to ripple region ───────────────────────────────
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(waveX(0), 0);
      for (let i = 0; i <= steps; i++) {
        const y = (i / steps) * h;
        ctx.lineTo(waveX(y), y);
      }
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.clip();

      // Fade img2 in quickly once ripple starts
      ctx.globalAlpha = Math.min(p * 3, 1);
      drawCoverImage(ctx, img2, w, h);
      // Overlay on img2 too
      ctx.globalAlpha = 0.28 * Math.min(p * 3, 1);
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, w, h);
      ctx.globalAlpha = 1;

      ctx.restore();

      // ── Glowing water-edge shimmer ────────────────────────────────────────
      ctx.save();
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const y = (i / steps) * h;
        const x = waveX(y);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      // Outer glow
      ctx.strokeStyle = `rgba(160, 230, 255, ${0.65 * Math.sin(Math.PI * waveProgress)})`;
      ctx.lineWidth = 6;
      ctx.shadowColor = 'rgba(100, 210, 255, 1)';
      ctx.shadowBlur = 28;
      ctx.stroke();
      // Bright core line
      ctx.strokeStyle = `rgba(220, 248, 255, ${0.85 * Math.sin(Math.PI * waveProgress)})`;
      ctx.lineWidth = 2;
      ctx.shadowBlur = 8;
      ctx.stroke();
      ctx.restore();
    };

    stateRef.current.raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(stateRef.current.raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    /* 200vh gives scroll room while the inner div stays sticky & fullscreen */
    <section ref={sectionRef} id="home" style={{ height: '200vh' }} className="relative">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Canvas renders both images + ripple effect */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full"
          style={{ width: '100%', height: '100%' }}
        />

        {/* Overlay with Text (Left) and CardStack (Right) */}
        <div className="absolute inset-0 flex items-center justify-between px-5 sm:px-12 md:px-16 lg:px-24 overflow-hidden pointer-events-none">

          {/* Left Text */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="w-full max-w-xl text-left pointer-events-auto shrink-0 z-10">
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[5rem] leading-[1.05]">
              Spotless.
              <br />
              Every Space. 
              <br />
              Every Time.
            </h1>
            <p className="mt-4 max-w-lg text-base text-white/85 sm:text-lg sm:mt-6">
              From end of lease to everyday business, we deliver a spotless clean every time. Reliable, thorough, and guaranteed.
            </p>
            <a
              href="/contact"
              className="mt-7 inline-block rounded-full bg-white px-7 py-3.5 text-sm font-bold uppercase tracking-[0.15em] text-black transition-transform hover:scale-105 active:scale-95 sm:mt-10 sm:px-8 sm:py-4">
              Get a Free Quotation
            </a>
          </motion.div>

          {/* Right CardStack — desktop only */}
          <div
            className="hidden lg:block w-[520px] shrink-0 pointer-events-auto z-10 mt-20 opacity-50"
            style={{ transform: 'translate(-10cm, -2cm)' }}
          >
            <CardStack
              items={items}
              initialIndex={0}
              autoAdvance
              intervalMs={3000}
              pauseOnHover
              showDots
            />
          </div>
        </div>
      </div>
    </section>
  );
}