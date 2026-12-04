import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Bike,
  Footprints,
  Star,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { TiltCard3D, ScrollReveal } from './MotionPrimitives';
import { formatPrice, getPrimaryModel, getBestSkuForModel } from '../utils/formatters';

export default function ProductSelector({ products, onOpenProduct }) {
  const socks = products.find((p) => p.themeKey === 'socks') || products[0];
  const bike = products.find((p) => p.themeKey === 'bike') || products[1];
  const visualReelRef = useRef(null);

  const cards = [
    {
      product: socks,
      tag: 'TEXTILE · LOT DE 3',
      image: socks.models?.[2]?.images?.[0] || getPrimaryModel(socks)?.images?.[0],
      icon: Footprints,
      pills: ['79% Coton', 'Bouclette', '1,33 €/paire'],
      bg: 'from-white via-[#F4F5FE] to-[#E9EBFC]',
    },
    {
      product: bike,
      tag: 'GRAVEL · VAN RYSEL',
      image: getPrimaryModel(bike)?.images?.[0],
      icon: Bike,
      pills: ['SRAM 1×12', '10,88 kg', 'Fourche Carbone'],
      bg: 'from-white via-[#F4F5FE] to-[#E5E7FB]',
    },
  ];

  const visualGallery = [
    { img: bike.models?.[0]?.images?.[2], title: 'Gravel Adventure', productId: bike.id, tag: 'Van Rysel' },
    { img: bike.models?.[0]?.images?.[6], title: 'SRAM Apex 1×12', productId: bike.id, tag: 'Transmission' },
    { img: socks.models?.[1]?.images?.[1], title: 'Confort Coton', productId: socks.id, tag: 'RS 100 Blanc' },
    { img: bike.models?.[0]?.images?.[7], title: 'Cockpit Flare 16°', productId: bike.id, tag: 'Ergonomie' },
    { img: socks.models?.[3]?.images?.[0], title: 'Noir Fumé Lot x3', productId: socks.id, tag: '3,99 €' },
    { img: bike.models?.[0]?.images?.[8], title: 'Fourche Carbone', productId: bike.id, tag: '160 mm Disc' },
  ].filter((x) => x.img);

  return (
    <div id="products" className="bg-white">
      {/* Giant Image-First Product Cards */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <ScrollReveal className="flex items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-decathlon-blue">
              SELECT PRODUCT
            </span>
            <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-decathlon-navy sm:text-5xl">
              Choose Your World
            </h2>
          </div>
          <span className="hidden font-mono text-xs font-bold text-slate-400 sm:inline">
            3D TILT · REAL DATA
          </span>
        </ScrollReveal>

        <div className="mt-8 grid gap-7 lg:grid-cols-2">
          {cards.map(({ product, tag, image, icon: Icon, pills, bg }, idx) => {
            const model = getPrimaryModel(product);
            const sku = getBestSkuForModel(model);
            const isBike = product.themeKey === 'bike';

            return (
              <ScrollReveal key={product.id} delay={idx * 0.08}>
                <TiltCard3D
                  maxTilt={7}
                  onClick={() => onOpenProduct(product.id)}
                  data-surface="selector-card"
                  className={`group cursor-pointer overflow-hidden rounded-[2.25rem] border border-indigo-100 bg-gradient-to-br ${bg} p-6 shadow-card transition-all duration-300 hover:border-decathlon-blue/40 hover:shadow-glow`}
                >
                  {/* Top Micro-Row */}
                  <div
                    className="relative z-20 flex items-center justify-between"
                    style={{ transform: 'translateZ(20px)' }}
                  >
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 font-mono text-[11px] font-bold text-decathlon-blue shadow-sm">
                      <Icon className="h-3.5 w-3.5" />
                      {tag}
                    </span>

                    <div className="flex items-center gap-2">
                      {sku?.discountRate && (
                        <span className="rounded-full bg-decathlon-blue px-2.5 py-1 font-mono text-[11px] font-bold text-white">
                          -{sku.discountRate}%
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1 text-xs font-extrabold text-decathlon-navy shadow-sm">
                        <Star className="h-3.5 w-3.5 fill-decathlon-blue text-decathlon-blue" />
                        {product.reviews.notation}
                      </span>
                    </div>
                  </div>

                  {/* Huge Studio Photography */}
                  <div className="relative my-5 flex aspect-[4/3] items-center justify-center rounded-3xl bg-white/75 p-5 shadow-inner">
                    <div
                      aria-hidden="true"
                      className="non-essential-visual absolute inset-x-12 bottom-3 h-7 rounded-full bg-decathlon-navy/10 blur-xl"
                    />
                    <img
                      src={image}
                      alt={product.name}
                      loading="lazy"
                      style={{ transform: 'translateZ(38px)' }}
                      className="studio-blend relative z-10 max-h-full max-w-full object-contain transition-transform duration-500 group-hover:-translate-y-2 group-hover:scale-[1.06]"
                    />
                  </div>

                  {/* Ultra-Minimal Footer: Name, Price & 3 Icon Pills */}
                  <div className="relative z-20" style={{ transform: 'translateZ(24px)' }}>
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-2xl font-extrabold text-decathlon-navy">
                        {product.shortTitle}
                      </h3>
                      <div className="text-right">
                        <span className="font-display text-2xl font-extrabold text-decathlon-blue">
                          {formatPrice(sku?.price)}
                        </span>
                        {sku?.previousPrice && (
                          <span className="ml-2 text-xs text-slate-400 line-through">
                            {formatPrice(sku.previousPrice)}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {pills.map((p) => (
                          <span
                            key={p}
                            className="rounded-xl border border-indigo-100 bg-white/90 px-2.5 py-1 font-mono text-[11px] font-bold text-decathlon-navy"
                          >
                            {p}
                          </span>
                        ))}
                      </div>

                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-decathlon-navy text-white transition group-hover:w-auto group-hover:gap-2 group-hover:bg-decathlon-blue group-hover:px-4">
                        <span className="hidden text-xs font-bold group-hover:inline">
                          {isBike ? 'Cockpit' : 'Studio'}
                        </span>
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </TiltCard3D>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* Full-Width Interactive Visual Gallery Carousel */}
      <section
        data-surface="visual-reel"
        className="border-y border-indigo-100 bg-gradient-to-b from-[#F4F5FE] to-white py-14"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-decathlon-blue">
              VISUAL GALLERY · LIVE DETAILS
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => visualReelRef.current?.scrollBy({ left: -320, behavior: 'smooth' })}
                aria-label="Défiler à gauche"
                className="rounded-full border border-indigo-200 bg-white p-2 text-decathlon-navy transition hover:bg-decathlon-blue hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => visualReelRef.current?.scrollBy({ left: 320, behavior: 'smooth' })}
                aria-label="Défiler à droite"
                className="rounded-full border border-indigo-200 bg-white p-2 text-decathlon-navy transition hover:bg-decathlon-blue hover:text-white"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            ref={visualReelRef}
            className="no-scrollbar mt-6 flex snap-x gap-4 overflow-x-auto pb-2"
          >
            {visualGallery.map((item) => (
              <motion.button
                key={item.title}
                type="button"
                whileHover={{ y: -5 }}
                onClick={() => onOpenProduct(item.productId)}
                className="group relative h-64 w-64 shrink-0 snap-start overflow-hidden rounded-3xl border border-indigo-100 bg-white text-left shadow-sm transition-shadow hover:shadow-card sm:w-72"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E1234]/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                  <div>
                    <span className="block font-mono text-[10px] font-bold uppercase text-indigo-300">
                      {item.tag}
                    </span>
                    <span className="font-display text-base font-extrabold">{item.title}</span>
                  </div>
                  <ArrowRight className="h-4 w-4 text-indigo-300 transition-transform group-hover:translate-x-1" />
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
