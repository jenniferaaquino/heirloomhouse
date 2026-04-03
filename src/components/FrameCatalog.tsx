import React, { useState } from 'react';
import { Check } from 'lucide-react';

type Frame = {
  id: string;
  name: string;
  finish: string;
  matColor: string;
  frameColor: string;
  frameWidth: number;
  popular?: boolean;
};

const frames: Frame[] = [
  { id: 'classic-black', name: 'Gallery Black', finish: 'Matte hardwood', matColor: '#F5F0E6', frameColor: '#1a1a1a', frameWidth: 16, popular: true },
  { id: 'natural-oak', name: 'Natural Oak', finish: 'White oak, raw', matColor: '#F5F0E6', frameColor: '#C9A876', frameWidth: 18 },
  { id: 'walnut', name: 'American Walnut', finish: 'Oiled walnut', matColor: '#EDE6D6', frameColor: '#5C3D2E', frameWidth: 18 },
  { id: 'antique-gold', name: 'Antique Gold', finish: 'Hand-leafed', matColor: '#F5F0E6', frameColor: '#B8965A', frameWidth: 22 },
  { id: 'museum-white', name: 'Museum White', finish: 'Lacquered ash', matColor: '#FAF9F6', frameColor: '#F5F2EC', frameWidth: 14, popular: true },
  { id: 'charcoal', name: 'Charcoal Linen', finish: 'Linen-wrapped', matColor: '#F5F0E6', frameColor: '#3a3a3a', frameWidth: 20 },
  { id: 'sage', name: 'Sage Heritage', finish: 'Painted ash', matColor: '#FAF9F6', frameColor: '#9CAF88', frameWidth: 16 },
  { id: 'ebony', name: 'Ebony Modern', finish: 'High-gloss', matColor: '#EDE6D6', frameColor: '#0a0a0a', frameWidth: 12 },
  { id: 'cherry', name: 'Cherry Estate', finish: 'Stained cherry', matColor: '#F5F0E6', frameColor: '#7A3B2E', frameWidth: 20 },
];

const sizes = [
  { id: '8x10', label: '8 × 10 in', sub: 'Desk' },
  { id: '11x14', label: '11 × 14 in', sub: 'Standard' },
  { id: '16x20', label: '16 × 20 in', sub: 'Statement' },
  { id: '20x24', label: '20 × 24 in', sub: 'Heirloom' },
];

const watercolorImg = 'https://d64gsuwffb70l.cloudfront.net/69f2dab52a824d5e61fe6802_1777523584813_655f4f81.png';

const FrameCatalog: React.FC = () => {
  const [size, setSize] = useState('11x14');
  const [selected, setSelected] = useState('classic-black');

  return (
    <section id="frames" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-[#9CAF88]">The Catalog</div>
            <h2 className="font-serif text-4xl leading-[1.05] tracking-tight text-[#2C3E50] sm:text-5xl">
              Nine frames.<br />Four sizes.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {sizes.map((s) => (
              <button
                key={s.id}
                onClick={() => setSize(s.id)}
                className={`flex flex-col items-start rounded-sm border px-4 py-2.5 text-left transition ${
                  size === s.id
                    ? 'border-[#2C3E50] bg-[#2C3E50] text-[#FAF9F6]'
                    : 'border-stone-300 bg-white text-[#2C3E50] hover:border-[#2C3E50]'
                }`}
              >
                <span className="text-sm font-medium">{s.label}</span>
                <span className={`text-[10px] uppercase tracking-wider ${size === s.id ? 'text-[#9CAF88]' : 'text-[#2C3E50]/50'}`}>
                  {s.sub}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {frames.map((f) => {
            const isSel = selected === f.id;
            return (
              <button
                key={f.id}
                onClick={() => setSelected(f.id)}
                className={`group relative overflow-hidden rounded-sm border bg-stone-50 p-8 transition ${
                  isSel ? 'border-[#2C3E50] shadow-xl' : 'border-stone-200 hover:border-stone-400 hover:shadow-md'
                }`}
              >
                {f.popular && (
                  <div className="absolute left-4 top-4 z-10 rounded-full bg-[#D4AF37] px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-white">
                    Popular
                  </div>
                )}
                {isSel && (
                  <div className="absolute right-4 top-4 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-[#2C3E50] text-white">
                    <Check className="h-4 w-4" />
                  </div>
                )}

                {/* Frame mockup */}
                <div className="mx-auto flex aspect-[4/5] max-w-[280px] items-center justify-center">
                  <div
                    className="h-full w-full shadow-2xl"
                    style={{
                      backgroundColor: f.frameColor,
                      padding: `${f.frameWidth}px`,
                    }}
                  >
                    <div className="h-full w-full" style={{ backgroundColor: f.matColor, padding: '14% 14% 6% 14%' }}>
                      <img src={watercolorImg} alt="" className="aspect-[4/3] w-full object-cover" />
                      <div className="mt-2 text-center font-serif italic text-[#2C3E50]" style={{ fontSize: 'clamp(7px, 1.2vw, 10px)' }}>
                        1247 Maple Ave
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-baseline justify-between">
                  <div>
                    <div className="font-serif text-lg text-[#2C3E50]">{f.name}</div>
                    <div className="text-xs uppercase tracking-wider text-[#2C3E50]/50">{f.finish}</div>
                  </div>
                  <div className="text-sm text-[#2C3E50]/70">{size}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FrameCatalog;
