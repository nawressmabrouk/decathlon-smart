import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Ruler, Check, SlidersHorizontal, ArrowRight, ChevronDown } from 'lucide-react';
import { recommendBikeSize, recommendSocksSize } from '../utils/sizeRecommendation';

export default function SizeGuide({ product, activeModel, activeSize, onApplySize }) {
  const isBike = product.themeKey === 'bike';
  const skus = activeModel?.skus || [];

  const [heightCm, setHeightCm] = useState(176);
  const [ridingStyle, setRidingStyle] = useState('comfort');
  const [euSize, setEuSize] = useState(40);
  const [fitPref, setFitPref] = useState('standard');
  const [showMore, setShowMore] = useState(false);

  const bikeRec = useMemo(() => {
    if (!isBike) return null;
    return recommendBikeSize({
      heightCm,
      ridingStyle,
      geometryMatrix: product.sizeGeometryMatrix || [],
    });
  }, [isBike, heightCm, ridingStyle, product.sizeGeometryMatrix]);

  const socksRec = useMemo(() => {
    if (isBike) return null;
    return recommendSocksSize({ euSize, fitPreference: fitPref });
  }, [isBike, euSize, fitPref]);

  const recommendedSku = skus.find(
    (s) => s.size === (isBike ? bikeRec?.recommendedSize : socksRec?.recommendedSize)
  );

  if (!isBike) {
    return (
      <section
        id="smart-size-guide"
        data-surface="size-guide"
        className="rounded-[2rem] border border-indigo-100 bg-white p-6 shadow-card"
      >
        <div className="grid items-center gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase text-decathlon-blue">
                <Ruler className="h-4 w-4" />
                POINTURE EU
              </span>
              <span className="rounded-xl bg-decathlon-blue px-3 py-1 font-display text-base font-extrabold text-white">
                {euSize} EU
              </span>
            </div>

            <input
              aria-label="Votre pointure EU"
              type="range"
              min={35}
              max={46}
              step={1}
              value={euSize}
              onChange={(e) => setEuSize(Number(e.target.value))}
              className="w-full accent-[#3643BA]"
            />

            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'standard', label: 'Ajusté' },
                { id: 'relaxed', label: 'Souple' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFitPref(opt.id)}
                  className={`rounded-xl border py-2 text-xs font-bold transition ${
                    fitPref === opt.id
                      ? 'border-decathlon-blue bg-decathlon-blue text-white'
                      : 'border-indigo-100 bg-[#F7F8FE] text-decathlon-navy'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-gradient-to-r from-[#F2F3FD] to-white p-5 border border-indigo-100 lg:col-span-6">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase text-decathlon-blue">
                Taille idéale
              </span>
              <div className="mt-1 flex items-baseline gap-2.5">
                <span className="font-display text-4xl font-extrabold text-decathlon-navy">
                  {socksRec?.recommendedSize}
                </span>
                <span
                  className={`text-xs font-bold ${
                    recommendedSku?.availableOnline ? 'text-decathlon-blue' : 'text-slate-400'
                  }`}
                >
                  {recommendedSku?.availableOnline ? 'En stock' : 'Indisponible'}
                </span>
              </div>
            </div>

            <div className="flex flex-col items-end gap-2">
              <button
                type="button"
                onClick={() => onApplySize(socksRec?.recommendedSize)}
                className={`inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-xs font-bold transition ${
                  activeSize === socksRec?.recommendedSize
                    ? 'bg-decathlon-blue text-white shadow-sm'
                    : 'bg-decathlon-navy text-white hover:bg-decathlon-blue'
                }`}
              >
                {activeSize === socksRec?.recommendedSize ? <Check className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
                <span>Appliquer {socksRec?.recommendedSize}</span>
              </button>
              <button
                type="button"
                onClick={() => setShowMore((v) => !v)}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-decathlon-blue hover:underline"
              >
                <span>Discover more</span>
                <ChevronDown className={`h-3 w-3 transition-transform ${showMore ? 'rotate-180' : ''}`} />
              </button>
            </div>
          </div>
        </div>

        {showMore && (
          <p className="mt-4 rounded-2xl bg-[#F7F8FE] p-3.5 text-xs text-slate-600">
            {socksRec?.explanation} (Pas de table en cm dans le JSON source.)
          </p>
        )}
      </section>
    );
  }

  // BIKE SIZE VISUALIZER
  const geoRows = product.sizeGeometryMatrix || [];
  const geoImg = product.models?.[0]?.images?.[5];

  return (
    <section
      id="smart-size-guide"
      data-surface="size-guide"
      className="rounded-[2rem] border border-indigo-100 bg-white p-6 shadow-card"
    >
      <div className="grid items-center gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase text-decathlon-blue">
              <SlidersHorizontal className="h-4 w-4" />
              STATURE PILOTE
            </span>
            <span className="rounded-xl bg-decathlon-navy px-3.5 py-1 font-mono text-base font-extrabold text-indigo-300">
              {heightCm} cm
            </span>
          </div>

          <input
            aria-label="Votre stature en cm"
            type="range"
            min={152}
            max={204}
            step={1}
            value={heightCm}
            onChange={(e) => setHeightCm(Number(e.target.value))}
            className="w-full accent-[#3643BA]"
          />

          <div className="grid grid-cols-2 gap-2">
            {[
              { id: 'comfort', label: 'Maniabilité' },
              { id: 'speed', label: 'Allongée' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setRidingStyle(opt.id)}
                className={`rounded-xl border py-2 text-xs font-bold transition ${
                  ridingStyle === opt.id
                    ? 'border-decathlon-blue bg-decathlon-navy text-white'
                    : 'border-indigo-100 bg-[#F7F8FE] text-decathlon-navy'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-gradient-to-br from-[#0E1234] to-[#0E2748] p-5 text-white shadow-tech lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="font-mono text-[11px] uppercase text-indigo-300">Cadre recommandé</span>
              <div className="mt-1 flex items-baseline gap-3">
                <span className="font-display text-4xl font-extrabold">
                  {bikeRec?.recommendedSize}
                </span>
                {bikeRec?.geometry?.weightKg && (
                  <span className="font-mono text-sm font-bold text-indigo-300">
                    {bikeRec.geometry.weightKg} kg
                  </span>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onApplySize(bikeRec?.recommendedSize)}
              className={`inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-xs font-bold transition ${
                activeSize === bikeRec?.recommendedSize
                  ? 'bg-decathlon-electric text-white shadow-glow'
                  : 'bg-decathlon-blue text-white hover:bg-indigo-400'
              }`}
            >
              {activeSize === bikeRec?.recommendedSize ? <Check className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
              <span>Appliquer {bikeRec?.recommendedSize}</span>
            </button>
          </div>

          {bikeRec?.geometry && (
            <div className="mt-4 grid grid-cols-4 gap-2 text-center font-mono text-[11px]">
              <div className="rounded-xl bg-white/10 p-2">
                <span className="block text-[10px] text-indigo-200/70">Cintre</span>
                <span className="font-bold">{bikeRec.geometry.handlebarMm}</span>
              </div>
              <div className="rounded-xl bg-white/10 p-2">
                <span className="block text-[10px] text-indigo-200/70">Potence</span>
                <span className="font-bold">{bikeRec.geometry.stemMm}</span>
              </div>
              <div className="rounded-xl bg-white/10 p-2">
                <span className="block text-[10px] text-indigo-200/70">Manivelles</span>
                <span className="font-bold">{bikeRec.geometry.crankMm}</span>
              </div>
              <div className="rounded-xl bg-white/10 p-2">
                <span className="block text-[10px] text-indigo-200/70">Stack/Reach</span>
                <span className="font-bold">
                  {bikeRec.geometry.stackMm ? `${bikeRec.geometry.stackMm}/${bikeRec.geometry.reachMm}` : 'N.C.'}
                </span>
              </div>
            </div>
          )}

          <div className="mt-3 flex justify-end">
            <button
              type="button"
              onClick={() => setShowMore((v) => !v)}
              className="inline-flex items-center gap-1 text-xs font-bold text-indigo-300 hover:underline"
            >
              <span>{showMore ? 'Masquer géométrie' : 'Discover more · Plan & Tableau'}</span>
              <ChevronDown className={`h-3.5 w-3.5 transition-transform ${showMore ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showMore && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-5 grid gap-5 overflow-hidden border-t border-indigo-100 pt-5 lg:grid-cols-12"
          >
            {geoImg && (
              <div className="overflow-hidden rounded-2xl border border-indigo-100 bg-[#F7F8FE] p-2 lg:col-span-4">
                <img src={geoImg} alt="Diagramme géométrie Van Rysel GRVL AF" className="w-full rounded-xl object-contain" />
              </div>
            )}
            <div className={`overflow-x-auto rounded-2xl border border-indigo-100 ${geoImg ? 'lg:col-span-8' : 'lg:col-span-12'}`}>
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F4F5FE] font-mono text-[10px] uppercase text-decathlon-navy">
                  <tr>
                    <th className="px-3 py-2.5">Taille</th>
                    <th className="px-3 py-2.5">Stature</th>
                    <th className="px-3 py-2.5">Poids</th>
                    <th className="px-3 py-2.5">Stack / Reach</th>
                    <th className="px-3 py-2.5">Empattement</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-indigo-100">
                  {geoRows.map((row) => (
                    <tr
                      key={row.size}
                      onClick={() => onApplySize(row.size)}
                      className={`cursor-pointer ${
                        row.size === activeSize ? 'bg-indigo-50 font-bold text-decathlon-blue' : 'hover:bg-slate-50'
                      }`}
                    >
                      <td className="px-3 py-2 font-mono font-extrabold">{row.size}</td>
                      <td className="px-3 py-2">{row.heightMin}–{row.heightMax} cm</td>
                      <td className="px-3 py-2 font-mono">{row.weightKg ? `${row.weightKg} kg` : 'N.C.'}</td>
                      <td className="px-3 py-2 font-mono">
                        {row.stackMm ? `${row.stackMm}/${row.reachMm} mm` : 'N.C.'}
                      </td>
                      <td className="px-3 py-2 font-mono">
                        {row.wheelbaseMm ? `${row.wheelbaseMm} mm` : 'N.C.'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
