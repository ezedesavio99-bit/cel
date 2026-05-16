import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { SectionHeader } from '@/components/common/SectionHeader';
import { GlassCard } from '@/components/common/GlassCard';

const testimonials = [
  {
    name: 'Martín G.',
    initial: 'M',
    text: 'Me asesoraron y terminé eligiendo un mejor modelo por menos plata. La atención fue impecable.',
    role: 'Cliente Buenos Aires',
  },
  {
    name: 'Rocío P.',
    initial: 'R',
    text: 'El equipo llegó impecable, con garantía y todo lo que prometieron. Sin sorpresas.',
    role: 'Cliente Córdoba',
  },
  {
    name: 'Iván L.',
    initial: 'I',
    text: 'La atención fue rápida, clara y profesional. Cero presión para vender, mucho respeto al cliente.',
    role: 'Cliente Mendoza',
  },
];

export const Testimonials = () => {
  return (
    <section data-testid="testimonials" className="relative py-20 sm:py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          align="center"
          eyebrow="Clientes"
          title="Lo que dicen de Nova"
          subtitle="Una experiencia premium se mide en la atención y en la confianza posventa."
        />
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 }}
            >
              <GlassCard className="p-6 sm:p-7 h-full">
                <div className="flex items-center gap-3">
                  <span className="w-11 h-11 rounded-full bg-gradient-to-br from-[rgba(77,179,255,0.25)] to-[rgba(199,166,255,0.20)] border border-white/10 text-white font-display font-bold flex items-center justify-center">
                    {t.initial}
                  </span>
                  <div>
                    <p className="text-white text-sm font-semibold">{t.name}</p>
                    <p className="text-white/55 text-xs">{t.role}</p>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-0.5">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-[hsl(var(--brand-electric))] text-[hsl(var(--brand-electric))]" />
                  ))}
                </div>
                <p className="mt-3 text-white/80 leading-relaxed text-[15px]">“{t.text}”</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
