import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { GlassCard } from '@/components/common/GlassCard';
import { formatUSD } from '@/lib/api';
import { productWhatsAppUrl } from '@/lib/whatsapp';

const availabilityBadge = (a) => {
  if (a === 'Disponible') return { label: 'Disponible', className: 'bg-emerald-400/10 text-emerald-200 border-emerald-300/20' };
  if (a === 'Reservado') return { label: 'Reservado', className: 'bg-amber-400/10 text-amber-200 border-amber-300/20' };
  return { label: 'Vendido', className: 'bg-white/10 text-white/65 border-white/15' };
};

const conditionBadge = (c) => {
  if (c === 'Nuevo') return 'bg-sky-400/10 text-sky-200 border-sky-300/20';
  if (c === 'Reacondicionado') return 'bg-violet-400/10 text-violet-200 border-violet-300/20';
  return 'bg-white/10 text-white/80 border-white/15';
};

export const ProductCard = ({ product, index = 0 }) => {
  if (!product) return null;
  const av = availabilityBadge(product.availability);
  const sold = product.availability === 'Vendido';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: (index % 8) * 0.04 }}
      data-testid={`product-card-${product.slug}`}
      className="h-full"
    >
      <GlassCard className="h-full flex flex-col group">
        <Link
          to={`/producto/${product.slug}`}
          className="block relative aspect-[4/5] overflow-hidden rounded-t-2xl"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] to-transparent" />
          <img
            src={product.images?.[0]}
            alt={`${product.model} ${product.color}`}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=1200&q=80'; }}
          />
          {sold && (
            <div className="absolute inset-0 bg-black/55 flex items-center justify-center backdrop-blur-[1px]">
              <span className="px-3 py-1.5 rounded-full bg-white/15 border border-white/20 text-white text-xs font-semibold">Vendido</span>
            </div>
          )}
          <div className="absolute top-3 left-3 flex items-center gap-2">
            <Badge className={`text-[10px] tracking-wide font-semibold border ${conditionBadge(product.condition)}`}>
              {product.condition}
            </Badge>
          </div>
          <div className="absolute top-3 right-3">
            <Badge className={`text-[10px] tracking-wide font-semibold border ${av.className}`}>
              {av.label}
            </Badge>
          </div>
        </Link>
        <div className="flex flex-col flex-1 p-4 sm:p-5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-display text-base sm:text-lg font-semibold text-white leading-tight">
                {product.model}
              </h3>
              <p className="text-xs text-white/60 mt-0.5">{product.capacity} · {product.color}</p>
            </div>
            <span
              className="w-4 h-4 rounded-full border border-white/20 shrink-0 shadow-[inset_0_0_8px_rgba(255,255,255,0.10)]"
              style={{ background: product.color_hex || '#1F2937' }}
              aria-label={product.color}
            />
          </div>
          <div className="mt-3 flex items-center gap-3 text-[11px] text-white/60">
            {typeof product.battery_health === 'number' && (
              <span data-testid={`battery-${product.slug}`}>Batería {product.battery_health}%</span>
            )}
            {product.warranty_months ? (
              <span>Garantía {product.warranty_months}m</span>
            ) : null}
          </div>
          <div className="mt-4 flex items-end justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-wider text-white/50">Precio</p>
              <p className="font-display text-xl sm:text-2xl text-white font-semibold font-mono-num">{formatUSD(product.price_usd)}</p>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <Link
              to={`/producto/${product.slug}`}
              data-testid={`view-detail-${product.slug}`}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-white/[0.06] border border-white/15 text-xs font-semibold text-white hover:bg-white/[0.10] transition-colors"
            >
              Ver detalle <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <a
              data-testid={`whatsapp-${product.slug}`}
              href={productWhatsAppUrl(product)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[hsl(var(--brand-electric))] text-black text-xs font-semibold hover:brightness-110 transition-[filter]"
            >
              <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
            </a>
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
};
