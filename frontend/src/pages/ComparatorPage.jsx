import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { GlassCard } from '@/components/common/GlassCard';
import { fetchComparison } from '@/lib/api';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { MessageCircle } from 'lucide-react';

const ROWS = [
  { key: 'chip', label: 'Chip' },
  { key: 'pantalla', label: 'Pantalla' },
  { key: 'camara', label: 'Cámara' },
  { key: 'bateria', label: 'Batería' },
  { key: 'capacidades', label: 'Capacidades' },
  { key: 'precio_desde', label: 'Precio desde' },
  { key: 'recomendado_para', label: 'Recomendado para' },
];

export default function ComparatorPage() {
  const [models, setModels] = useState([]);
  useEffect(() => {
    fetchComparison().then((d) => setModels(d.models || [])).catch(() => {});
  }, []);

  return (
    <main className="pt-28 sm:pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <span className="inline-block text-xs uppercase tracking-[0.18em] text-[hsl(var(--brand-electric))] font-semibold">Comparador</span>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-white tracking-tight">
            Compará y elegí el <span className="gradient-stroke">iPhone ideal</span>
          </h1>
          <p className="mt-3 text-white/65 max-w-2xl">
            Las especificaciones lado a lado para decidir mejor según tu uso y presupuesto.
          </p>
        </motion.div>

        <GlassCard className="mt-10 overflow-hidden" data-testid="comparator-table-card">
          <ScrollArea className="w-full">
            <table className="w-full min-w-[860px] border-collapse text-sm">
              <thead>
                <tr>
                  <th className="sticky left-0 z-10 bg-[#0F1623] text-left text-xs uppercase tracking-wider text-white/55 font-semibold p-4 border-b border-white/10 w-40">Modelo</th>
                  {models.map((m) => (
                    <th key={m.model} className="text-left p-4 border-b border-white/10 min-w-[180px]">
                      <div className="flex items-center gap-3">
                        <img src={m.image} alt={m.model} className="w-14 h-14 rounded-xl object-cover border border-white/10" />
                        <div>
                          <p className="font-display text-white font-semibold leading-tight">{m.model}</p>
                          <p className="text-xs text-white/55 mt-0.5">{m.precio_desde}</p>
                        </div>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map((r) => (
                  <tr key={r.key} className="hover:bg-white/[0.02]">
                    <td className="sticky left-0 z-10 bg-[#0F1623] text-white/65 text-xs uppercase tracking-wider font-semibold p-4 border-b border-white/10 w-40 align-top">{r.label}</td>
                    {models.map((m) => (
                      <td key={m.model + r.key} className="p-4 border-b border-white/10 align-top text-white/85 font-mono-num">
                        {m[r.key]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        </GlassCard>

        <div className="mt-10 flex flex-col sm:flex-row gap-3 sm:items-center">
          <a
            href={buildWhatsAppUrl('Hola! Quiero asesoramiento para elegir entre varios modelos.')}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="comparator-whatsapp-cta"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[hsl(var(--brand-electric))] text-black font-semibold"
          >
            <MessageCircle className="w-4 h-4" /> Pedir recomendación personalizada
          </a>
        </div>
      </div>
    </main>
  );
}
