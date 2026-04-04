import React, { useState } from 'react';
import { Zap, Moon, Check } from 'lucide-react';

const tabs = {
  online: {
    icon: Zap,
    title: 'Online · Real-time Shopify',
    sub: '~100 orders / day',
    cost: '$0.04',
    costLabel: 'per generation',
    sla: '8–14s',
    slaLabel: 'avg latency',
    quality: 'Production',
    qualityLabel: 'tier',
    stack: [
      { l: 'Frontend', v: 'Shopify product page → custom uploader app' },
      { l: 'Render API', v: 'Replicate (FLUX-schnell + watercolor LoRA) or Google Gemini Nano Banana' },
      { l: 'Compositor', v: 'Serverless function · Sharp / node-canvas' },
      { l: 'Template', v: 'SVG layout w/ exact frame + mat dimensions' },
      { l: 'Storage', v: 'S3 + Cloudflare CDN signed URLs' },
      { l: 'Print queue', v: 'Webhook → Shopify Order → Fulfillment partner' },
    ],
    steps: [
      'Customer uploads on PDP',
      'POST → /api/generate (Replicate)',
      'Render returned in ~10s',
      'Auto-composite into frame template',
      'Preview shown · order placed',
      'Print-ready PDF queued for fulfillment',
    ],
  },
  offline: {
    icon: Moon,
    title: 'Offline · Nightly batch',
    sub: '~2,000 images / night',
    cost: '$0.02',
    costLabel: 'per generation',
    sla: '< 6h',
    slaLabel: 'full batch',
    quality: 'Production−',
    qualityLabel: 'tier',
    stack: [
      { l: 'Input', v: 'CSV · {photo_url, address, frame, size}' },
      { l: 'Render', v: 'Local SD XL + watercolor LoRA on RTX 4090, OR Replicate batch' },
      { l: 'Compositor', v: 'Photoshop Actions + ImageMagick CLI' },
      { l: 'Template', v: 'PSD smart-object: image, mat, address layer' },
      { l: 'Output', v: 'Auto-named TIFF/PDF · ready for press' },
      { l: 'QC', v: '5% sampled to manual review queue' },
    ],
    steps: [
      'Daily CSV dropped at 6pm',
      'GPU node renders watercolors (8 in parallel)',
      'Photoshop Action batch-composites',
      'Address text typeset per row',
      'Output bundled into print-shop ZIP',
      'Delivered to fulfillment by 6am',
    ],
  },
};

const Workflow: React.FC = () => {
  const [active, setActive] = useState<'online' | 'offline'>('online');
  const t = tabs[active];

  return (
    <section id="workflow" className="bg-[#FAF9F6] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-12 text-center">
          <div className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-[#9CAF88]">The Workflow</div>
          <h2 className="mx-auto max-w-3xl font-serif text-4xl leading-[1.05] tracking-tight text-[#2C3E50] sm:text-5xl">
            Two lanes.<br />One template.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[#2C3E50]/70">
            Real-time orders flow through Replicate. Bulk imports run nightly via local Photoshop automation.
            Both share the same dimension-locked SVG layout — so output is identical.
          </p>
        </div>

        <div className="mb-8 flex justify-center">
          <div className="inline-flex rounded-full border border-stone-300 bg-white p-1">
            {(['online', 'offline'] as const).map((k) => {
              const T = tabs[k];
              return (
                <button
                  key={k}
                  onClick={() => setActive(k)}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition ${
                    active === k ? 'bg-[#2C3E50] text-white' : 'text-[#2C3E50]/70 hover:text-[#2C3E50]'
                  }`}
                >
                  <T.icon className="h-4 w-4" />
                  {k === 'online' ? 'Online' : 'Offline'}
                </button>
              );
            })}
          </div>
        </div>

        <div className="overflow-hidden rounded-sm border border-stone-200 bg-white">
          {/* Header */}
          <div className="border-b border-stone-200 bg-stone-50 px-7 py-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="font-serif text-xl text-[#2C3E50]">{t.title}</div>
                <div className="text-xs uppercase tracking-wider text-[#2C3E50]/55">{t.sub}</div>
              </div>
              <div className="flex flex-wrap gap-6">
                {[
                  { v: t.cost, l: t.costLabel },
                  { v: t.sla, l: t.slaLabel },
                  { v: t.quality, l: t.qualityLabel },
                ].map((x) => (
                  <div key={x.l} className="text-right">
                    <div className="font-serif text-2xl text-[#2C3E50]">{x.v}</div>
                    <div className="text-[10px] uppercase tracking-wider text-[#2C3E50]/55">{x.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid divide-stone-200 lg:grid-cols-2 lg:divide-x">
            {/* Stack */}
            <div className="p-7">
              <div className="mb-4 text-xs font-medium uppercase tracking-wider text-[#9CAF88]">Tech stack</div>
              <dl className="space-y-3">
                {t.stack.map((row) => (
                  <div key={row.l} className="grid grid-cols-[110px_1fr] gap-3 border-b border-stone-100 pb-3 last:border-0">
                    <dt className="text-xs uppercase tracking-wider text-[#2C3E50]/50">{row.l}</dt>
                    <dd className="text-sm text-[#2C3E50]">{row.v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Steps */}
            <div className="p-7">
              <div className="mb-4 text-xs font-medium uppercase tracking-wider text-[#9CAF88]">Pipeline steps</div>
              <ol className="space-y-3">
                {t.steps.map((s, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-[#9CAF88]/15 font-serif text-xs text-[#5C7355]">
                      {i + 1}
                    </span>
                    <span className="text-sm text-[#2C3E50]">{s}</span>
                  </li>
                ))}
              </ol>

              <div className="mt-6 rounded-sm bg-[#9CAF88]/10 p-4">
                <div className="flex items-start gap-2 text-xs text-[#5C7355]">
                  <Check className="mt-0.5 h-4 w-4 flex-none" />
                  <span>Same canonical SVG layout file — version-controlled, parameter-driven, dimensionally locked.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Workflow;
