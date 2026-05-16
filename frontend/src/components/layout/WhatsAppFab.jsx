import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

export const WhatsAppFab = () => {
  return (
    <a
      data-testid="whatsapp-floating-button"
      href={buildWhatsAppUrl('Hola! Quiero asesoramiento para elegir mi próximo iPhone.')}
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed z-40 bottom-5 right-5 sm:bottom-7 sm:right-7 inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-black shadow-[0_18px_60px_rgba(37,211,102,0.45)] hover:scale-105 transition-transform duration-300"
      aria-label="Hablar por WhatsApp"
    >
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-pulse-glow opacity-60 blur-md -z-10" />
      <MessageCircle className="w-6 h-6" strokeWidth={2.2} />
      <span className="hidden sm:inline-block absolute right-[calc(100%+10px)] whitespace-nowrap rounded-xl bg-black/70 backdrop-blur-md border border-white/10 text-white text-xs px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        WhatsApp
      </span>
    </a>
  );
};
