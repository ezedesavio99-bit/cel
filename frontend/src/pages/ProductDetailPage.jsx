import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, MessageCircle, ShieldCheck, BadgeCheck, BatteryCharging, Smartphone, ChevronRight } from 'lucide-react';
import { fetchProductBySlug, formatUSD } from '@/lib/api';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { GlassCard } from '@/components/common/GlassCard';
import { ProductGallery } from '@/components/product/ProductGallery';
import { RelatedProducts } from '@/components/product/RelatedProducts';
import { productWhatsAppUrl, buildWhatsAppUrl } from '@/lib/whatsapp';

const PRODUCT_FAQS = (p) => ([
  { q: '¿Puedo reservar este equipo?', a: 'Sí. Podés reservarlo con una seña por WhatsApp y lo guardamos hasta que pases a buscarlo.' },
  { q: '¿Incluye garantía?', a: `Sí, ${p.warranty_months || 6} meses de garantía con respaldo escrito.` },
  { q: '¿Hacen envíos?', a: 'Sí, coordinamos envíos a todo el país. Te confirmamos costo y plazo por WhatsApp.' },
  { q: '¿Puedo pagar en cuotas?', a: 'Sí. Aceptamos cuotas con tarjeta de crédito, transferencia y efectivo.' },
]);

