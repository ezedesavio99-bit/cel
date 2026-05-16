import React from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { SectionHeader } from '@/components/common/SectionHeader';

const faqs = [
  { q: '¿Los equipos tienen garantía?', a: 'Sí. Todos nuestros equipos incluyen garantía escrita de 6 a 12 meses, dependiendo del estado y modelo.' },
  { q: '¿Puedo reservar un equipo?', a: 'Sí. Podés reservar cualquier equipo con una seña y lo dejamos guardado hasta que pasés a buscarlo.' },
  { q: '¿Hacen envíos?', a: 'Hacemos envíos en CABA y al interior con seguimiento. Coordinamos cada caso por WhatsApp.' },
  { q: '¿Puedo pagar en cuotas?', a: 'Sí. Aceptamos tarjeta de crédito con cuotas, transferencia y efectivo. También trabajamos con planes especiales.' },
  { q: '¿Los equipos usados están revisados?', a: 'Cada equipo pasa por una revisión técnica completa antes de publicarse: pantalla, cámara, batería, sensores y software.' },
  { q: '¿Puedo entregar mi iPhone como parte de pago?', a: 'Sí. Tomamos tu iPhone como parte de pago. Lo cotizamos en el momento según modelo, estado y batería.' },
];

export const FaqSection = () => {
  return (
    <section data-testid="faq-section" className="relative py-20 sm:py-24 lg:py-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          align="center"
          eyebrow="Preguntas frecuentes"
          title="Resolvemos tus dudas"
          subtitle="Todo lo que necesitás saber antes de elegir tu próximo iPhone con nosotros."
        />
        <div className="mt-10 glass rounded-2xl px-2 sm:px-4">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem key={f.q} value={`item-${i}`} className="border-b border-white/10 last:border-0">
                <AccordionTrigger data-testid={`faq-trigger-${i}`} className="text-left text-white hover:no-underline px-3 py-5 text-base">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="px-3 pb-5 text-sm text-white/75 leading-relaxed">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};
