import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SectionHeader } from '@/components/common/SectionHeader';
import { ProductCard } from '@/components/catalog/ProductCard';
import { fetchProducts } from '@/lib/api';

export const FeaturedCatalog = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    fetchProducts({ featured: true, limit: 8 })
      .then((data) => mounted && setItems(data))
      .catch(() => {})
      .finally(() => mounted && setLoading(false));
    return () => { mounted = false; };
  }, []);

  return (
    <section data-testid="featured-catalog" className="relative py-20 sm:py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <SectionHeader
            eyebrow="Catálogo destacado"
            title="Modelos seleccionados"
            subtitle="Una curaduria de iPhones con stock disponible: nuevos, usados seleccionados y reacondicionados."
          />
          <Link
            to="/catalogo"
            data-testid="featured-view-all-link"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.06] border border-white/15 text-sm font-semibold text-white hover:bg-white/[0.10] transition-colors"
          >
            Ver todo el catálogo <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {(loading ? Array.from({ length: 8 }) : items).slice(0, 8).map((p, i) => (
            p ? (
              <ProductCard key={p.slug} product={p} index={i} />
            ) : (
              <div key={i} className="glass rounded-2xl h-[360px] animate-pulse" />
            )
          ))}
        </div>
      </div>
    </section>
  );
};
