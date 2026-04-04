import React from 'react';

const samples = [
  'https://d64gsuwffb70l.cloudfront.net/69f2dab52a824d5e61fe6802_1777523584813_655f4f81.png',
  'https://d64gsuwffb70l.cloudfront.net/69f2dab52a824d5e61fe6802_1777523611075_97568d3e.png',
  'https://d64gsuwffb70l.cloudfront.net/69f2dab52a824d5e61fe6802_1777523583682_bd7da32c.png',
  'https://d64gsuwffb70l.cloudfront.net/69f2dab52a824d5e61fe6802_1777523697041_5105d6ad.png',
  'https://d64gsuwffb70l.cloudfront.net/69f2dab52a824d5e61fe6802_1777523696797_f351552d.png',
  'https://d64gsuwffb70l.cloudfront.net/69f2dab52a824d5e61fe6802_1777523701813_00568480.png',
  'https://d64gsuwffb70l.cloudfront.net/69f2dab52a824d5e61fe6802_1777523670689_e1babb89.jpg',
  'https://d64gsuwffb70l.cloudfront.net/69f2dab52a824d5e61fe6802_1777523790151_f5df18f1.jpg',
  'https://d64gsuwffb70l.cloudfront.net/69f2dab52a824d5e61fe6802_1777523674206_96af30c2.jpg',
];

const labels = [
  'Maple Ave · Portland',
  'Birchwood Ln · Asheville',
  'Hawthorne St · Brooklyn',
  'Cedar Hill · Austin',
  'Linden Rd · Burlington',
  'Sycamore Pl · Charleston',
  'Oakridge Dr · Boulder',
  'Willow Way · Savannah',
  'Pinecrest Ct · Madison',
];

const frameStyles = [
  { f: '#1a1a1a', m: '#F5F0E6' },
  { f: '#C9A876', m: '#FAF9F6' },
  { f: '#5C3D2E', m: '#EDE6D6' },
  { f: '#B8965A', m: '#F5F0E6' },
  { f: '#F5F2EC', m: '#FAF9F6' },
  { f: '#3a3a3a', m: '#F5F0E6' },
  { f: '#9CAF88', m: '#FAF9F6' },
  { f: '#0a0a0a', m: '#EDE6D6' },
  { f: '#7A3B2E', m: '#F5F0E6' },
];

const Gallery: React.FC = () => {
  return (
    <section className="bg-[#2C3E50] py-20 text-[#FAF9F6] lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-14 grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:items-end">
          <div>
            <div className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-[#9CAF88]">The wall</div>
            <h2 className="font-serif text-4xl leading-[1.05] tracking-tight sm:text-5xl">
              A gallery<br />of memories.
            </h2>
          </div>
          <p className="max-w-xl text-lg leading-relaxed text-[#FAF9F6]/70">
            Every piece tells a story — first homes, family farms, summer cottages.
            Below: a selection of recent commissions, all rendered through the same automated pipeline.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-3">
          {samples.map((src, i) => {
            const fs = frameStyles[i];
            return (
              <div key={i} className="group">
                <div className="aspect-[4/5] shadow-2xl transition-transform duration-500 group-hover:-translate-y-1.5" style={{
                  backgroundColor: fs.f,
                  padding: '5%'
                }}>
                  <div className="h-full w-full" style={{ backgroundColor: fs.m, padding: '12% 12% 5% 12%' }}>
                    <img src={src} alt={labels[i]} className="aspect-[4/3] w-full object-cover" />
                    <div className="mt-2 text-center font-serif italic text-[#2C3E50]" style={{ fontSize: 'clamp(8px, 1.3vw, 11px)' }}>
                      {labels[i]}
                    </div>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between text-xs">
                  <span className="text-[#FAF9F6]/60">{labels[i]}</span>
                  <span className="text-[#9CAF88]">No. {String(i + 1).padStart(3, '0')}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
