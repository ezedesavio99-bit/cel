import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';

export const ProductGallery = ({ images = [], title = '' }) => {
  const safe = images.length ? images : ['https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=1200&q=80'];
  const [idx, setIdx] = useState(0);
  const next = () => setIdx((i) => (i + 1) % safe.length);
  const prev = () => setIdx((i) => (i - 1 + safe.length) % safe.length);

  return (
    <div data-testid="product-gallery" className="relative">
      <div className="relative aspect-[4/5] rounded-3xl overflow-hidden glass-strong">
        <AnimatePresence mode="wait">
          <motion.img
            key={idx}
            src={safe[idx]}
            alt={title}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 w-full h-full object-cover"
            onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=1200&q=80'; }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/40 via-transparent to-black/10" />
        {safe.length > 1 && (
          <>
            <button data-testid="gallery-prev" onClick={prev} className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:bg-white/15">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button data-testid="gallery-next" onClick={next} className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:bg-white/15">
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
        <Dialog>
          <DialogTrigger asChild>
            <button data-testid="gallery-zoom" className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass text-xs text-white">
              <ZoomIn className="w-3.5 h-3.5" /> Ampliar
            </button>
          </DialogTrigger>
          <DialogContent className="bg-black border-white/10 max-w-4xl">
            <img src={safe[idx]} alt={title} className="w-full h-auto rounded-xl" />
          </DialogContent>
        </Dialog>
      </div>
      {safe.length > 1 && (
        <div className="mt-4 grid grid-cols-4 sm:grid-cols-6 gap-2">
          {safe.map((src, i) => (
            <button
              key={src + i}
              onClick={() => setIdx(i)}
              data-testid={`gallery-thumb-${i}`}
              className={`relative aspect-square rounded-xl overflow-hidden border transition-colors ${i === idx ? 'border-[hsl(var(--brand-electric))]' : 'border-white/10 hover:border-white/25'}`}
            >
              <img src={src} alt={`thumb-${i}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
