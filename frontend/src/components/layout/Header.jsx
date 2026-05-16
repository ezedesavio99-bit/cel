import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, MessageCircle, X } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { NAV, BUSINESS } from '@/lib/config';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { motion } from 'framer-motion';

export const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header
      data-testid="site-header"
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,backdrop-filter,border-color,box-shadow] duration-300 ${
        scrolled
          ? 'bg-black/55 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.35)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <Link to="/" data-testid="header-brand" className="flex items-center gap-2.5 group">
            <span className="relative inline-flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-white/15 to-white/[0.04] border border-white/15 overflow-hidden">
              <span className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(77,179,255,0.55),transparent_60%)]" />
              <span className="relative font-display text-white text-base font-bold tracking-tight">N</span>
            </span>
            <span className="font-display text-white text-base sm:text-lg font-semibold tracking-tight">
              Nova <span className="text-white/60">iPhone Store</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                data-testid={`nav-link-${item.to.replace('/', '') || 'home'}`}
                className={({ isActive }) =>
                  `px-3.5 py-2 rounded-xl text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-white bg-white/[0.07]'
                      : 'text-white/70 hover:text-white hover:bg-white/[0.04]'
                  }`
                }
                end={item.to === '/'}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-2">
            <a
              data-testid="header-whatsapp-button"
              href={buildWhatsAppUrl('Hola! Quiero asesoramiento para elegir un iPhone.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-[hsl(var(--brand-electric))] text-black hover:brightness-110 transition-[filter,box-shadow] duration-200 hover:shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_18px_60px_rgba(77,179,255,0.25)]"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </a>
          </div>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                data-testid="mobile-menu-open-button"
                variant="ghost"
                size="icon"
                className="lg:hidden text-white hover:bg-white/[0.07] rounded-xl"
              >
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="bg-black/85 backdrop-blur-2xl border-l border-white/10 text-white w-full sm:max-w-sm p-0"
            >
              <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
                <span className="font-display text-lg font-semibold">Menú</span>
                <button
                  onClick={() => setOpen(false)}
                  data-testid="mobile-menu-close-button"
                  className="rounded-xl p-2 hover:bg-white/[0.07] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <motion.nav
                initial="hidden"
                animate="visible"
                variants={{ visible: { transition: { staggerChildren: 0.06, delayChildren: 0.08 } } }}
                className="flex flex-col px-3 py-4"
              >
                {NAV.map((item) => (
                  <motion.div
                    key={item.to}
                    variants={{ hidden: { opacity: 0, x: 16 }, visible: { opacity: 1, x: 0 } }}
                  >
                    <NavLink
                      to={item.to}
                      onClick={() => setOpen(false)}
                      end={item.to === '/'}
                      data-testid={`mobile-nav-link-${item.to.replace('/', '') || 'home'}`}
                      className={({ isActive }) =>
                        `block px-4 py-3.5 rounded-xl text-base font-medium transition-colors ${
                          isActive ? 'text-white bg-white/[0.08]' : 'text-white/80 hover:bg-white/[0.05]'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </motion.div>
                ))}
              </motion.nav>
              <div className="px-6 mt-2">
                <a
                  data-testid="mobile-whatsapp-button"
                  href={buildWhatsAppUrl('Hola! Quiero asesoramiento para elegir un iPhone.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-semibold text-black bg-[hsl(var(--brand-electric))]"
                >
                  <MessageCircle className="w-5 h-5" />
                  Hablar por WhatsApp
                </a>
                <p className="mt-4 text-xs text-white/50 leading-relaxed">
                  {BUSINESS.hours}• {BUSINESS.location}
                </p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};
