import React, { useState, useRef } from 'react';
import { Upload, ArrowRight, Sparkles } from 'lucide-react';

const Hero: React.FC = () => {
  const [sliderPos, setSliderPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(0, Math.min(100, pct)));
  };

  const scrollToPreview = () => {
    document.querySelector('#preview')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="top" className="relative overflow-hidden bg-[#FAF9F6]">
      {/* decorative grid */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.04]" style={{
        backgroundImage: 'linear-gradient(#2C3E50 1px, transparent 1px), linear-gradient(90deg, #2C3E50 1px, transparent 1px)',
        backgroundSize: '48px 48px'
      }} />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-[1.1fr_1fr] lg:px-10 lg:py-24">
        <div className="flex flex-col justify-center">
          <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-[#9CAF88]/40 bg-[#9CAF88]/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-[#5C7355]">
            <Sparkles className="h-3.5 w-3.5" />
            AI-Powered Watercolor Studio
          </div>

          <h1 className="font-serif text-5xl leading-[1.05] tracking-tight text-[#2C3E50] sm:text-6xl lg:text-7xl">
            Your home,<br />
            <span className="italic text-[#9CAF88]">painted</span> &<br />
            preserved.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#2C3E50]/70">
            A fully integrated production system that transforms a snapshot of any home
            into a museum-quality watercolor portrait — framed, matted, and ready to ship.
            Built for scale: <span className="font-medium text-[#2C3E50]">100/day online, 2,000/night offline.</span>
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              onClick={scrollToPreview}
              className="inline-flex items-center gap-2 rounded-full bg-[#2C3E50] px-7 py-3.5 text-sm font-medium text-[#FAF9F6] transition hover:bg-[#1a2733]"
            >
              <Upload className="h-4 w-4" />
              Upload a photo
            </button>
            <button
              onClick={() => document.querySelector('#frames')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-2 rounded-full border border-[#2C3E50]/20 bg-transparent px-7 py-3.5 text-sm font-medium text-[#2C3E50] transition hover:border-[#2C3E50]"
            >
              View frame catalog
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-6 border-t border-stone-200 pt-8">
            {[
              { v: '$0.04', l: 'per print, online' },
              { v: '2K+', l: 'images / night, offline' },
              { v: '< 12s', l: 'avg generation' },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-serif text-3xl text-[#2C3E50]">{s.v}</div>
                <div className="mt-1 text-xs uppercase tracking-wider text-[#2C3E50]/60">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* before/after slider */}
        <div className="flex items-center justify-center">
          <div className="w-full max-w-[480px]">
            <div className="mb-3 flex items-center justify-between text-xs font-medium uppercase tracking-[0.18em] text-[#2C3E50]/60">
              <span>Original photo</span>
              <span className="text-[#9CAF88]">Watercolor output →</span>
            </div>
            <div
              ref={containerRef}
              onMouseDown={(e) => { setDragging(true); handleMove(e.clientX); }}
              onMouseMove={(e) => dragging && handleMove(e.clientX)}
              onMouseUp={() => setDragging(false)}
              onMouseLeave={() => setDragging(false)}
              onTouchStart={(e) => handleMove(e.touches[0].clientX)}
              onTouchMove={(e) => handleMove(e.touches[0].clientX)}
              className="relative aspect-[4/5] cursor-ew-resize overflow-hidden rounded-sm bg-stone-200 shadow-2xl ring-1 ring-stone-900/5 select-none"
            >
              {/* original */}
              <img
                src="https://d64gsuwffb70l.cloudfront.net/69f2dab52a824d5e61fe6802_1777523807703_9948eac0.jpg"
                alt="Original home photo"
                draggable={false}
                className="absolute inset-0 h-full w-full object-cover"
              />
              {/* watercolor (clipped) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 0 0 ${sliderPos}%)` }}
              >
                {/* mat + frame */}
                <div className="absolute inset-0 bg-[#2C3E50] p-2">
                  <div className="relative h-full w-full bg-[#F5F0E6] p-7">
                    <img
                      src="https://d64gsuwffb70l.cloudfront.net/69f2dab52a824d5e61fe6802_1777523584813_655f4f81.png"
                      alt="Watercolor"
                      draggable={false}
                      className="h-[78%] w-full object-cover"
                    />
                    <div className="mt-3 text-center font-serif italic text-[#2C3E50]" style={{ fontSize: 'clamp(10px, 2vw, 14px)' }}>
                      1247 Maple Avenue · Portland, OR
                    </div>
                  </div>
                </div>
              </div>
              {/* slider handle */}
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.1)]"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-lg">
                  <ArrowRight className="h-4 w-4 -translate-x-1 text-[#2C3E50]" />
                  <ArrowRight className="h-4 w-4 translate-x-1 rotate-180 text-[#2C3E50]" />
                </div>
              </div>
            </div>
            <p className="mt-3 text-center text-xs text-[#2C3E50]/50">Drag the slider to compare</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
