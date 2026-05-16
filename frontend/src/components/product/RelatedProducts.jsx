import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ProductCard } from '@/components/catalog/ProductCard';
import { fetchRelatedProducts } from '@/lib/api';

export const RelatedProducts = ({ slug }) => {
  const [items, setItems] = useState([]);
  useEffect(() => {
    let mounted = true;
    fetchRelatedProducts(slug, 4).then((d) => mounted && setItems(d)).catch(() => {});
    return () => { mounted = false; };
  }, [slug]);

  if (!items.length) return null;
  return (
    <section data-testid="related-products" className="mt-16">
      <motion.h3
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5 }}
        className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight"
      >
        Productos relacionados
      </motion.h3>
      <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {items.map((p, i) => <ProductCard key={p.slug} product={p} index={i} />)}
      </div>
    </section>
  );
};
