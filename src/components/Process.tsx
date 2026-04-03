import React from 'react';
import { Camera, Wand2, Frame, Truck } from 'lucide-react';

const steps = [
  {
    icon: Camera,
    n: '01',
    title: 'Customer uploads',
    body: 'A standard phone photo of any home — front facade, exterior, or street view. Drag-and-drop or Shopify product page.',
  },
  {
    icon: Wand2,
    n: '02',
    title: 'AI watercolor render',
    body: 'Replicate or Gemini Nano Banana converts the image into a hand-painted watercolor with our tuned style prompt. ~$0.04/image.',
  },
  {
    icon: Frame,
    n: '03',
    title: 'Auto-framed layout',
    body: 'Output is composited onto an exact-dimension frame + mat template. Address text typeset beneath. Print-ready PDF.',
  },
  {
    icon: Truck,
    n: '04',
    title: 'Production & ship',
    body: 'Files routed to print partner. Frame, mat, glass, hardware assembled. Tracking emailed to customer in 24h.',
  },
];

const Process: React.FC = () => {
  return (
    <section id="process" className="bg-[#FAF9F6] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-16 grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:items-end">
          <div>
            <div className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-[#9CAF88]">How it works</div>
            <h2 className="font-serif text-4xl leading-[1.05] tracking-tight text-[#2C3E50] sm:text-5xl">
              Four steps,<br />zero hand-holding.
            </h2>
          </div>
          <p className="max-w-xl text-lg leading-relaxed text-[#2C3E50]/70">
            From upload to doorstep, every stage is automated. The system was engineered around
            two production lanes — a real-time Shopify checkout and a nightly batch processor —
            that share one canonical layout template.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div
              key={s.n}
              className="group relative flex flex-col rounded-sm border border-stone-200 bg-white p-7 transition hover:border-[#9CAF88] hover:shadow-lg"
            >
              <div className="absolute right-5 top-5 font-serif text-4xl text-stone-200 transition group-hover:text-[#9CAF88]/40">
                {s.n}
              </div>
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-[#2C3E50]/5 text-[#2C3E50] transition group-hover:bg-[#9CAF88]/15 group-hover:text-[#5C7355]">
                <s.icon className="h-5 w-5" strokeWidth={1.5} />
              </div>
              <h3 className="mb-2 font-serif text-xl text-[#2C3E50]">{s.title}</h3>
              <p className="text-sm leading-relaxed text-[#2C3E50]/65">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
