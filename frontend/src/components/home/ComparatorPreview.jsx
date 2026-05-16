import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Cpu, Camera, BatteryFull, ScanFace } from 'lucide-react';
import { SectionHeader } from '@/components/common/SectionHeader';
import { GlassCard } from '@/components/common/GlassCard';

const preview = [
  {
    title: 'iPhone 15 Pro Max',
    chip: 'A17 Pro', cam: '48MP + Tele 5x', bat: '29 hs', screen: '6.7" ProMotion',
    accent: '#4DB3FF',
  },
  {
    title: 'iPhone 14 Pro Max',
    chip: 'A16 Bionic', cam: '48MP + Tele 3x', bat: '29 hs', screen: '6.7" ProMotion',
    accent: '#C7A6FF',
  },
  {
    title: 'iPhone 13 Pro',
    chip: 'A15 Bionic', cam: '12MP Pro + Tele 3x', bat: '22 hs', screen: '6.1" ProMotion',
    accent: '#6B8AFF',
  },
];

export const ComparatorPreview = () => {
  return (
    <section data-testid="comparator-preview" className="relative py-20 sm:py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          align="center"
          eyebrow="Comparador"
          title={<>Compará y elegí el <span className="gradient-stroke">iPhone ideal</span></>}
          subtitle="Tres modelos más buscados. Mirá sus especificaciones lado a lado."
        />
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {preview.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 }}
            >
              <GlassCard className="p-6 sm:p-7 h-full">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xl font-semibold text-white">{p.title}</h3>
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ background: p.accent, boxShadow: `0 0 12px ${p.accent}` }}
                  />
                </div>
                <ul className="mt-6 space-y-3 text-sm">
                  <li className="flex items-center justify-between text-white/80"><span className="flex items-center gap-2"><Cpu className="w-4 h-4 text-white/55" /> Chip</span><span className="font-mono-num text-white">{p.chip}</span></li>
                  <li className="flex items-center justify-between text-white/80"><span className="flex items-center gap-2"><Camera className="w-4 h-4 text-white/55" /> Cámara</span><span className="font-mono-num text-white">{p.cam}</span></li>
                  <li className="flex items-center justify-between text-white/80"><span className="flex items-center gap-2"><BatteryFull className="w-4 h-4 text-white/55" /> Batería</span><span className="font-mono-num text-white">{p.bat}</span></li>
                  <li className="flex items-center justify-between text-white/80"><span className="flex items-center gap-2"><ScanFace className="w-4 h-4 text-white/55" /> Pantalla</span><span className="font-mono-num text-white">{p.screen}</span></li>
                </ul>
              </GlassCard>
            </motion.div>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <Link
            to="/comparador"
            data-testid="comparator-preview-cta"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[hsl(var(--brand-electric))] text-black font-semibold hover:brightness-110 transition-[filter] duration-200"
          >
            Ir al comparador completo <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
