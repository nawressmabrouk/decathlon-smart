import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  ShoppingBag,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { formatPrice, getBestSkuForModel } from '../utils/formatters';

export default function AccessoryRecommendations({
  product,
  activeModel,
  otherProduct,
  onSelectModel,
  onAddToCart,
  onSwitchProduct,
}) {
  const isBike = product.themeKey === 'bike';
  const scrollRef = useRef(null);

  const scroll = (dir) => scrollRef.current?.scrollBy({ left: dir * 300, behavior: 'smooth' });

  if (isBike) {
    const bikeCards = [
      {
        id: 'tubeless',
        badge: 'Réf. 8551979 / 8363393',
        title: 'Kit Tubeless Ready',
        image: '/images/acc-repair.jpg',
        href: 'https://www.decathlon.fr/search?Ntt=8551979',
      },
      {
        id: 'stickers',
        badge: 'Réf. 8486947',
        title: 'Stickers Cadre',
        image: '/images/acc-bottle.jpg',
        href: 'https://www.decathlon.fr/search?Ntt=8486947',
      },
      {
        id: 'helmet',
        badge: 'Conseil Officiel',
        title: 'Pédales Auto & Casque',
        image: '/images/acc-helmet.jpg',
        href: null,
      },
    ];

    return (
      <section
        data-surface="accessories"
        className="rounded-[2rem] border border-indigo-100 bg-white p-6 shadow-card"
      >
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-decathlon-blue" />
            <h2 className="font-display text-xl font-extrabold text-decathlon-navy sm:text-2xl">
              Écosystème Compatible
            </h2>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => scroll(-1)}
              aria-label="Défiler à gauche"
              className="rounded-full border border-indigo-200 p-2 text-decathlon-navy hover:bg-decathlon-blue hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scroll(1)}
              aria-label="Défiler à droite"
              className="rounded-full border border-indigo-200 p-2 text-decathlon-navy hover:bg-decathlon-blue hover:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div ref={scrollRef} className="no-scrollbar mt-5 flex snap-x gap-4 overflow-x-auto pb-1">
          {bikeCards.map((c) => (
            <motion.article
              key={c.id}
              whileHover={{ y: -4 }}
              className="flex w-64 shrink-0 snap-start flex-col justify-between rounded-3xl border border-indigo-100 bg-[#F8FBFF] p-3.5"
            >
              <div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-white p-2">
                  <img src={c.image} alt={c.title} loading="lazy" className="studio-blend h-full w-full object-contain" />
                  <span className="absolute left-2 top-2 rounded-full bg-decathlon-navy px-2.5 py-0.5 font-mono text-[10px] font-bold text-indigo-200">
                    {c.badge}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-sm font-extrabold text-decathlon-navy">{c.title}</h3>
              </div>

              {c.href ? (
                <a
                  href={c.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-decathlon-blue hover:underline"
                >
                  <span>Decathlon.fr</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              ) : (
                <span className="mt-3 text-[11px] font-semibold text-slate-400">Recommandé fiche</span>
              )}
            </motion.article>
          ))}

          {otherProduct && (
            <motion.article
              whileHover={{ y: -4 }}
              className="flex w-64 shrink-0 snap-start flex-col justify-between rounded-3xl bg-gradient-to-br from-[#0E1234] to-[#232E95] p-4 text-white"
            >
              <div>
                <div className="flex aspect-[4/3] items-center justify-center rounded-2xl bg-white p-2">
                  <img
                    src={otherProduct.models?.[2]?.images?.[0]}
                    alt={otherProduct.shortTitle}
                    loading="lazy"
                    className="studio-blend max-h-full object-contain"
                  />
                </div>
                <h3 className="mt-3 font-display text-sm font-extrabold">{otherProduct.shortTitle}</h3>
              </div>
              <button
                type="button"
                onClick={() => onSwitchProduct?.(otherProduct.id)}
                className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-xl bg-white py-2 text-xs font-bold text-decathlon-navy"
              >
                <span>Découvrir</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </motion.article>
          )}
        </div>
      </section>
    );
  }

  const otherModels = (product.models || []).filter((m) => m.modelId !== activeModel?.modelId);

  return (
    <section
      data-surface="accessories"
      className="rounded-[2rem] border border-indigo-100 bg-white p-6 shadow-card"
    >
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-display text-xl font-extrabold text-decathlon-navy sm:text-2xl">
          Autres Coloris &amp; Univers
        </h2>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => scroll(-1)}
            aria-label="Défiler à gauche"
            className="rounded-full border border-indigo-200 p-2 text-decathlon-navy hover:bg-decathlon-blue hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            aria-label="Défiler à droite"
            className="rounded-full border border-indigo-200 p-2 text-decathlon-navy hover:bg-decathlon-blue hover:text-white"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div ref={scrollRef} className="no-scrollbar mt-5 flex snap-x gap-4 overflow-x-auto pb-1">
        {otherModels.map((model) => {
          const bestSku = getBestSkuForModel(model);
          const available = Boolean(bestSku?.availableOnline);
          return (
            <motion.article
              key={model.modelId}
              whileHover={{ y: -4 }}
              className="flex w-60 shrink-0 snap-start flex-col justify-between rounded-3xl border border-indigo-100 bg-[#F8FBFF] p-3.5"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold capitalize text-decathlon-navy">
                    <span
                      className="h-3 w-3 rounded-full border border-slate-300"
                      style={{ backgroundColor: model.colorHex }}
                    />
                    {model.colorLabel}
                  </span>
                  <span className="font-display text-sm font-extrabold text-decathlon-blue">
                    {formatPrice(bestSku?.price)}
                  </span>
                </div>

                <div className="mt-2.5 flex aspect-[4/3] items-center justify-center rounded-2xl bg-white p-2">
                  <img
                    src={model.images?.[0]}
                    alt={model.webLabel}
                    loading="lazy"
                    className="studio-blend max-h-full object-contain"
                  />
                </div>
              </div>

              <div className="mt-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => onSelectModel?.(model.modelId)}
                  className="flex-1 rounded-xl border border-indigo-200 bg-white py-2 text-xs font-bold text-decathlon-navy hover:border-decathlon-blue"
                >
                  Voir
                </button>
                {available && (
                  <button
                    type="button"
                    onClick={() =>
                      onAddToCart?.({
                        cartKey: `${product.id}-${model.modelId}-${bestSku.size}`,
                        id: product.id,
                        name: model.webLabel,
                        meta: `Taille ${bestSku.size} • ${model.colorLabel}`,
                        price: bestSku.price,
                        quantity: 1,
                        image: model.images?.[0],
                      })
                    }
                    aria-label={`Ajouter ${model.colorLabel}`}
                    className="rounded-xl bg-decathlon-blue p-2 text-white hover:bg-decathlon-navy"
                  >
                    <ShoppingBag className="h-4 w-4" />
                  </button>
                )}
              </div>
            </motion.article>
          );
        })}

        {otherProduct && (
          <motion.article
            whileHover={{ y: -4 }}
            className="flex w-64 shrink-0 snap-start flex-col justify-between rounded-3xl bg-gradient-to-br from-[#0E1234] to-[#232E95] p-4 text-white"
          >
            <div>
              <div className="flex aspect-[4/3] items-center justify-center rounded-2xl bg-white p-2">
                <img
                  src={otherProduct.models?.[0]?.images?.[0]}
                  alt={otherProduct.shortTitle}
                  loading="lazy"
                  className="studio-blend max-h-full object-contain"
                />
              </div>
              <h3 className="mt-3 font-display text-sm font-extrabold">{otherProduct.shortTitle}</h3>
            </div>
            <button
              type="button"
              onClick={() => onSwitchProduct?.(otherProduct.id)}
              className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-xl bg-white py-2 text-xs font-bold text-decathlon-navy"
            >
              <span>Cockpit Gravel</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </motion.article>
        )}
      </div>
    </section>
  );
}
