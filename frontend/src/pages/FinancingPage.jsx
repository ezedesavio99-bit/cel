import React from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Banknote, Landmark, Layers, Bookmark, MessageCircle, Check } from 'lucide-react';
import { GlassCard } from '@/components/common/GlassCard';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

const options = [
  {
    icon: Landmark, title: 'Transferencia bancaria',
    points: ['Confirmación inmediata', 'Cualquier banco', 'Comprobante por WhatsApp'],
  },
  {
    icon: Banknote, title: 'Efectivo',
    points: ['Pago en showroom', 'Asesoramiento personal', 'Sin recargos'],
  },
  {
    icon: CreditCard, title: 'Tarjetas de crédito y débito',
    points: ['Visa, MasterCard, Amex', 'Débito en un pago', 'Procesamiento seguro'],
  },
  {
    icon: Layers, title: 'Cuotas con tarjeta',
    points: ['Hasta 12 cuotas', 'Planes especiales según modelo', 'Te calculamos el plan ideal'],
  },
  {
    icon: Bookmark, title: 'Seña para reservar',
    points: ['Reservá con anticipo', 'Hasta 7 días guardado', 'Pasa a buscarlo cuando quieras'],
  },
];

export default function FinancingPage() {
  return (
    <main className="pt-28 sm:pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <span className="inline-block text-xs uppercase tracking-[0.18em] text-[hsl(var(--brand-electric))] font-semibold">Financiación</span>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-white tracking-tight">
            Financiación simple para que <span className="gradient-stroke">estrenes hoy</span>
          </h1>
          <p className="mt-3 text-white/65 max-w-2xl">
            Elegí el medio de pago que mejor te quede. Te asesoramos para que pagues como más te conviene.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {options.map((o, i) => {
            const Icon = o.icon;
            return (
              <motion.div
                key={o.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: i * 0.06 }}
              >
                <GlassCard className="p-6 h-full">
                  <div className="w-12 h-12 rounded-xl bg-white/[0.07] border border-white/10 flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5 text-[hsl(var(--brand-electric))]" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">{o.title}</h3>
                  <ul className="mt-3 space-y-2">
                    {o.points.map((p) => (
                      <li key={p} className="flex items-start gap-2 text-sm text-white/80">
                        <Check className="w-4 h-4 mt-0.5 text-[hsl(var(--brand-electric))]" /> {p}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-12">
          <a
            data-testid="financing-page-cta"
            href={buildWhatsAppUrl('Hola! Quiero consultar opciones de financiación para un iPhone.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[hsl(var(--brand-electric))] text-black font-semibold"
          >
            <MessageCircle className="w-4 h-4" /> Consultar opciones de financiación
          </a>
        </div>
      </div>
    </main>
  );
}
