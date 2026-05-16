import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Mail, MapPin, Clock } from 'lucide-react';
import { NAV, BUSINESS } from '@/lib/config';

export const Footer = () => {
  return (
    <footer data-testid="site-footer" className="relative mt-24 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="sm:col-span-2">
            <Link to="/" className="flex items-center gap-2.5">
              <span className="relative inline-flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-white/15 to-white/[0.04] border border-white/15">
                <span className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(77,179,255,0.55),transparent_60%)] rounded-xl" />
                <span className="relative font-display text-white text-base font-bold">N</span>
              </span>
              <span className="font-display text-white text-lg font-semibold tracking-tight">
                Nova <span className="text-white/60">iPhone Store</span>
              </span>
            </Link>
            <p className="mt-4 text-sm text-white/65 leading-relaxed max-w-md">
              Comprar un iPhone debería ser simple, seguro y profesional. Equipos verificados, garantía incluida y asesoramiento personalizado.
            </p>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.18em] text-white/45 font-semibold">Navegación</h4>
            <ul className="mt-4 space-y-2.5">
              {NAV.map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="text-sm text-white/75 hover:text-white transition-colors">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.18em] text-white/45 font-semibold">Contacto</h4>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2.5"><MapPin className="w-4 h-4 mt-0.5 text-white/55 shrink-0" /> <span>{BUSINESS.location}</span></li>
              <li className="flex items-start gap-2.5"><Clock className="w-4 h-4 mt-0.5 text-white/55 shrink-0" /> <span>{BUSINESS.hours}</span></li>
              <li className="flex items-start gap-2.5"><Mail className="w-4 h-4 mt-0.5 text-white/55 shrink-0" /> <span>{BUSINESS.email}</span></li>
              <li className="flex items-start gap-2.5">
                <Instagram className="w-4 h-4 mt-0.5 text-white/55 shrink-0" />
                <a href={BUSINESS.instagramUrl} target="_blank" rel="noreferrer" className="hover:text-white">{BUSINESS.instagram}</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/45">© {new Date().getFullYear()} Nova iPhone Store — Demo comercial. Todos los nombres y marcas pertenecen a sus respectivos dueños.</p>
          <p className="text-xs text-white/45">Hecho con detalle premium.</p>
        </div>
      </div>
    </footer>
  );
};
