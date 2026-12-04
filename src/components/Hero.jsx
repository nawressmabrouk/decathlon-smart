import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Bike,
  Footprints,
  Star,
  Bot,
  ChevronDown,
  Layers,
  Sparkles,
} from 'lucide-react';
import { TiltCard3D, MagneticButton } from './MotionPrimitives';
import { formatPrice, getPrimaryModel, getBestSkuForModel } from '../utils/formatters';

export default function Hero({ products, onOpenProduct, onOpenAI }) {
  const socks = products.find((p) => p.themeKey === 'socks') || products[0];
  const bike = products.find((p) => p.themeKey === 'bike') || products[1];

  const [previewKey, setPreviewKey] = useState('bike');
  const [socksSwatchIdx, setSocksSwatchIdx] = useState(2); // Blanc Ultra default
  const isBike = previewKey === 'bike';
  const activeProduct = isBike ? bike : socks;
  const activeModel = isBike
    ? getPrimaryModel(bike)
    : socks.models?.[socksSwatchIdx] || getPrimaryModel(socks);
  const activeSku = getBestSkuForModel(activeModel);
  const previewImg = activeModel?.images?.[0];

  return (
    <section
      id="experience"
      data-surface="hero"
      className="relative overflow-hidden bg-gradient-to-br from-[#F2F3FD] via-white to-[#E5E7FB] pb-14 pt-6 sm:pb-20 sm:pt-10 lg:min-h-[calc(100svh-76px)] lg:flex lg:items-center"
    >
      {/* Subtle Ambient Action Backdrop on Right Edge */}
      <div
        aria-hidden="true"
        className="non-essential-visual pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 opacity-15 lg:block"
        style={{
          backgroundImage: "url('/images/hero-sports.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          maskImage: 'linear-gradient(to left, rgba(0,0,0,0.9), transparent)',
          WebkitMaskImage: 'linear-gradient(to left, rgba(0,0,0,0.9), transparent)',
        }}
      />
      <div className="hero-grid-bg pointer-events-none absolute inset-0 opacity-75" aria-hidden="true" />
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, 26, 0], y: [0, -18, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="non-essential-visual pointer-events-none absolute -left-20 top-0 h-80 w-80 rounded-full bg-indigo-300/25 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, -24, 0], y: [0, 20, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="non-essential-visual pointer-events-none absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-decathlon-blue/20 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left: Ultra-Minimal Editorial Headline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white/90 px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-decathlon-blue shadow-sm backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-decathlon-blue" />
              <span>DECATHLON SMART · CAMÉLÉON</span>
            </div>

            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.02] tracking-tight text-decathlon-navy sm:text-6xl">
              Every Product Has Its{' '}
              <span className="bg-gradient-to-r from-[#3643BA] to-[#6B77EE] bg-clip-text text-transparent">
                Own Experience.
              </span>
            </h1>

            <p className="mt-4 max-w-md text-base font-medium text-slate-600">
              Visual-first 3D presentation &amp; smart AI tailored to each sport.
            </p>

            {/* Live World Switcher */}
            <div className="mt-7 inline-flex rounded-2xl border border-indigo-200/80 bg-white/90 p-1 shadow-sm backdrop-blur">
              <button
                type="button"
                onClick={() => setPreviewKey('bike')}
                className={`relative inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                  isBike ? 'text-white' : 'text-slate-600 hover:text-decathlon-navy'
                }`}
              >
                {isBike && (
                  <motion.span
                    layoutId="heroModePill"
                    className="absolute inset-0 rounded-xl bg-decathlon-navy"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  />
                )}
                <Bike className="relative z-10 h-4 w-4" />
                <span className="relative z-10">Van Rysel Gravel</span>
              </button>

              <button
                type="button"
                onClick={() => setPreviewKey('socks')}
                className={`relative inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                  !isBike ? 'text-white' : 'text-slate-600 hover:text-decathlon-navy'
                }`}
              >
                {!isBike && (
                  <motion.span
                    layoutId="heroModePill"
                    className="absolute inset-0 rounded-xl bg-decathlon-blue"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  />
                )}
                <Footprints className="relative z-10 h-4 w-4" />
                <span className="relative z-10">Chaussettes RS 100</span>
              </button>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <MagneticButton
                onClick={() => onOpenProduct(activeProduct.id)}
                className="group inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#3643BA] to-[#505EE2] px-6 py-4 text-sm font-bold text-white shadow-glow transition hover:brightness-110"
              >
                <span>Enter Experience</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </MagneticButton>

              <MagneticButton
                onClick={() => onOpenAI?.(activeProduct.id)}
                className="inline-flex items-center gap-2 rounded-2xl border border-indigo-200 bg-white/95 px-5 py-4 text-sm font-bold text-decathlon-navy shadow-sm transition hover:border-decathlon-blue hover:text-decathlon-blue"
              >
                <Bot className="h-4 w-4 text-decathlon-blue" />
                <span>Decathlon AI</span>
              </MagneticButton>

              <a
                href="#products"
                aria-label="Scroll to product cards"
                className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-indigo-200 bg-white/80 text-decathlon-blue transition hover:bg-decathlon-blue hover:text-white"
              >
                <ChevronDown className="h-5 w-5" />
              </a>
            </div>
          </motion.div>

          {/* Right: Giant Floating 3D Product Showcase (7 cols) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <TiltCard3D
              maxTilt={9}
              onClick={() => onOpenProduct(activeProduct.id)}
              data-surface="hero-stage-card"
              className="group relative cursor-pointer overflow-hidden rounded-[2.25rem] border border-white/90 bg-gradient-to-br from-white/95 via-[#F4F5FE]/90 to-[#E5E7FB]/90 p-5 shadow-tech backdrop-blur-xl sm:p-7"
            >
              {/* Minimal Floating Header Pills */}
              <div
                className="relative z-20 flex items-center justify-between gap-2"
                style={{ transform: 'translateZ(26px)' }}
              >
                <span className="inline-flex items-center gap-1.5 rounded-full bg-decathlon-navy px-3.5 py-1.5 font-mono text-[11px] font-bold text-indigo-200">
                  <Layers className="h-3.5 w-3.5 text-indigo-400" />
                  {activeProduct.brand}
                </span>

                <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-extrabold text-decathlon-navy shadow-sm">
                  <Star className="h-3.5 w-3.5 fill-decathlon-blue text-decathlon-blue" />
                  {activeProduct.reviews.notation}
                </span>
              </div>

              {/* Giant Floating Product Visual */}
              <div className="relative my-3 flex aspect-[16/10] items-center justify-center">
                <div
                  aria-hidden="true"
                  className={`non-essential-visual absolute h-56 w-56 rounded-full blur-3xl transition-colors duration-500 ${
                    isBike ? 'bg-indigo-400/25' : 'bg-indigo-400/25'
                  }`}
                />

                <AnimatePresence mode="wait">
                  <motion.img
                    key={previewImg}
                    src={previewImg}
                    alt={activeProduct.name}
                    initial={{ opacity: 0, scale: 0.9, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.94, y: -12 }}
                    transition={{ duration: 0.3 }}
                    style={{ transform: 'translateZ(46px)' }}
                    className="studio-blend animate-float-slow relative z-10 max-h-full max-w-full object-contain drop-shadow-2xl transition-transform duration-500 group-hover:scale-[1.05]"
                  />
                </AnimatePresence>

                {/* Minimal Floating Price Badge */}
                <div
                  style={{ transform: 'translateZ(56px)' }}
                  className="glass-panel absolute bottom-2 right-2 z-20 flex items-center gap-2 rounded-2xl px-4 py-2.5 shadow-md"
                >
                  <span className="font-display text-xl font-extrabold text-decathlon-blue sm:text-2xl">
                    {formatPrice(activeSku?.price)}
                  </span>
                  {activeSku?.discountRate && (
                    <span className="rounded-lg bg-decathlon-blue px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                      -{activeSku.discountRate}%
                    </span>
                  )}
                </div>

                {/* Live Socks Swatch Picker right inside hero stage */}
                {!isBike && (
                  <div
                    onClick={(e) => e.stopPropagation()}
                    style={{ transform: 'translateZ(56px)' }}
                    className="glass-panel absolute bottom-2 left-2 z-20 flex items-center gap-2 rounded-full px-3 py-2 shadow-sm"
                  >
                    {socks.models.map((m, idx) => (
                      <button
                        key={m.modelId}
                        type="button"
                        onClick={() => setSocksSwatchIdx(idx)}
                        aria-label={`Coloris ${m.colorLabel}`}
                        className={`h-5 w-5 rounded-full border-2 transition ${
                          idx === socksSwatchIdx
                            ? 'scale-125 border-decathlon-blue ring-2 ring-decathlon-blue/30'
                            : 'border-white opacity-80 hover:opacity-100'
                        }`}
                        style={{ backgroundColor: m.colorHex }}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Bottom Title + Action */}
              <div
                className="relative z-20 flex items-center justify-between gap-4 border-t border-indigo-200/50 pt-4"
                style={{ transform: 'translateZ(20px)' }}
              >
                <div className="flex items-center gap-3">
                  <span className="font-display text-lg font-extrabold text-decathlon-navy sm:text-xl">
                    {activeProduct.shortTitle}
                  </span>
                  <span className="hidden rounded-full bg-indigo-100 px-3 py-1 font-mono text-[11px] font-bold text-decathlon-blue sm:inline-block">
                    {isBike ? 'SRAM 1×12 · 10,88 kg' : '79% Coton · Lot de 3'}
                  </span>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-decathlon-navy px-4 py-2 text-xs font-bold text-white transition group-hover:bg-decathlon-blue">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Open</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </TiltCard3D>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
