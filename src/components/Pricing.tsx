import React, { useState, useMemo } from 'react';
import { TrendingDown } from 'lucide-react';

const Pricing: React.FC = () => {
  const [volume, setVolume] = useState(100);
  const [mode, setMode] = useState<'online' | 'offline'>('online');

  const stats = useMemo(() => {
    const perUnit = mode === 'online' ? 0.04 : 0.02;
    const monthlyVol = volume * 30;
    const monthlyCost = monthlyVol * perUnit;
    const retail = volume === 0 ? 0 : 129; // retail price
    const monthlyRev = monthlyVol * retail;
    const cogs = monthlyCost + monthlyVol * 28; // print/frame cost
    const margin = monthlyRev > 0 ? ((monthlyRev - cogs) / monthlyRev) * 100 : 0;
    return { perUnit, monthlyVol, monthlyCost, monthlyRev, cogs, margin };
  }, [volume, mode]);

  return (
    <section id="pricing" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-12 text-center">
          <div className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-[#9CAF88]">Unit economics</div>
          <h2 className="mx-auto max-w-3xl font-serif text-4xl leading-[1.05] tracking-tight text-[#2C3E50] sm:text-5xl">
            The math, transparently.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[#2C3E50]/70">
            AI generation is the smallest line item. Drag the slider to model your daily volume.
          </p>
        </div>

        <div className="grid gap-8 rounded-sm border border-stone-200 bg-stone-50 p-8 lg:grid-cols-2 lg:p-12">
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="text-xs font-medium uppercase tracking-wider text-[#2C3E50]/60">Daily volume</label>
              <span className="font-serif text-3xl text-[#2C3E50]">{volume.toLocaleString()}</span>
            </div>
            <input
              type="range"
              min={10}
              max={3000}
              step={10}
              value={volume}
              onChange={(e) => setVolume(parseInt(e.target.value))}
              className="w-full accent-[#2C3E50]"
            />
            <div className="mt-1 flex justify-between text-[10px] uppercase tracking-wider text-[#2C3E50]/50">
              <span>10</span>
              <span>3,000</span>
            </div>

            <div className="mt-8">
              <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#2C3E50]/60">Pipeline</label>
              <div className="inline-flex rounded-full border border-stone-300 bg-white p-1">
                {(['online', 'offline'] as const).map((m) => (
                  <button
                    key={m}
                    onClick={() => setMode(m)}
                    className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                      mode === m ? 'bg-[#2C3E50] text-white' : 'text-[#2C3E50]/60'
                    }`}
                  >
                    {m === 'online' ? 'Online ($0.04)' : 'Offline ($0.02)'}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-10 rounded-sm bg-[#9CAF88]/10 p-5">
              <div className="mb-1 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#5C7355]">
                <TrendingDown className="h-4 w-4" />
                Volume sweet spot
              </div>
              <p className="text-sm leading-relaxed text-[#2C3E50]/75">
                At {volume.toLocaleString()} pieces/day, AI is just <strong>{((stats.perUnit / 129) * 100).toFixed(2)}%</strong> of retail —
                well under your $0.05 budget. The rest is printing, framing, and shipping.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              { l: 'Cost / unit (AI)', v: `$${stats.perUnit.toFixed(2)}`, accent: false },
              { l: 'Monthly volume', v: stats.monthlyVol.toLocaleString(), accent: false },
              { l: 'Monthly AI spend', v: `$${stats.monthlyCost.toFixed(0)}`, accent: false },
              { l: 'Monthly revenue', v: `$${(stats.monthlyRev / 1000).toFixed(0)}k`, accent: true },
              { l: 'Total COGS', v: `$${(stats.cogs / 1000).toFixed(1)}k`, accent: false },
              { l: 'Gross margin', v: `${stats.margin.toFixed(0)}%`, accent: true },
            ].map((s) => (
              <div
                key={s.l}
                className={`rounded-sm border p-5 ${
                  s.accent ? 'border-[#2C3E50] bg-[#2C3E50] text-white' : 'border-stone-200 bg-white'
                }`}
              >
                <div className={`text-[10px] uppercase tracking-wider ${s.accent ? 'text-[#9CAF88]' : 'text-[#2C3E50]/50'}`}>
                  {s.l}
                </div>
                <div className={`mt-1 font-serif text-2xl ${s.accent ? 'text-white' : 'text-[#2C3E50]'}`}>{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
