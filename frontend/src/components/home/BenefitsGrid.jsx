import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, BadgeCheck, Headphones, Wallet, Truck, BatteryCharging } from 'lucide-react';
import { SectionHeader } from '@/components/common/SectionHeader';
import { GlassCard } from '@/components/common/GlassCard';

const items = [
  { icon: BadgeCheck, title: 'Equipos verificados', desc: 'Cada equipo pasa por una revisión técnica y estética completa.' },
  { icon: ShieldCheck, title: 'Garantía real', desc: 'De 6 a 12 meses con respaldo escrito y soporte directo.' },
  { icon: Headphones, title: 'Atención personalizada', desc: 'Te asesoramos para elegir el modelo correcto según tu uso.' },
  { icon: Wallet, title: 'Financiación flexible', desc: 'Transferencia, efectivo, tarjetas y cuotas disponibles.' },
  { icon: Truck, title: 'Entrega rápida', desc: 'Coordinamos retiro o envío en el día según disponibilidad.' },
  { icon: BatteryCharging, title: 'Stock actualizado', desc: 'Disponibilidad real reflejada en el catálogo cada día.' },
];

export const BenefitsGrid = () => {
  return (
    <section data-testid="benefits-section" className="relative py-20 sm:py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          align="center"
          eyebrow="Por qué Nova"
          title={<>Comprar un iPhone debería ser <span className="gradient-stroke">simple, seguro y profesional</span></>}
          subtitle="Una experiencia premium de principio a fin: del primer mensaje al equipo en tu mano."
        />
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: i * 0.06 }}
              >
                <GlassCard className="p-6 sm:p-7 h-full group" data-testid={`benefit-card-${i}`}>
                  <div className="relative w-12 h-12 rounded-xl bg-white/[0.07] border border-white/10 flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5 text-[hsl(var(--brand-electric))]" />
                    <span className="absolute -inset-1 rounded-2xl bg-[radial-gradient(circle_at_center,rgba(77,179,255,0.20),transparent_60%)] blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm text-white/70 leading-relaxed">{item.desc}</p>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