export default function ProductDetailPage() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetchProductBySlug(slug)
      .then(setProduct)
      .catch((e) => setError(e?.response?.status === 404 ? 'not_found' : 'error'))
      .finally(() => setLoading(false));
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [slug]);

  if (loading) {
    return (
      <main className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 glass rounded-3xl aspect-[4/5] animate-pulse" />
          <div className="lg:col-span-5 space-y-4">
            <div className="glass rounded-xl h-8 animate-pulse" />
            <div className="glass rounded-xl h-12 animate-pulse" />
            <div className="glass rounded-xl h-40 animate-pulse" />
          </div>
        </div>
      </main>
    );
  }

  if (error === 'not_found' || !product) {
    return (
      <main className="pt-32 pb-20 max-w-3xl mx-auto px-4 text-center">
        <h1 className="font-display text-3xl text-white">Producto no encontrado</h1>
        <p className="mt-3 text-white/65">El producto que buscabas no está disponible.</p>
        <Link to="/catalogo" className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[hsl(var(--brand-electric))] text-black font-semibold">
          <ArrowLeft className="w-4 h-4" /> Volver al catálogo
        </Link>
      </main>
    );
  }

  const isAvailable = product.availability === 'Disponible';
  const productHighlights = product.highlights || [];
  const specs = product.specs || {};

  return (
    <main className="pt-24 sm:pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center gap-2 text-sm text-white/55" aria-label="breadcrumb">
          <Link to="/" className="hover:text-white/90">Inicio</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/catalogo" className="hover:text-white/90">Catálogo</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-white/80 truncate">{product.model} {product.capacity}</span>
        </nav>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-7">
            <ProductGallery images={product.images} title={`${product.model} ${product.color}`} />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <GlassCard className="p-6 sm:p-8">
              <div className="flex items-center gap-2">
                <Badge className="bg-sky-400/10 text-sky-200 border border-sky-300/20">{product.condition}</Badge>
                <Badge className={`border ${isAvailable ? 'bg-emerald-400/10 text-emerald-200 border-emerald-300/20' : product.availability === 'Reservado' ? 'bg-amber-400/10 text-amber-200 border-amber-300/20' : 'bg-white/10 text-white/65 border-white/15'}`}>
                  {product.availability}
                </Badge>
              </div>
              <h1 data-testid="product-title" className="mt-4 font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight">
                {product.model}
              </h1>
              <p className="mt-1 text-white/65 text-sm">{product.capacity} · {product.color}</p>
              <div className="mt-5 flex items-end gap-3">
                <span data-testid="product-price" className="font-display text-4xl text-white font-semibold font-mono-num">{formatUSD(product.price_usd)}</span>
                {product.price_ars && (
                  <span className="text-white/55 text-sm font-mono-num">÷ {new Intl.NumberFormat('es-AR').format(product.price_ars)} ARS</span>
                )}
              </div>
              <p className="mt-4 text-white/75 text-[15px] leading-relaxed">{product.description}</p>

              <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2 text-white/80"><BatteryCharging className="w-4 h-4 text-[hsl(var(--brand-electric))]" /> Batería {product.battery_health || '—'}%</div>
                <div className="flex items-center gap-2 text-white/80"><ShieldCheck className="w-4 h-4 text-[hsl(var(--brand-electric))]" /> Garantía {product.warranty_months} meses</div>
                <div className="flex items-center gap-2 text-white/80"><BadgeCheck className="w-4 h-4 text-[hsl(var(--brand-electric))]" /> Estado verificado</div>
                <div className="flex items-center gap-2 text-white/80"><Smartphone className="w-4 h-4 text-[hsl(var(--brand-electric))]" /> Apple Original</div>
              </div>

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a
                  data-testid="product-whatsapp-button"
                  href={productWhatsAppUrl(product)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[hsl(var(--brand-electric))] text-black font-semibold hover:brightness-110 transition-[filter]"
                >
                  <MessageCircle className="w-4 h-4" /> Consultar este equipo
                </a>
                <a
                  data-testid="product-reserve-button"
                  href={buildWhatsAppUrl(`Hola! Quiero reservar el ${product.model} ${product.capacity} ${product.color} por seña.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/[0.06] border border-white/15 text-white font-semibold hover:bg-white/[0.10]"
                >
                  Reservar por WhatsApp
                </a>
              </div>
              <Link
                to="/catalogo"
                data-testid="back-to-catalog"
                className="mt-4 inline-flex items-center gap-2 text-sm text-white/70 hover:text-white"
              >
                <ArrowLeft className="w-4 h-4" /> Volver al catálogo
              </Link>
            </GlassCard>

            {productHighlights.length > 0 && (
              <GlassCard className="mt-5 p-6">
                <h3 className="text-white font-display font-semibold text-lg">Beneficios incluidos</h3>
                <ul className="mt-3 space-y-2.5">
                  {productHighlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-white/80">
                      <BadgeCheck className="w-4 h-4 mt-0.5 text-[hsl(var(--brand-electric))] shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            )}
          </motion.div>
        </div>

        <section className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7">
            <Tabs defaultValue="specs">
              <TabsList className="bg-white/[0.04] border border-white/10 rounded-xl">
                <TabsTrigger data-testid="tab-specs" value="specs" className="text-white data-[state=active]:bg-white/[0.10]">Especificaciones</TabsTrigger>
                <TabsTrigger data-testid="tab-condition" value="condition" className="text-white data-[state=active]:bg-white/[0.10]">Condición</TabsTrigger>
                <TabsTrigger data-testid="tab-warranty" value="warranty" className="text-white data-[state=active]:bg-white/[0.10]">Garantía</TabsTrigger>
              </TabsList>
              <TabsContent value="specs" className="mt-4">
                <GlassCard className="p-6">
                  <dl className="divide-y divide-white/10">
                    {[
                      ['Pantalla', specs.pantalla],
                      ['Chip', specs.chip],
                      ['Cámara', specs.camara],
                      ['Batería', specs.bateria],
                      ['Conectividad', specs.conectividad],
                      ['Resistencia', specs.resistencia],
                      ['Peso', specs.peso],
                    ].map(([k, v]) => (
                      <div key={k} className="py-3 flex items-start justify-between gap-4">
                        <dt className="text-sm text-white/55">{k}</dt>
                        <dd className="text-sm text-white text-right font-mono-num">{v || '—'}</dd>
                      </div>
                    ))}
                  </dl>
                </GlassCard>
              </TabsContent>
              <TabsContent value="condition" className="mt-4">
                <GlassCard className="p-6">
                  <p className="text-white/80 text-sm leading-relaxed">
                    Equipo en estado <span className="font-semibold text-white">{product.condition}</span>. {product.condition === 'Nuevo' ? 'Sellado de fábrica con garantía Apple aplicable.' : 'Revisado integralmente, listo para usar.'}
                    {product.battery_health ? ` Salud de batería: ${product.battery_health}%.` : ''}
                  </p>
                </GlassCard>
              </TabsContent>
              <TabsContent value="warranty" className="mt-4">
                <GlassCard className="p-6">
                  <p className="text-white/80 text-sm leading-relaxed">
                    Incluye <span className="font-semibold text-white">{product.warranty_months} meses</span> de garantía escrita Nova. Cubrimos defectos de fabricación y problemas de hardware no derivados de mal uso.
                  </p>
                </GlassCard>
              </TabsContent>
            </Tabs>
          </div>

          <div className="lg:col-span-5">
            <h3 className="font-display text-xl font-semibold text-white">Preguntas frecuentes</h3>
            <div className="mt-3 glass rounded-2xl px-2 sm:px-4">
              <Accordion type="single" collapsible>
                {PRODUCT_FAQS(product).map((f, i) => (
                  <AccordionItem key={f.q} value={`pi-${i}`} className="border-b border-white/10 last:border-0">
                    <AccordionTrigger className="text-left text-white hover:no-underline px-3 py-4 text-sm">{f.q}</AccordionTrigger>
                    <AccordionContent className="px-3 pb-4 text-sm text-white/75">{f.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        <RelatedProducts slug={product.slug} />
      </div>
    </main>
  );
}
