import React from 'react';

const BrandStrip: React.FC = () => {
  const items = [
    'Replicate · FLUX',
    'Gemini · Nano Banana',
    'Shopify Plus',
    'Adobe Photoshop',
    'Stable Diffusion XL',
    'Cloudflare CDN',
  ];

  return (
    <section className="border-y border-stone-200 bg-[#FAF9F6] py-8">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-5 text-center text-[10px] font-medium uppercase tracking-[0.28em] text-[#2C3E50]/50">
          Engineered on a stack we trust
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
          {items.map((i) => (
            <span key={i} className="font-serif text-base text-[#2C3E50]/55 sm:text-lg">{i}</span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandStrip;
