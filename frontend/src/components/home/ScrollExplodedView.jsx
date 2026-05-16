import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShieldCheck, BatteryCharging, Sparkles, BadgeCheck, Tag, Users } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const benefits = [
  { icon: Sparkles, title: 'Revisión técnica', desc: 'Cada equipo pasa una inspección completa antes de publicarse.' },
  { icon: BatteryCharging, title: 'Estado de batería', desc: 'Te mostramos el porcentaje real de salud de batería.' },
  { icon: BadgeCheck, title: 'Estado estético', desc: 'Clasificación honesta según condición cosmética.' },
  { icon: ShieldCheck, title: 'Garantía real', desc: '6 a 12 meses con respaldo escrito.' },
  { icon: Tag, title: 'Precio transparente', desc: 'Sin sorpresas. Lo que ves es lo que pagás.' },
  { icon: Users, title: 'Asesoramiento', desc: 'Te ayudamos a elegir el modelo ideal para tu uso.' },
];

export const ScrollExplodedView = () => {
  const sectionRef = useRef(null);
  const screenRef = useRef(null);
  const cameraRef = useRef(null);
  const batteryRef = useRef(null);
  const frameLeftRef = useRef(null);
  const frameRightRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=1400',
          pin: true,
          scrub: 0.6,
        },
      });

      tl.to(screenRef.current, { y: -60, z: 80, scale: 1.02, ease: 'power2.out' }, 0)
        .to(cameraRef.current, { y: -120, rotate: 8, x: -20 }, 0.05)
        .to(batteryRef.current, { y: 140, opacity: 1 }, 0.15)
        .to(frameLeftRef.current, { x: -90, rotateY: -22 }, 0.25)
        .to(frameRightRef.current, { x: 90, rotateY: 22 }, 0.25)
        .to(glowRef.current, { opacity: 1, scale: 1.1 }, 0.05)
        // Reassemble
        .to([screenRef.current, cameraRef.current, batteryRef.current, frameLeftRef.current, frameRightRef.current], {
          x: 0, y: 0, scale: 1, rotate: 0, rotateY: 0, opacity: 1, ease: 'power2.inOut',
        }, 0.85);
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      data-testid="scroll-exploded-view"
      className="relative min-h-[100vh] flex items-center overflow-hidden border-y border-white/5"
    >
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] rounded-full bg-[radial-gradient(circle_at_center,rgba(77,179,255,0.12),transparent_60%)]" />
      </div>

      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Text side */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <span className="inline-block text-xs uppercase tracking-[0.18em] text-[hsl(var(--brand-electric))] font-semibold">El proceso</span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-white tracking-tight">
              El proceso detrás de un <span className="gradient-stroke">iPhone confiable</span>
            </h2>
            <p className="mt-4 text-white/70 leading-relaxed max-w-lg">
              Hacé scroll y descubrí cada paso. Antes de salir a venta, cada equipo se desarma, revisa y certifica.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-3">
              {benefits.map((b, i) => {
                const Icon = b.icon;
                return (
                  <motion.div
                    key={b.title}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: i * 0.04 }}
                    className="glass rounded-xl p-3.5"
                  >
                    <div className="flex items-center gap-2 text-white">
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-white/10">
                        <Icon className="w-3.5 h-3.5 text-[hsl(var(--brand-electric))]" />
                      </span>
                      <span className="text-sm font-semibold">{b.title}</span>
                    </div>
                    <p className="mt-1.5 text-xs text-white/65 leading-relaxed">{b.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Exploded visual */}
          <div className="lg:col-span-7 relative order-1 lg:order-2 h-[420px] sm:h-[520px] lg:h-[600px]">
            <div className="absolute inset-0 flex items-center justify-center perspective-[1200px]">
              {/* Glow halo */}
              <div
                ref={glowRef}
                className="absolute w-[440px] h-[440px] rounded-full bg-[radial-gradient(circle_at_center,rgba(77,179,255,0.30),transparent_60%)] blur-2xl opacity-70"
              />

              {/* Frame Left */}
              <div
                ref={frameLeftRef}
                className="absolute w-[140px] sm:w-[180px] h-[280px] sm:h-[360px] rounded-[40px] glass-strong border-white/10"
                style={{ transform: 'translateX(0px)' }}
              />
              {/* Frame Right */}
              <div
                ref={frameRightRef}
                className="absolute w-[140px] sm:w-[180px] h-[280px] sm:h-[360px] rounded-[40px] glass-strong border-white/10"
                style={{ transform: 'translateX(0px)' }}
              />
              {/* Battery card */}
              <div
                ref={batteryRef}
                className="absolute w-[240px] sm:w-[300px] h-[60px] sm:h-[70px] rounded-2xl glass flex items-center gap-3 px-4 opacity-0"
              >
                <BatteryCharging className="w-5 h-5 text-[hsl(var(--brand-electric))]" />
                <div>
                  <div className="text-white text-sm font-semibold">Batería 96%</div>
                  <div className="text-white/55 text-xs">Ciclos verificados</div>
                </div>
              </div>
              {/* Camera card */}
              <div
                ref={cameraRef}
                className="absolute w-[180px] h-[120px] rounded-2xl glass flex items-center justify-center"
              >
                <div className="grid grid-cols-2 gap-3 p-4">
                  {[0, 1, 2, 3].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full bg-black/80 ring-1 ring-white/10" />
                  ))}
                </div>
              </div>
              {/* Screen card */}
              <div
                ref={screenRef}
                className="absolute w-[200px] sm:w-[260px] h-[300px] sm:h-[380px] rounded-[36px] glass-strong border-white/15 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[rgba(77,179,255,0.18)] via-transparent to-[rgba(199,166,255,0.12)]" />
                <div className="absolute top-3 left-1/2 -translate-x-1/2 w-20 h-5 rounded-full bg-black/80" />
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-24 h-1 rounded-full bg-white/30" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
