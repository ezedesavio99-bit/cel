import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Clock, MapPin, Instagram, Mail } from 'lucide-react';
import { GlassCard } from '@/components/common/GlassCard';
import { BUSINESS } from '@/lib/config';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

export default function ContactPage() {
  return (
    <main className="pt-28 sm:pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <span className="inline-block text-xs uppercase tracking-[0.18em] text-[hsl(var(--brand-electric))] font-semibold">Contacto</span>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-white tracking-tight">
            Encontrá tu próximo <span className="gradient-stroke">iPhone</span>
          </h1>
          <p className="mt-3 text-white/65 max-w-2xl">
            Escribinos y recibí asesoramiento personalizado en minutos. Te ayudamos a elegir el modelo correcto.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          <GlassCard className="p-6 sm:p-10 relative overflow-hidden">
            <div className="absolute -top-32 -right-32 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(77,179,255,0.25),transparent_60%)] blur-2xl pointer-events-none" />
            <h2 className="font-display text-2xl font-semibold text-white">Hablemos por WhatsApp</h2>
            <p className="mt-2 text-white/70">Respuesta rápida en horario comercial. Disponibilidad confirmada en el momento.</p>
            <a
              data-testid="contact-page-whatsapp"
              href={buildWhatsAppUrl('Hola! Quiero asesoramiento para elegir mi próximo iPhone.')}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[hsl(var(--brand-electric))] text-black font-semibold"
            >
              <MessageCircle className="w-5 h-5" /> Hablar por WhatsApp
            </a>
            <p className="mt-4 text-sm text-white/60">{BUSINESS.whatsappDisplay}</p>
          </GlassCard>

          <div className="space-y-4">
            <div className="flex items-start gap-3 p-5 rounded-2xl glass">
              <Clock className="w-5 h-5 mt-0.5 text-[hsl(var(--brand-electric))]" />
              <div>
                <p className="text-white text-sm font-semibold">Horario de atención</p>
                <p className="text-white/70 text-sm">{BUSINESS.hours}</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-5 rounded-2xl glass">
              <MapPin className="w-5 h-5 mt-0.5 text-[hsl(var(--brand-electric))]" />
              <div>
                <p className="text-white text-sm font-semibold">Showroom</p>
                <p className="text-white/70 text-sm">{BUSINESS.location}</p>
                <p className="text-white/55 text-xs mt-1">Atención con turno previo coordinado por WhatsApp.</p>
              </div>
            </div>
            <a href={BUSINESS.instagramUrl} target="_blank" rel="noreferrer" className="flex items-start gap-3 p-5 rounded-2xl glass hover:bg-white/[0.06] transition-colors">
              <Instagram className="w-5 h-5 mt-0.5 text-[hsl(var(--brand-electric))]" />
              <div>
                <p className="text-white text-sm font-semibold">Instagram</p>
                <p className="text-white/70 text-sm">{BUSINESS.instagram}</p>
              </div>
            </a>
            <a href={`mailto:${BUSINESS.email}`} className="flex items-start gap-3 p-5 rounded-2xl glass hover:bg-white/[0.06] transition-colors">
              <Mail className="w-5 h-5 mt-0.5 text-[hsl(var(--brand-electric))]" />
              <div>
                <p className="text-white text-sm font-semibold">Email</p>
                <p className="text-white/70 text-sm">{BUSINESS.email}</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
