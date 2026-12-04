import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bike,
  Footprints,
  Layers,
  Cog,
  Disc,
  Compass,
  PackageCheck,
  Sparkles,
  CheckCircle2,
  ChevronDown,
  FlaskConical,
} from 'lucide-react';
import { AnimatedCounter, ScrollReveal, TiltCard3D } from './MotionPrimitives';

const COMPOSITION_COLORS = [
  'bg-decathlon-blue',
  'bg-indigo-400',
  'bg-indigo-300',
  'bg-decathlon-navy',
];

const BIKE_TABS = [
  { key: 'frame', label: 'Cadre & Fourche', icon: Layers },
  { key: 'drivetrain', label: 'SRAM 1×12', icon: Cog },
  { key: 'brakes', label: 'Freinage & Roues', icon: Disc },
  { key: 'cockpit', label: 'Cockpit & Boîte', icon: Compass },
];

export default function CategoryDeepDive({ product, activeModel, activeSize }) {
  const isBike = product.themeKey === 'bike';
  const [bikeTab, setBikeTab] = useState('frame');
  const [showMoreSpecs, setShowMoreSpecs] = useState(false);

  if (!isBike) {
    const breakdown = product.compositionBreakdown || [];
    const sports = product.sports || [];
    const lifestyleImages = [
      { img: activeModel?.images?.[0], label: 'Lot de 3 paires' },
      { img: activeModel?.images?.[1] || activeModel?.images?.[0], label: 'Tige mi-mollet' },
      { img: activeModel?.images?.[2] || activeModel?.images?.[0], label: 'Pointe renforcée' },
      { img: activeModel?.images?.[3] || activeModel?.images?.[0], label: 'Bouclette amorti' },
    ].filter((x) => x.img);

    return (
      <section data-surface="category-deepdive-socks" className="space-y-6">
        {/* Visual Photo Strip + Composition Graphic */}
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Playful Photo Bento (7 cols) */}
          <ScrollReveal className="grid grid-cols-2 gap-3 lg:col-span-7">
            {lifestyleImages.map((item, idx) => (
              <TiltCard3D
                key={`${item.label}-${idx}`}
                maxTilt={6}
                className="group overflow-hidden rounded-3xl border border-indigo-100 bg-white p-3 shadow-sm"
              >
                <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl bg-[#F4F5FE]">
                  <img
                    src={item.img}
                    alt={item.label}
                    loading="lazy"
                    className="studio-blend h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <span className="mt-2 block text-center font-display text-xs font-extrabold text-decathlon-navy">
                  {item.label}
                </span>
              </TiltCard3D>
            ))}
          </ScrollReveal>

          {/* Visual Composition & Bouclette Stack (5 cols) */}
          <ScrollReveal delay={0.08} className="flex flex-col justify-between gap-4 lg:col-span-5">
            <div className="rounded-[2rem] border border-indigo-100 bg-white p-6 shadow-card">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-decathlon-blue">
                  <Footprints className="h-4 w-4" />
                  FIBRES
                </span>
                <span className="font-mono text-xs font-bold text-slate-400">{product.weight}</span>
              </div>

              <div className="mt-4 flex h-4 w-full overflow-hidden rounded-full bg-slate-100 p-0.5">
                {breakdown.map((item, idx) => (
                  <motion.div
                    key={item.material}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.percentage}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: idx * 0.08 }}
                    className={`${COMPOSITION_COLORS[idx % COMPOSITION_COLORS.length]} h-full first:rounded-l-full last:rounded-r-full`}
                  />
                ))}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5">
                {breakdown.map((item, idx) => (
                  <div
                    key={item.material}
                    className="flex items-center gap-2.5 rounded-2xl bg-[#F7F8FE] p-3"
                  >
                    <span
                      className={`h-3 w-3 shrink-0 rounded-full ${
                        COMPOSITION_COLORS[idx % COMPOSITION_COLORS.length]
                      }`}
                    />
                    <div>
                      <span className="block font-display text-base font-extrabold text-decathlon-navy">
                        {item.percentage}%
                      </span>
                      <span className="text-[11px] font-bold text-slate-500">{item.material}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bouclette Visual Badges */}
            <div className="rounded-[2rem] bg-gradient-to-br from-[#3643BA] to-[#192171] p-5 text-white shadow-tech">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase text-indigo-100">
                  <Sparkles className="h-3.5 w-3.5" />
                  ZONES BOUCLETTE
                </span>
                <button
                  type="button"
                  onClick={() => setShowMoreSpecs((v) => !v)}
                  className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold text-white hover:bg-white/25"
                >
                  <span>{showMoreSpecs ? 'Moins' : 'Discover more'}</span>
                  <ChevronDown className={`h-3 w-3 transition-transform ${showMoreSpecs ? 'rotate-180' : ''}`} />
                </button>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2">
                {['Talon', 'Orteils', 'Plante'].map((zone) => (
                  <div
                    key={zone}
                    className="rounded-2xl border border-white/20 bg-white/10 py-3 text-center backdrop-blur"
                  >
                    <CheckCircle2 className="mx-auto h-4 w-4 text-indigo-200" />
                    <span className="mt-1 block text-xs font-extrabold">{zone}</span>
                  </div>
                ))}
              </div>

              {showMoreSpecs && (
                <div className="mt-4 space-y-2 border-t border-white/15 pt-3 text-xs text-indigo-100">
                  {product.productBenefits.map((b) => (
                    <div key={b.productBenefitId}>
                      <strong className="capitalize text-white">{b.productBenefitLabel} :</strong>{' '}
                      {b.productBenefitValue}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </ScrollReveal>
        </div>

        {/* 9 Sports Icon Pill Strip */}
        <ScrollReveal className="flex flex-wrap items-center justify-between gap-2 rounded-3xl border border-indigo-100 bg-white px-5 py-4 shadow-sm">
          <span className="font-mono text-xs font-bold uppercase text-decathlon-blue">
            {sports.length} Sports
          </span>
          <div className="flex flex-wrap gap-1.5">
            {sports.map((sport) => (
              <span
                key={sport}
                className="rounded-full bg-[#F4F5FE] px-3 py-1 text-xs font-bold text-decathlon-navy"
              >
                {sport}
              </span>
            ))}
          </div>
        </ScrollReveal>
      </section>
    );
  }

  // =========================================================================
  // BIKE MODE: FULL-BLEED VISUAL STORY + MACRO CLOSE-UPS + DISCOVER MORE
  // =========================================================================
  const activeSpecGroup = product.technicalSpecs?.[bikeTab];
  const activeGeo = product.sizeGeometryMatrix?.find((g) => g.size === activeSize);
  const heroActionImg = product.models?.[0]?.images?.[2];

  const statCounters = [
    { label: 'Vitesses SRAM', value: 12, decimals: 0, suffix: '×' },
    { label: 'Disques', value: 160, decimals: 0, suffix: ' mm' },
    { label: 'Pneus Max', value: 50, decimals: 0, suffix: ' mm' },
    {
      label: `Poids (${activeSize || 'M'})`,
      value: activeGeo?.weightKg || 10.88,
      decimals: 2,
      suffix: ' kg',
    },
  ];

  const macroCards = [
    { img: product.models?.[0]?.images?.[6], title: 'SRAM Apex 1×12', tag: '40T · 11-44T' },
    { img: product.models?.[0]?.images?.[7], title: 'Cockpit Flare 16°', tag: 'Reach 70 mm' },
    { img: product.models?.[0]?.images?.[8], title: 'Fourche Carbone', tag: '3 Inserts · 160 mm' },
    { img: product.models?.[0]?.images?.[9], title: 'Tige Flex 27,2', tag: 'Confort 30°' },
    { img: product.models?.[0]?.images?.[10], title: 'Cadre Alu 6061', tag: '1870 g (M)' },
  ].filter((c) => c.img);

  return (
    <section data-surface="category-deepdive-bike" className="space-y-6">
      {/* Full-Width Scenic Gravel Banner with Floating Stat Cards */}
      <ScrollReveal className="relative overflow-hidden rounded-[2.25rem] bg-decathlon-navy shadow-tech">
        {heroActionImg && (
          <img
            src={heroActionImg}
            alt="Van Rysel GRVL AF en action gravel"
            loading="lazy"
            className="h-72 w-full object-cover opacity-80 sm:h-96"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E1234] via-[#0E1234]/35 to-transparent" />

        <div className="relative z-10 -mt-20 grid gap-3 px-4 pb-6 sm:grid-cols-2 sm:px-7 lg:grid-cols-4">
          {statCounters.map((stat) => (
            <div
              key={stat.label}
              className="glass-dark rounded-2xl p-4 text-white shadow-lg"
            >
              <span className="block font-mono text-[11px] font-bold uppercase text-indigo-300">
                {stat.label}
              </span>
              <span className="mt-1 block font-display text-3xl font-extrabold">
                <AnimatedCounter value={stat.value} decimals={stat.decimals} suffix={stat.suffix} />
              </span>
            </div>
          ))}
        </div>
      </ScrollReveal>

      {/* Visual Macro Hardware Strip */}
      <div className="no-scrollbar flex snap-x gap-4 overflow-x-auto pb-1">
        {macroCards.map((card) => (
          <motion.div
            key={card.title}
            whileHover={{ y: -4 }}
            className="w-56 shrink-0 snap-start overflow-hidden rounded-3xl border border-indigo-100 bg-white p-3 shadow-sm sm:w-60"
          >
            <div className="aspect-square overflow-hidden rounded-2xl bg-[#F4F5FE]">
              <img
                src={card.img}
                alt={card.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
            <div className="mt-3 px-1">
              <span className="block font-mono text-[10px] font-bold uppercase text-decathlon-blue">
                {card.tag}
              </span>
              <h3 className="font-display text-sm font-extrabold text-decathlon-navy">
                {card.title}
              </h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Expandable "Discover more" Full Engineering Sheet */}
      <div className="rounded-[2rem] border border-indigo-100 bg-white p-5 shadow-card sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Bike className="h-5 w-5 text-decathlon-blue" />
            <span className="font-display text-lg font-extrabold text-decathlon-navy">
              Fiche Technique &amp; Contenu Boîte
            </span>
            <span className="hidden rounded-full bg-indigo-50 px-3 py-0.5 font-mono text-[11px] font-bold text-decathlon-blue sm:inline-flex items-center gap-1">
              <FlaskConical className="h-3 w-3" />
              ISO 4210
            </span>
          </div>

          <button
            type="button"
            onClick={() => setShowMoreSpecs((v) => !v)}
            aria-expanded={showMoreSpecs}
            className="inline-flex items-center gap-1.5 rounded-xl bg-decathlon-navy px-4 py-2 text-xs font-bold text-white transition hover:bg-decathlon-blue"
          >
            <span>{showMoreSpecs ? 'Réduire' : 'Discover more'}</span>
            <ChevronDown className={`h-4 w-4 transition-transform ${showMoreSpecs ? 'rotate-180' : ''}`} />
          </button>
        </div>

        <AnimatePresence>
          {showMoreSpecs && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="no-scrollbar mt-5 flex gap-2 overflow-x-auto pb-2" role="tablist">
                {BIKE_TABS.map(({ key, label, icon: Icon }) => {
                  const selected = bikeTab === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setBikeTab(key)}
                      className={`inline-flex shrink-0 items-center gap-2 rounded-2xl px-4 py-2 text-xs font-bold transition ${
                        selected
                          ? 'bg-decathlon-navy text-white'
                          : 'border border-indigo-100 bg-[#F4F5FE] text-decathlon-navy'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 text-indigo-400" />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>

              {activeSpecGroup && (
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {activeSpecGroup.items.map((item) => (
                    <div key={item.label} className="rounded-2xl bg-[#F7F8FE] p-3.5">
                      <span className="block font-mono text-[10px] font-bold uppercase text-decathlon-blue">
                        {item.label}
                      </span>
                      <span className="mt-1 block text-xs font-bold text-decathlon-navy">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-indigo-100 pt-4">
                <PackageCheck className="h-4 w-4 text-decathlon-blue" />
                {[
                  'Pédales plates',
                  '2 cales frein',
                  'Sonnette',
                  'Éclairages AV/AR',
                  'Clé dynamométrique',
                  'Graisse',
                ].map((boxItem) => (
                  <span
                    key={boxItem}
                    className="rounded-full bg-indigo-50 px-3 py-1 text-[11px] font-bold text-decathlon-navy"
                  >
                    {boxItem}
                  </span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
