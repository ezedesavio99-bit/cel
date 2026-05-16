import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Sparkles, MessageSquareHeart, Eye } from 'lucide-react';
import { GlassCard } from '@/components/common/GlassCard';
import { SectionHeader } from '@/components/common/SectionHeader';

const items = [
  { icon: Sparkles, title: 'Revisión técnica', desc: 'Diagnostico completo: pantalla, cámara, batería, sensores, conectividad.' },
  { icon: ShieldCheck, title: 'Garantía incluida', desc: 'De 6 a 12 meses con respaldo escrito y atención directa.' },
  { icon: MessageSquareHeart, title: 'Atención postventa', desc: 'Te seguimos asistiendo después de la compra.' },
  { icon: Eye, title: 'Transparencia', desc: 'Te mostramos el estado real con fotos y porcentaje de batería.' },
];

export const TrustSection = () => {
  return (
    <section data-testid="trust-section" className="relative py-20 sm:py-24 lg:py-28">
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-[900px] h-[480px] rounded-full bg-[radial-gradient(circle_at_center,rgba(199,166,255,0.08),transparent_60%)] blur-3xl" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          align="center"
          eyebrow="Confianza"
          title={<>No vendemos solo celulares. <span className="gradient-stroke">Vendemos confianza.</span></>}
          subtitle="Cada equipo pasa por una revisión antes de publicarse. Te asesoramos para que compres el modelo correcto según tu uso, presupuesto y necesidad."
        />
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {items.map((it, i) => {
            const Icon = it.icon;
            return (
              <motion.div
                key={it.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: i * 0.06 }}
              >
                <GlassCard className="p-6 h-full">
                  <div className="w-12 h-12 rounded-xl bg-white/[0.07] border border-white/10 flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5 text-[hsl(var(--brand-electric))]" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">{it.title}</h3>
                  <p className="mt-2 text-sm text-white/70 leading-relaxed">{it.desc}</p>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
