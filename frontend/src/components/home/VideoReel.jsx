import React, { useState } from 'react';
import { Play } from 'lucide-react';
import { motion } from 'framer-motion';
import { SectionHeader } from '@/components/common/SectionHeader';

export const VideoReel = () => {
  const [playing, setPlaying] = useState(false);
  return (
    <section data-testid="video-reel" className="relative py-20 sm:py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          align="center"
          eyebrow="Showroom"
          title={<>Conocé cómo <span className="gradient-stroke">trabajamos</span></>}
          subtitle="Mirá un recorrido por nuestro proceso de revisión, empaque y entrega."
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 relative max-w-5xl mx-auto rounded-3xl overflow-hidden border border-white/10 bg-black"
        >
          <div className="relative aspect-video">
            <img
              src="https://images.unsplash.com/photo-1556656793-08538906a9f8?auto=format&fit=crop&w=1600&q=80"
              alt="Showroom Nova"
              className="absolute inset-0 w-full h-full object-cover opacity-65"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/40" />
            <button
              data-testid="video-play-button"
              onClick={() => setPlaying((s) => !s)}
              className="absolute inset-0 flex flex-col items-center justify-center gap-3 group"
              aria-label="Reproducir video"
            >
              <span className="relative w-20 h-20 rounded-full bg-white/95 text-black flex items-center justify-center shadow-[0_18px_60px_rgba(255,255,255,0.18)] group-hover:scale-105 transition-transform">
                <Play className="w-9 h-9 fill-black ml-1" />
                <span className="absolute inset-0 rounded-full bg-white/40 blur-xl -z-10 animate-pulse-glow" />
              </span>
              <span className="text-white/90 text-sm font-semibold tracking-tight">
                {playing ? 'Reproduciendo demo' : 'Reproducir video demo'}
              </span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
