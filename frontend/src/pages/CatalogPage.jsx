import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { fetchProducts, fetchFilterOptions } from '@/lib/api';
import { ProductCard } from '@/components/catalog/ProductCard';
import { FilterPanel } from '@/components/catalog/FilterPanel';
import { FilterDrawer } from '@/components/catalog/FilterDrawer';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowDownAZ, PackageSearch } from 'lucide-react';

const DEFAULT_FILTERS = {
  model: '', capacity: '', condition: '', color: '', price_range: '', availability: '',
};

export default function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    ...DEFAULT_FILTERS,
    model: searchParams.get('model') || '',
    capacity: searchParams.get('capacity') || '',
    condition: searchParams.get('condition') || '',
    color: searchParams.get('color') || '',
    price_range: searchParams.get('price_range') || '',
    availability: searchParams.get('availability') || '',
  });
  const [q, setQ] = useState(searchParams.get('q') || '');
  const [sort, setSort] = useState(searchParams.get('sort') || 'featured');
  const [products, setProducts] = useState([]);
  const [options, setOptions] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFilterOptions().then(setOptions).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = { ...filters, q, sort };
    fetchProducts(params)
      .then(setProducts)
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));

    const newParams = {};
    Object.entries({ ...filters, q, sort }).forEach(([k, v]) => {
      if (v && v !== 'featured') newParams[k] = v;
    });
    setSearchParams(newParams, { replace: true });
  }, [filters, q, sort, setSearchParams]);

  const handleChange = (key, val) => setFilters((s) => ({ ...s, [key]: val }));
  const handleReset = () => { setFilters(DEFAULT_FILTERS); setQ(''); };
  const activeCount = useMemo(() => Object.values(filters).filter(Boolean).length, [filters]);

  return (
    <main className="pt-28 sm:pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div>
            <span className="inline-block text-xs uppercase tracking-[0.18em] text-[hsl(var(--brand-electric))] font-semibold">Catálogo</span>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-white tracking-tight">
              iPhones disponibles
            </h1>
            <p className="mt-3 text-white/65 max-w-xl">
              Stock actualizado hoy. Filtros premium para encontrar el equipo ideal.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <FilterDrawer
              filters={filters}
              options={options}
              onChange={handleChange}
              onReset={handleReset}
              q={q}
              onSearch={setQ}
              activeCount={activeCount}
            />
            <Select value={sort} onValueChange={setSort}>
              <SelectTrigger data-testid="catalog-sort" className="bg-white/[0.04] border-white/10 hover:bg-white/[0.06] text-white rounded-xl h-11 min-w-[180px]">
                <span className="inline-flex items-center gap-2"><ArrowDownAZ className="w-4 h-4" /><SelectValue placeholder="Ordenar" /></span>
              </SelectTrigger>
              <SelectContent className="bg-[#0F1623] border-white/10 text-white">
                <SelectItem value="featured">Destacados</SelectItem>
                <SelectItem value="price_asc">Precio: menor a mayor</SelectItem>
                <SelectItem value="price_desc">Precio: mayor a menor</SelectItem>
                <SelectItem value="newest">Más nuevos</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-28 glass rounded-2xl p-5">
              <FilterPanel
                filters={filters}
                options={options}
                onChange={handleChange}
                onReset={handleReset}
                q={q}
                onSearch={setQ}
                activeCount={activeCount}
              />
            </div>
          </aside>
          <section className="lg:col-span-9">
            <p data-testid="catalog-results-count" className="text-sm text-white/55 mb-5">
              {loading ? 'Cargando...' : `${products.length} resultado${products.length !== 1 ? 's' : ''}`}
            </p>
            {(!loading && products.length === 0) ? (
              <div className="glass rounded-2xl p-10 text-center">
                <PackageSearch className="w-10 h-10 text-white/40 mx-auto" />
                <p className="mt-4 text-white font-semibold">No encontramos equipos con esos filtros</p>
                <p className="mt-1 text-white/60 text-sm">Probá limpiar los filtros o buscar otro modelo.</p>
                <button
                  onClick={handleReset}
                  className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.06] border border-white/15 text-sm font-semibold text-white hover:bg-white/[0.10]"
                  data-testid="catalog-clear-filters-empty"
                >
                  Limpiar filtros
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {(loading ? Array.from({ length: 8 }) : products).map((p, i) => (
                  p ? <ProductCard key={p.slug} product={p} index={i} /> : <div key={i} className="glass rounded-2xl h-[420px] animate-pulse" />
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
