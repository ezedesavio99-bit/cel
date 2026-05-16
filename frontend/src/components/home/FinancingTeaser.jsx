import React from 'react';
import { Link } from 'react-router-dom';
import { CreditCard, Banknote, Landmark, Layers, Bookmark, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { SectionHeader } from '@/components/common/SectionHeader';
import { GlassCard } from '@/components/common/GlassCard';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

const blocks = [
  { icon: Landmark, title: 'Transferencia', desc: 'Pago directo con confirmación inmediata.' },
  { icon: Banknote, title: 'Efectivo', desc: 'Pago en showroom con asesoramiento personal.' },
  { icon: CreditCard, title: 'Tarjetas', desc: 'Débito y crédito en un pago.' },
  { icon: Layers, title: 'Cuotas', desc: 'Hasta 12 cuotas con tarjeta de crédito.' },
  { icon: Bookmark, title: 'Seña para reservar', desc: 'Reservá con un anticipo y retirá cuando quieras.' },
];

export const FinancingTeaser = () => {
  return (
    <section data-testid="financing-teaser" className="relative py-20 sm:py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Financiación"
          title={<>Financiación simple para que <span className="gradient-stroke">estrenes hoy</span></>}
          subtitle="Elegí el medio de pago que mejor te quede. Sin letra chica."
        />
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {blocks.map((b, i) => {
            const Icon = b.icon;
            return (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: i * 0.06 }}
              >
                <GlassCard className="p-5 h-full">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.07] border border-white/10 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-[hsl(var(--brand-electric))]" />
                  </div>
                  <h3 className="text-white font-semibold text-base">{b.title}</h3>
                  <p className="mt-1.5 text-sm text-white/70 leading-relaxed">{b.desc}</p>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
        <div className="mt-10 flex flex-col sm:flex-row gap-3 sm:items-center">
          <a
            data-testid="financing-whatsapp-cta"
            href={buildWhatsAppUrl('Hola! Quiero consultar opciones de financiación para un iPhone.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[hsl(var(--brand-electric))] text-black font-semibold"
          >
            Consultar opciones de financiación
          </a>
          <Link to="/financiacion" className="text-sm text-white/75 hover:text-white inline-flex items-center gap-1.5">
            Ver detalle completo <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
