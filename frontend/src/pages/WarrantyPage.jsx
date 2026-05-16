import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Sparkles, MessageSquareHeart, Eye, MessageCircle } from 'lucide-react';
import { GlassCard } from '@/components/common/GlassCard';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

const pillars = [
  { icon: Sparkles, title: 'Revisión técnica', desc: 'Diagnostico completo: pantalla, cámara, batería, sensores, conectividad. Cada equipo se desarma y se revisa.' },
  { icon: ShieldCheck, title: 'Garantía incluida', desc: 'De 6 a 12 meses con respaldo escrito. Cubrimos defectos de hardware no derivados de mal uso.' },
  { icon: MessageSquareHeart, title: 'Atención postventa', desc: 'Te seguimos asistiendo después de la compra. Si algo no funciona, lo resolvemos juntos.' },
  { icon: Eye, title: 'Transparencia', desc: 'Mostramos el estado real con fotos, porcentaje de batería y descripción honesta. Cero sorpresas.' },
];

export default function WarrantyPage() {
  return (
    <main className="pt-28 sm:pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <span className="inline-block text-xs uppercase tracking-[0.18em] text-[hsl(var(--brand-electric))] font-semibold">Garantía y confianza</span>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-white tracking-tight">
            No vendemos solo celulares. <span className="gradient-stroke">Vendemos confianza.</span>
          </h1>
          <p className="mt-3 text-white/65 max-w-2xl">
            Cada equipo pasa por una revisión antes de publicarse. Te asesoramos para que compres el modelo correcto según tu uso, presupuesto y necesidad.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {pillars.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: i * 0.06 }}
              >
                <GlassCard className="p-6 sm:p-7 h-full">
                  <div className="w-12 h-12 rounded-xl bg-white/[0.07] border border-white/10 flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5 text-[hsl(var(--brand-electric))]" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-white">{p.title}</h3>
                  <p className="mt-2 text-white/75 leading-relaxed">{p.desc}</p>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-12">
          <a
            data-testid="warranty-page-cta"
            href={buildWhatsAppUrl('Hola! Quiero conocer detalles de la garantía y revisión técnica.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[hsl(var(--brand-electric))] text-black font-semibold"
          >
            <MessageCircle className="w-4 h-4" /> Hablar con asesor
          </a>
        </div>
      </div>
    </main>
  );
}
