import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Clock, MapPin, Instagram } from 'lucide-react';
import { GlassCard } from '@/components/common/GlassCard';
import { BUSINESS } from '@/lib/config';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

export const ContactCta = () => {
  return (
    <section data-testid="contact-cta" className="relative py-20 sm:py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <GlassCard className="relative overflow-hidden p-8 sm:p-12 lg:p-16">
            <div className="absolute -top-32 -right-32 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(77,179,255,0.25),transparent_60%)] blur-2xl pointer-events-none" />
            <div className="absolute -bottom-40 -left-40 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(199,166,255,0.20),transparent_60%)] blur-2xl pointer-events-none" />
            <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <span className="inline-block text-xs uppercase tracking-[0.18em] text-[hsl(var(--brand-electric))] font-semibold">Contacto</span>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-white tracking-tight">
                  Encontrá tu próximo <span className="gradient-stroke">iPhone</span>
                </h2>
                <p className="mt-4 text-white/75 leading-relaxed max-w-lg">
                  Escribinos y recibí asesoramiento personalizado en minutos. Te ayudamos a elegir el modelo correcto para tu uso, presupuesto y necesidad.
                </p>
                <a
                  data-testid="contact-whatsapp-cta"
                  href={buildWhatsAppUrl('Hola! Quiero asesoramiento para elegir mi próximo iPhone.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[hsl(var(--brand-electric))] text-black font-semibold hover:brightness-110 transition-[filter,box-shadow] duration-200 hover:shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_18px_60px_rgba(77,179,255,0.32)]"
                >
                  <MessageCircle className="w-5 h-5" />
                  Hablar por WhatsApp
                </a>
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-4 rounded-xl glass">
                  <Clock className="w-5 h-5 mt-0.5 text-[hsl(var(--brand-electric))]" />
                  <div>
                    <p className="text-white text-sm font-semibold">Horario de atención</p>
                    <p className="text-white/70 text-sm">{BUSINESS.hours}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 rounded-xl glass">
                  <MapPin className="w-5 h-5 mt-0.5 text-[hsl(var(--brand-electric))]" />
                  <div>
                    <p className="text-white text-sm font-semibold">Ubicación</p>
                    <p className="text-white/70 text-sm">{BUSINESS.location}</p>
                  </div>
                </div>
                <a
                  href={BUSINESS.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-3 p-4 rounded-xl glass hover:bg-white/[0.06] transition-colors"
                >
                  <Instagram className="w-5 h-5 mt-0.5 text-[hsl(var(--brand-electric))]" />
                  <div>
                    <p className="text-white text-sm font-semibold">Instagram</p>
                    <p className="text-white/70 text-sm">{BUSINESS.instagram}</p>
                  </div>
                </a>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
};
