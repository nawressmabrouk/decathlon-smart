import React, { useState } from 'react';
import {
  Star,
  ShoppingCart,
  Volume2,
  Square,
  Check,
  MapPin,
  FileText,
  Shield,
  Minus,
  Plus,
  Ruler,
  Bot,
  Award,
  ChevronDown,
} from 'lucide-react';
import ProductStage3D from './ProductStage3D';
import { MagneticButton } from './MotionPrimitives';
import { formatPrice } from '../utils/formatters';

export default function ProductHeader({
  product,
  activeModel,
  activeSku,
  quantity,
  onSelectModel,
  onSelectSize,
  onSetQuantity,
  onAddToCart,
  onScrollToSizeGuide,
  onAskAI,
  speech,
  audioSummaryText,
  addedFeedback,
}) {
  const isBike = product.themeKey === 'bike';
  const [showMoreInfo, setShowMoreInfo] = useState(false);
  const skus = activeModel?.skus || [];
  const canOrder = Boolean(
    activeSku?.availableOnline ?? activeSku?.availability ?? activeModel?.sellableOnline
  );
  const packLabel = product.structurationValues?.find(
    (item) => item.structurationTypeLabel === 'conditionnement'
  )?.structurationValueLabel;
  const packCount = Number(packLabel?.match(/\d+/)?.[0]);

  if (!isBike) {
    const pricePerPair = activeSku?.price && packCount ? activeSku.price / packCount : null;

    return (
      <section
        data-surface="product-header-socks"
        className="socks-aura-bg border-b border-indigo-100 bg-gradient-to-b from-[#F4F5FE] via-white to-[#F7F8FE]"
      >
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
          {/* Compact Top Strip */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-indigo-100 bg-white/90 px-4 py-2 text-xs shadow-sm backdrop-blur">
            <div className="flex items-center gap-2 font-bold text-decathlon-navy">
              <span className="rounded-full bg-decathlon-blue px-2.5 py-0.5 text-white">
                {product.brand}
              </span>
              <span className="text-decathlon-blue">{packLabel || 'Lot de 3'}</span>
            </div>

            <div className="flex items-center gap-2">
              {onAskAI && (
                <button
                  type="button"
                  onClick={() => onAskAI()}
                  className="inline-flex items-center gap-1.5 rounded-full bg-decathlon-navy px-3 py-1 text-xs font-bold text-white transition hover:bg-decathlon-blue"
                >
                  <Bot className="h-3.5 w-3.5 text-indigo-300" />
                  <span>AI</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => (speech.isSpeaking ? speech.stop() : speech.speak(audioSummaryText))}
                className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-bold text-decathlon-blue transition hover:bg-decathlon-blue hover:text-white"
              >
                {speech.isSpeaking ? (
                  <>
                    <Square className="h-3 w-3 fill-current" />
                    <span>Stop</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="h-3.5 w-3.5" />
                    <span>Audio</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-12">
            {/* Giant 3D Stage (7 cols) */}
            <div className="lg:col-span-7">
              <ProductStage3D
                product={product}
                activeModel={activeModel}
                activeSize={activeSku?.size}
                onSelectModel={onSelectModel}
                onAskAI={onAskAI}
              />
            </div>

            {/* Minimal Visual Buybox (5 cols) */}
            <div
              data-surface="socks-buybox"
              className="glass-panel rounded-[2rem] border border-indigo-100 p-6 shadow-card lg:col-span-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-decathlon-blue">
                  79% Coton · Bouclette
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-3 py-1 text-xs font-extrabold text-decathlon-navy">
                  <Star className="h-3.5 w-3.5 fill-decathlon-blue text-decathlon-blue" />
                  {product.reviews.notation}/5
                  <span className="font-normal text-slate-400">
                    ({product.reviews.count.toLocaleString('fr-FR')})
                  </span>
                </span>
              </div>

              <h1 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-decathlon-navy sm:text-3xl">
                {activeModel?.webLabel || product.name}
              </h1>

              {/* Price Banner */}
              <div className="mt-4 flex items-center justify-between rounded-2xl bg-gradient-to-r from-[#3643BA] to-[#505EE2] p-4 text-white shadow-glow">
                <div>
                  <span className="block font-mono text-[10px] uppercase text-indigo-100">
                    Lot de 3 paires
                  </span>
                  <span className="font-display text-3xl font-extrabold">
                    {formatPrice(activeSku?.price)}
                  </span>
                </div>
                {pricePerPair !== null && (
                  <div className="rounded-xl bg-white/20 px-3.5 py-2 text-right backdrop-blur">
                    <span className="block text-[10px] text-indigo-50">Par paire</span>
                    <span className="font-display text-lg font-extrabold">
                      {formatPrice(pricePerPair)}
                    </span>
                  </div>
                )}
              </div>

              {/* Swatches */}
              <div className="mt-5">
                <div className="flex justify-between text-xs font-bold text-slate-500">
                  <span className="capitalize text-decathlon-navy">{activeModel?.colorLabel}</span>
                  <span className="font-mono">Réf. {activeModel?.modelId}</span>
                </div>
                <div className="mt-2 grid grid-cols-4 gap-2">
                  {product.models.map((m) => {
                    const selected = m.modelId === activeModel?.modelId;
                    const minPrice = Math.min(...(m.skus || []).map((s) => s.price));
                    return (
                      <button
                        key={m.modelId}
                        type="button"
                        onClick={() => onSelectModel(m.modelId)}
                        aria-pressed={selected}
                        className={`flex flex-col items-center gap-1.5 rounded-2xl border p-2.5 transition ${
                          selected
                            ? 'border-decathlon-blue bg-indigo-50 ring-2 ring-decathlon-blue/25'
                            : 'border-slate-200 bg-white hover:border-decathlon-blue/50'
                        }`}
                      >
                        <span
                          className="h-5 w-5 rounded-full border border-slate-300"
                          style={{ backgroundColor: m.colorHex }}
                        />
                        <span className="font-mono text-[10px] font-bold text-decathlon-blue">
                          {formatPrice(minPrice)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Sizes */}
              <div className="mt-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold uppercase tracking-wider text-slate-500">
                    Pointure : <strong className="text-decathlon-navy">{activeSku?.size}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={onScrollToSizeGuide}
                    className="inline-flex items-center gap-1 font-bold text-decathlon-blue hover:underline"
                  >
                    <Ruler className="h-3.5 w-3.5" />
                    <span>Guide</span>
                  </button>
                </div>

                <div className="mt-2 grid grid-cols-3 gap-2">
                  {skus.map((sku) => {
                    const isSelected = sku.size === activeSku?.size;
                    return (
                      <button
                        key={sku.skuCode}
                        type="button"
                        onClick={() => onSelectSize(sku.size)}
                        aria-pressed={isSelected}
                        className={`rounded-2xl border p-2.5 text-center transition ${
                          isSelected
                            ? 'border-decathlon-blue bg-decathlon-blue text-white shadow-sm'
                            : sku.availableOnline
                            ? 'border-slate-200 bg-white text-decathlon-navy hover:border-decathlon-blue'
                            : 'border-slate-200 bg-slate-50 text-slate-400'
                        }`}
                      >
                        <span className="block font-display text-sm font-extrabold">{sku.size}</span>
                        <span
                          className={`block text-[10px] font-semibold ${
                            isSelected ? 'text-indigo-100' : sku.availableOnline ? 'text-decathlon-blue' : 'text-slate-400'
                          }`}
                        >
                          {sku.availableOnline ? 'En stock' : 'Épuisé'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity & CTA */}
              <div className="mt-5 flex items-center gap-2.5">
                <div className="flex items-center rounded-2xl border border-indigo-100 bg-indigo-50/70 p-1">
                  <button
                    type="button"
                    onClick={() => onSetQuantity(quantity - 1)}
                    aria-label="Diminuer la quantité"
                    className="rounded-xl p-2 text-decathlon-navy hover:bg-white"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="min-w-[2.5rem] text-center font-display text-sm font-extrabold">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSetQuantity(quantity + 1)}
                    aria-label="Augmenter la quantité"
                    className="rounded-xl p-2 text-decathlon-navy hover:bg-white"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <MagneticButton
                  onClick={onAddToCart}
                  disabled={!canOrder}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-decathlon-navy px-5 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-decathlon-blue disabled:bg-slate-300"
                >
                  {addedFeedback ? (
                    <>
                      <Check className="h-5 w-5 text-indigo-200" />
                      <span>Ajouté !</span>
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="h-4 w-4" />
                      <span>
                        {canOrder ? formatPrice((activeSku?.price || 0) * quantity) : 'Indisponible'}
                      </span>
                    </>
                  )}
                </MagneticButton>
              </div>

              {/* Compact Icons + Discover more */}
              <div className="mt-4 flex flex-wrap items-center gap-1.5">
                {product.productBenefits.map((b) => (
                  <span
                    key={b.productBenefitId}
                    className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-bold capitalize text-decathlon-blue"
                  >
                    <Check className="h-3 w-3" />
                    {b.productBenefitLabel}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setShowMoreInfo((v) => !v)}
                className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-decathlon-blue hover:underline"
              >
                <span>{showMoreInfo ? 'Masquer' : 'Discover more'}</span>
                <ChevronDown className={`h-3.5 w-3.5 transition-transform ${showMoreInfo ? 'rotate-180' : ''}`} />
              </button>
              {showMoreInfo && (
                <p className="mt-2 rounded-2xl bg-indigo-50/70 p-3 text-xs leading-relaxed text-slate-600">
                  {product.designedFor}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // =========================================================================
  // BIKE MODE: PRECISION COCKPIT (VISUALS FIRST)
  // =========================================================================
  const activeGeo = product.sizeGeometryMatrix?.find((g) => g.size === activeSku?.size);

  return (
    <section
      data-surface="product-header-bike"
      className="tech-blueprint-bg border-b border-indigo-100 bg-gradient-to-b from-[#F2F3FD] via-white to-[#F7FAFF]"
    >
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        {/* Compact Telemetry Strip */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-decathlon-navy px-4 py-2 text-xs text-white shadow-sm">
          <div className="flex flex-wrap items-center gap-2 font-mono">
            <span className="rounded-lg bg-decathlon-blue px-2 py-0.5 font-bold">{product.brand}</span>
            <span className="text-indigo-200">SRAM APEX 1×12</span>
            <span className="hidden text-indigo-300 sm:inline">· ALU 6061 + CARBONE</span>
          </div>

          <div className="flex items-center gap-2">
            {onAskAI && (
              <button
                type="button"
                onClick={() => onAskAI()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-decathlon-blue px-3 py-1 font-bold text-white transition hover:bg-indigo-400"
              >
                <Bot className="h-3.5 w-3.5" />
                <span>AI</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => (speech.isSpeaking ? speech.stop() : speech.speak(audioSummaryText))}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3 py-1 font-bold text-indigo-200 hover:border-indigo-400"
            >
              {speech.isSpeaking ? (
                <>
                  <Square className="h-3 w-3 fill-current" />
                  <span>Stop</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-3.5 w-3.5" />
                  <span>Audio</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Giant 3D Interactive Bicycle Stage (7 cols) */}
          <div className="lg:col-span-7">
            <ProductStage3D
              product={product}
              activeModel={activeModel}
              activeSize={activeSku?.size}
              onAskAI={onAskAI}
            />
          </div>

          {/* Sleek Deep-Navy Buybox (5 cols) */}
          <div
            data-surface="bike-buybox"
            className="rounded-[2rem] border border-indigo-200/30 bg-gradient-to-b from-[#0E1234] to-[#161D56] p-6 text-white shadow-tech lg:col-span-5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-indigo-300">
                {product.natureLabel} · {activeModel?.colorLabel}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-xs font-extrabold text-indigo-200">
                <Star className="h-3.5 w-3.5 fill-indigo-300 text-indigo-300" />
                {product.reviews.notation} ({product.reviews.count})
              </span>
            </div>

            <h1 className="mt-2.5 font-display text-2xl font-extrabold leading-tight text-white sm:text-3xl">
              {product.name}
            </h1>

            {/* Price & Warranty */}
            <div className="mt-4 flex items-center justify-between rounded-2xl border border-indigo-400/30 bg-white/5 p-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-display text-3xl font-extrabold">
                    {formatPrice(activeSku?.price)}
                  </span>
                  {activeSku?.discountRate && (
                    <span className="rounded-lg bg-decathlon-electric px-2 py-0.5 font-mono text-xs font-bold text-white">
                      -{activeSku.discountRate}%
                    </span>
                  )}
                </div>
                {activeSku?.previousPrice && (
                  <span className="text-xs text-indigo-200/70 line-through">
                    {formatPrice(activeSku.previousPrice)}
                  </span>
                )}
              </div>

              <div className="text-right font-mono text-[11px] text-indigo-200">
                <span className="inline-flex items-center gap-1 font-bold text-indigo-300">
                  <Award className="h-3.5 w-3.5" />
                  Cadre à vie
                </span>
                <span className="block text-indigo-200/70">Fourche 5 ans</span>
              </div>
            </div>

            {/* Frame Size Selector */}
            <div className="mt-5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono font-bold uppercase text-indigo-200">
                  Cadre : <strong className="text-white">{activeSku?.size}</strong>
                </span>
                <button
                  type="button"
                  onClick={onScrollToSizeGuide}
                  className="inline-flex items-center gap-1 font-bold text-indigo-300 hover:underline"
                >
                  <Ruler className="h-3.5 w-3.5" />
                  <span>Simulateur</span>
                </button>
              </div>

              <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-6">
                {skus.map((sku) => {
                  const selected = sku.size === activeSku?.size;
                  return (
                    <button
                      key={sku.skuCode}
                      type="button"
                      onClick={() => onSelectSize(sku.size)}
                      aria-pressed={selected}
                      className={`rounded-xl border py-2 text-center font-mono transition ${
                        selected
                          ? 'border-indigo-300 bg-decathlon-blue text-white shadow-glow'
                          : 'border-white/15 bg-white/5 text-indigo-100 hover:bg-white/10'
                      }`}
                    >
                      <span className="block text-sm font-extrabold">{sku.size}</span>
                    </button>
                  );
                })}
              </div>

              {activeGeo && (
                <div className="mt-3 grid grid-cols-3 gap-2 rounded-xl border border-white/10 bg-white/5 p-2 text-center font-mono text-[11px]">
                  <div>
                    <span className="block text-[10px] text-indigo-200/70">Stature</span>
                    <span className="font-bold">
                      {activeGeo.heightMin}–{activeGeo.heightMax} cm
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-indigo-200/70">Poids</span>
                    <span className="font-bold">
                      {activeGeo.weightKg ? `${activeGeo.weightKg} kg` : 'N.C.'}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-indigo-200/70">Potence</span>
                    <span className="font-bold">{activeGeo.stemMm} mm</span>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-4 flex items-center justify-between rounded-xl border border-indigo-300/25 bg-white/10 px-3.5 py-2 text-xs">
              <span className="inline-flex items-center gap-1.5 font-bold text-indigo-200">
                <MapPin className="h-4 w-4 text-indigo-300" />
                <span>{activeSku?.availableOnline ? 'En stock en ligne' : 'Indisponible'}</span>
              </span>
              <span className="font-mono text-[10px] text-indigo-200/80">SKU {activeSku?.skuCode}</span>
            </div>

            <div className="mt-4 space-y-2.5">
              <MagneticButton
                onClick={onAddToCart}
                disabled={!canOrder}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#3643BA] to-[#505EE2] px-6 py-4 text-sm font-bold text-white shadow-glow transition hover:brightness-110"
              >
                {addedFeedback ? (
                  <>
                    <Check className="h-5 w-5 text-indigo-200" />
                    <span>Ajouté au panier !</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart className="h-5 w-5" />
                    <span>
                      Ajouter · {activeSku?.size} ({formatPrice(activeSku?.price)})
                    </span>
                  </>
                )}
              </MagneticButton>

              {product.noticeUrl && (
                <a
                  href={product.noticeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-bold text-indigo-100 hover:border-indigo-400"
                >
                  <FileText className="h-4 w-4 text-indigo-300" />
                  <span>Notice PDF officielle</span>
                </a>
              )}
            </div>

            <div className="mt-4 flex items-center justify-between gap-2 text-[11px] text-indigo-200/75">
              <span className="inline-flex items-center gap-1.5">
                <Shield className="h-3.5 w-3.5 text-indigo-300" />
                Charge max 110 kg
              </span>
              <button
                type="button"
                onClick={() => setShowMoreInfo((v) => !v)}
                className="inline-flex items-center gap-1 font-bold text-indigo-300 hover:underline"
              >
                <span>{showMoreInfo ? 'Masquer' : 'Discover more'}</span>
                <ChevronDown className={`h-3 w-3 transition-transform ${showMoreInfo ? 'rotate-180' : ''}`} />
              </button>
            </div>
            {showMoreInfo && (
              <p className="mt-2 rounded-xl border border-white/10 bg-white/5 p-3 text-xs leading-relaxed text-indigo-100/80">
                {product.designedFor}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
