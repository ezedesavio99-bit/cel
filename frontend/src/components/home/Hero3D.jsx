import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, ShieldCheck, BatteryCharging, Truck, Wallet, BadgeCheck } from 'lucide-react';
import { IPhone3DModel } from '@/components/common/Iphone3DModel';
import { ParticlesBg } from '@/components/common/ParticlesBg';
import { StatNumber } from '@/components/common/StatsCounter';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { BUSINESS } from '@/lib/config';

const microCards = [
  { icon: BadgeCheck, label: 'Equipos verificados', side: 'left', top: '8%' },
  { icon: ShieldCheck, label: 'Garantía incluida', side: 'right', top: '14%' },
  { icon: BatteryCharging, label: 'Stock actualizado', side: 'left', top: '52%' },
  { icon: Truck, label: 'Entrega inmediata', side: 'right', top: '62%' },
  { icon: Wallet, label: 'Financiación disponible', side: 'left', top: '82%' },
];

export const Hero3D = () => {
  return (
    <section
      data-testid="home-hero"
      className="relative pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-24 lg:pb-28 overflow-hidden"
    >
      <ParticlesBg density={50} />

      {/* Background glow */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[600px]">
        <div className="absolute left-1/2 top-[10%] -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-[radial-gradient(circle_at_center,rgba(77,179,255,0.18),transparent_55%)]" />
        <div className="absolute left-[70%] top-[40%] w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle_at_center,rgba(199,166,255,0.14),transparent_55%)]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Text */}
          <div className="lg:col-span-6 relative z-10 order-2 lg:order-1">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs font-medium text-white/85"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[hsl(var(--brand-electric))] animate-pulse" />
              Catalogo Nova · Stock actualizado hoy
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
              className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-[1.05] tracking-tight"
            >
              Tu próximo <span className="gradient-stroke">iPhone</span> empieza con una experiencia premium
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
              className="mt-5 text-base sm:text-lg text-white/70 leading-relaxed max-w-xl"
            >
              Explorá modelos seleccionados, equipos verificados, financiación y atención personalizada para elegir el iPhone ideal.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
              className="mt-8 flex flex-col sm:flex-row gap-3"
            >
              <Link
                to="/catalogo"
                data-testid="hero-primary-cta-button"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[hsl(var(--brand-electric))] text-black font-semibold hover:brightness-110 transition-[filter,box-shadow] duration-200 hover:shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_18px_60px_rgba(77,179,255,0.28)]"
              >
                Ver catálogo <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                data-testid="hero-whatsapp-cta-button"
                href={buildWhatsAppUrl('Hola! Quiero consultar opciones de iPhone disponibles.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/[0.06] border border-white/15 text-white font-semibold hover:bg-white/[0.10] transition-colors duration-200"
              >
                <MessageCircle className="w-4 h-4" /> Consultar por WhatsApp
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
              className="mt-10 grid grid-cols-3 gap-4 max-w-md"
            >
              <div data-testid="hero-stat-sold">
                <div className="text-2xl sm:text-3xl text-white"><StatNumber value={BUSINESS.stats.sold} /></div>
                <p className="mt-1 text-xs sm:text-sm text-white/60">Equipos entregados</p>
              </div>
              <div data-testid="hero-stat-rating">
                <div className="text-2xl sm:text-3xl text-white"><StatNumber value={BUSINESS.stats.rating} /></div>
                <p className="mt-1 text-xs sm:text-sm text-white/60">Calificación promedio</p>
              </div>
              <div data-testid="hero-stat-warranty">
                <div className="text-base sm:text-lg font-display font-semibold text-white">6–12 meses</div>
                <p className="mt-1 text-xs sm:text-sm text-white/60">Garantía incluida</p>
              </div>
            </motion.div>
          </div>

          {/* 3D */}
          <div className="lg:col-span-6 relative order-1 lg:order-2">
            <div className="relative mx-auto w-full max-w-[520px] aspect-[4/5] lg:aspect-square">
              {/* Backlight glow */}
              <div className="absolute inset-0 -z-10">
                <div className="absolute inset-12 rounded-[40%] bg-[radial-gradient(circle_at_center,rgba(77,179,255,0.35),transparent_60%)] blur-3xl animate-pulse-glow" />
                <div className="absolute inset-20 rounded-[40%] bg-[radial-gradient(circle_at_center,rgba(199,166,255,0.30),transparent_60%)] blur-3xl" />
              </div>
              <IPhone3DModel height={520} />

              {/* Floating micro cards (hidden on small mobile to avoid overlap) */}
              {microCards.map((card, i) => {
                const Icon = card.icon;
                const isLeft = card.side === 'left';
                return (
                  <motion.div
                    key={card.label}
                    initial={{ opacity: 0, x: isLeft ? -20 : 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.4 + i * 0.08 }}
                    style={{ top: card.top, [isLeft ? 'left' : 'right']: '-2%' }}
                    className="hidden md:flex absolute items-center gap-2.5 glass rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm text-white animate-float"
                  >
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-white/10 border border-white/10">
                      <Icon className="w-4 h-4 text-[hsl(var(--brand-electric))]" />
                    </span>
                    <span className="font-medium">{card.label}</span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
