import React, { useState } from 'react';
import { Mail, ArrowRight, Check } from 'lucide-react';

const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [err, setErr] = useState('');

  const subscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr('');
    if (!/.+@.+\..+/.test(email)) { setErr('Please enter a valid email'); return; }
    setSubmitting(true);
    try {
      await fetch('https://famous.ai/api/crm/69f2dab52a824d5e61fe6802/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          source: 'footer-signup',
          tags: ['newsletter', 'heirloom-house']
        })
      });
      setDone(true);
      setEmail('');
    } catch {
      setErr('Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="border-t border-stone-200 bg-[#FAF9F6]">
      {/* Newsletter band */}
      <div className="border-b border-stone-200">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[1fr_1fr] lg:items-center lg:px-10">
          <div>
            <div className="mb-2 text-xs font-medium uppercase tracking-[0.22em] text-[#9CAF88]">Studio notes</div>
            <h3 className="font-serif text-3xl leading-tight text-[#2C3E50] sm:text-4xl">
              Quiet updates,<br />on craft & process.
            </h3>
            <p className="mt-3 max-w-md text-[#2C3E50]/65">
              One letter a month. New frame finishes, batch open dates, and behind-the-scenes from the studio.
            </p>
          </div>

          <form onSubmit={subscribe} className="flex flex-col gap-3">
            <div className="flex overflow-hidden rounded-full border border-stone-300 bg-white focus-within:border-[#2C3E50]">
              <div className="flex items-center pl-5 text-[#2C3E50]/40">
                <Mail className="h-4 w-4" />
              </div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="flex-1 bg-transparent px-3 py-3.5 text-sm text-[#2C3E50] outline-none"
                required
              />
              <button
                type="submit"
                disabled={submitting || done}
                className="inline-flex items-center gap-2 bg-[#2C3E50] px-5 text-sm font-medium text-[#FAF9F6] transition hover:bg-[#1a2733] disabled:opacity-50"
              >
                {done ? <Check className="h-4 w-4" /> : submitting ? '…' : <>Subscribe<ArrowRight className="h-4 w-4" /></>}
              </button>
            </div>
            {err && <p className="text-xs text-red-600">{err}</p>}
            {done && <p className="text-xs text-[#5C7355]">You're on the list. Welcome.</p>}
            <p className="text-xs text-[#2C3E50]/50">No spam. Unsubscribe anytime.</p>
          </form>
        </div>
      </div>

      {/* Link grid */}
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <rect x="3" y="3" width="26" height="26" rx="1" stroke="#2C3E50" strokeWidth="1.5" />
                <rect x="8" y="8" width="16" height="16" stroke="#9CAF88" strokeWidth="1" />
                <path d="M11 19 L13 14 L16 17 L19 12 L21 19" stroke="#D4AF37" strokeWidth="1.2" fill="none" strokeLinejoin="round" />
              </svg>
              <div className="leading-tight">
                <div className="font-serif text-lg font-semibold text-[#2C3E50]">Heirloom House Co.</div>
                <div className="-mt-0.5 text-[10px] uppercase tracking-[0.22em] text-[#9CAF88]">Watercolor Atelier</div>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#2C3E50]/65">
              Hand-tuned AI watercolors, framed and shipped from a Brooklyn studio.
              Templates engineered for scale; finishes chosen by humans.
            </p>
          </div>

          {[
            { h: 'Shop', l: ['All frames', 'New arrivals', 'Custom orders', 'Gift cards'] },
            { h: 'Process', l: ['How it works', 'Tech specs', 'Pricing', 'For wholesale'] },
            { h: 'Company', l: ['About', 'Contact', 'Careers', 'Press'] },
          ].map((c) => (
            <div key={c.h}>
              <div className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-[#9CAF88]">{c.h}</div>
              <ul className="space-y-2.5">
                {c.l.map((i) => (
                  <li key={i}>
                    <a href="#" className="text-sm text-[#2C3E50]/75 transition hover:text-[#2C3E50]">{i}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-stone-200 pt-6 text-xs text-[#2C3E50]/55 sm:flex-row sm:items-center">
          <div>© 2025 Heirloom House Co. — Painted by machines, finished by hand.</div>
          <div className="flex gap-5">
            <a href="#" className="hover:text-[#2C3E50]">Privacy</a>
            <a href="#" className="hover:text-[#2C3E50]">Terms</a>
            <a href="#" className="hover:text-[#2C3E50]">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
