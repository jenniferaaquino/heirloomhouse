import React, { useState, useRef } from 'react';
import { Upload, Loader2, Download, ShoppingBag, AlertCircle, Sparkles } from 'lucide-react';
import { supabase } from '@/lib/supabase';

const frameOpts = [
  { id: 'black', label: 'Black', color: '#1a1a1a' },
  { id: 'oak', label: 'Oak', color: '#C9A876' },
  { id: 'walnut', label: 'Walnut', color: '#5C3D2E' },
  { id: 'gold', label: 'Gold', color: '#B8965A' },
  { id: 'white', label: 'White', color: '#F5F2EC' },
];

const matOpts = [
  { id: 'cream', label: 'Cream', color: '#F5F0E6' },
  { id: 'ivory', label: 'Ivory', color: '#FAF9F6' },
  { id: 'linen', label: 'Linen', color: '#EDE6D6' },
  { id: 'sage', label: 'Sage', color: '#D8DDD0' },
];

// Resize/compress the uploaded file to a reasonable size before sending to the API
const fileToCompressedDataUrl = (file: File, maxSide = 1024, quality = 0.85): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Could not decode image'));
      img.onload = () => {
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) return reject(new Error('Canvas not supported'));
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
};

const Configurator: React.FC = () => {
  const [originalPreview, setOriginalPreview] = useState<string | null>(null);
  const [generated, setGenerated] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [address, setAddress] = useState('1247 Maple Avenue · Portland, OR');
  const [frame, setFrame] = useState('black');
  const [mat, setMat] = useState('cream');
  const [size, setSize] = useState('11x14');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleUpload = async (file?: File) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please upload an image file (JPG, PNG, HEIC).');
      return;
    }

    setError(null);
    setLoading(true);
    setGenerated(null);

    try {
      const dataUrl = await fileToCompressedDataUrl(file, 1024, 0.85);
      setOriginalPreview(dataUrl);

      const { data, error: fnError } = await supabase.functions.invoke('generate-watercolor', {
        body: { imageDataUrl: dataUrl, address }
      });

      if (fnError) throw new Error(fnError.message || 'Generation failed');
      if (!data?.success) throw new Error(data?.error || 'Generation failed');
      if (!data.imageUrl) throw new Error('No image returned');

      setGenerated(data.imageUrl);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Something went wrong generating your watercolor.');
    } finally {
      setLoading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const f = e.dataTransfer.files?.[0];
    if (f) handleUpload(f);
  };

  const reset = () => {
    setGenerated(null);
    setOriginalPreview(null);
    setLoading(false);
    setError(null);
  };

  const retry = async () => {
    if (!originalPreview) return;
    setError(null);
    setLoading(true);
    setGenerated(null);
    try {
      const { data, error: fnError } = await supabase.functions.invoke('generate-watercolor', {
        body: { imageDataUrl: originalPreview, address }
      });
      if (fnError) throw new Error(fnError.message || 'Generation failed');
      if (!data?.success) throw new Error(data?.error || 'Generation failed');
      setGenerated(data.imageUrl);
    } catch (err: any) {
      setError(err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  const downloadProof = () => {
    if (!generated) return;
    const a = document.createElement('a');
    a.href = generated;
    a.download = `heirloom-house-proof-${Date.now()}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const frameColor = frameOpts.find(f => f.id === frame)!.color;
  const matColor = matOpts.find(m => m.id === mat)!.color;

  return (
    <section id="preview" className="bg-gradient-to-b from-[#FAF9F6] to-[#F2EFE8] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-12 text-center">
          <div className="mb-3 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-[#9CAF88]">
            <Sparkles className="h-3.5 w-3.5" />
            Live Preview · Real AI
          </div>
          <h2 className="mx-auto max-w-3xl font-serif text-4xl leading-[1.05] tracking-tight text-[#2C3E50] sm:text-5xl">
            See it before you commit.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[#2C3E50]/70">
            Upload any home photo. Our pipeline calls Gemini's image model to generate a real watercolor
            in seconds, drops it into the chosen frame, and typesets the address — exactly as it will print.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          {/* Preview canvas */}
          <div className="order-2 lg:order-1">
            <div
              className="rounded-sm bg-stone-100 p-8 sm:p-12 lg:p-16"
              style={{ backgroundImage: 'radial-gradient(circle at 50% 0%, rgba(255,255,255,0.6), transparent 70%)' }}
            >
              <div
                className="mx-auto aspect-[4/5] max-w-[440px] shadow-2xl transition-all duration-500"
                style={{ backgroundColor: frameColor, padding: '5%' }}
              >
                <div
                  className="h-full w-full transition-colors duration-300"
                  style={{ backgroundColor: matColor, padding: '12% 12% 5% 12%' }}
                >
                  {loading ? (
                    <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-stone-200/60">
                      {originalPreview && (
                        <img
                          src={originalPreview}
                          alt=""
                          className="absolute inset-0 h-full w-full object-cover opacity-40 blur-[2px]"
                        />
                      )}
                      <div className="relative z-10 flex flex-col items-center text-center">
                        <Loader2 className="h-8 w-8 animate-spin text-[#5C7355]" />
                        <div className="mt-3 text-xs font-medium uppercase tracking-[0.18em] text-[#2C3E50]/70">
                          Painting your home…
                        </div>
                        <div className="mt-1 text-[11px] text-[#2C3E50]/50">~10–20 seconds</div>
                      </div>
                    </div>
                  ) : generated ? (
                    <img src={generated} alt="Watercolor preview" className="aspect-[4/3] w-full object-cover" />
                  ) : (
                    <div
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={handleDrop}
                      onClick={() => inputRef.current?.click()}
                      className="flex aspect-[4/3] w-full cursor-pointer flex-col items-center justify-center bg-stone-200/40 text-center transition hover:bg-stone-200/60"
                    >
                      <Upload className="mb-2 h-7 w-7 text-[#2C3E50]/40" strokeWidth={1.4} />
                      <div className="text-sm font-medium text-[#2C3E50]/70">Drop a photo</div>
                      <div className="mt-0.5 text-xs text-[#2C3E50]/45">or click to browse</div>
                    </div>
                  )}
                  <div
                    className="mt-3 text-center font-serif italic text-[#2C3E50]"
                    style={{ fontSize: 'clamp(10px, 1.6vw, 14px)' }}
                  >
                    {address || 'Your address here'}
                  </div>
                </div>
              </div>

              <div className="mt-6 text-center text-xs uppercase tracking-[0.18em] text-[#2C3E50]/50">
                {size} · {frameOpts.find(f => f.id === frame)!.label} frame · {matOpts.find(m => m.id === mat)!.label} mat
              </div>
            </div>
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              hidden
              onChange={(e) => handleUpload(e.target.files?.[0])}
            />
          </div>

          {/* Controls */}
          <div className="order-1 lg:order-2">
            <div className="space-y-7 rounded-sm border border-stone-200 bg-white p-7">
              <div>
                <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#2C3E50]/60">
                  Photo
                </label>
                <button
                  onClick={() => inputRef.current?.click()}
                  disabled={loading}
                  className="flex w-full items-center justify-between rounded-sm border border-dashed border-stone-300 px-4 py-3 text-sm transition hover:border-[#2C3E50] disabled:opacity-50"
                >
                  <span className="text-[#2C3E50]/70">
                    {loading ? 'Generating…' : generated ? 'Watercolor ready ✓' : 'Choose a home photo…'}
                  </span>
                  <Upload className="h-4 w-4 text-[#2C3E50]/50" />
                </button>
                {(generated || error) && !loading && (
                  <div className="mt-2 flex flex-wrap gap-3 text-xs">
                    <button onClick={reset} className="text-[#9CAF88] underline-offset-2 hover:underline">
                      Reset & try another
                    </button>
                    {originalPreview && (
                      <button onClick={retry} className="text-[#2C3E50]/70 underline-offset-2 hover:underline">
                        Re-generate
                      </button>
                    )}
                  </div>
                )}
                {error && (
                  <div className="mt-3 flex items-start gap-2 rounded-sm border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                    <AlertCircle className="mt-0.5 h-3.5 w-3.5 flex-none" />
                    <span>{error}</span>
                  </div>
                )}
              </div>

              <div>
                <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#2C3E50]/60">
                  Address text
                </label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full rounded-sm border border-stone-300 bg-white px-3 py-2.5 text-sm text-[#2C3E50] outline-none transition focus:border-[#2C3E50]"
                  placeholder="123 Main St · City, ST"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#2C3E50]/60">
                  Frame
                </label>
                <div className="flex flex-wrap gap-2">
                  {frameOpts.map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setFrame(f.id)}
                      className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs transition ${
                        frame === f.id
                          ? 'border-[#2C3E50] bg-[#2C3E50] text-white'
                          : 'border-stone-300 text-[#2C3E50] hover:border-[#2C3E50]'
                      }`}
                    >
                      <span
                        className="h-3 w-3 rounded-full ring-1 ring-stone-400/50"
                        style={{ backgroundColor: f.color }}
                      />
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#2C3E50]/60">
                  Mat
                </label>
                <div className="flex flex-wrap gap-2">
                  {matOpts.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => setMat(m.id)}
                      className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs transition ${
                        mat === m.id
                          ? 'border-[#2C3E50] bg-[#2C3E50] text-white'
                          : 'border-stone-300 text-[#2C3E50] hover:border-[#2C3E50]'
                      }`}
                    >
                      <span
                        className="h-3 w-3 rounded-full ring-1 ring-stone-400/50"
                        style={{ backgroundColor: m.color }}
                      />
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#2C3E50]/60">
                  Size
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {['8x10', '11x14', '16x20', '20x24'].map((s) => (
                    <button
                      key={s}
                      onClick={() => setSize(s)}
                      className={`rounded-sm border px-2 py-2 text-xs font-medium transition ${
                        size === s
                          ? 'border-[#2C3E50] bg-[#2C3E50] text-white'
                          : 'border-stone-300 text-[#2C3E50] hover:border-[#2C3E50]'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 border-t border-stone-200 pt-5">
                <button
                  disabled={!generated}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#2C3E50] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#1a2733] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Add to cart · $129
                </button>
                <button
                  onClick={downloadProof}
                  disabled={!generated}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#2C3E50]/30 px-5 py-3 text-sm font-medium text-[#2C3E50] transition hover:border-[#2C3E50] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Download className="h-4 w-4" />
                  Proof
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Configurator;
