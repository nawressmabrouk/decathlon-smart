import React, { useState } from 'react';
import { ExternalLink, ShieldCheck, Wrench, Droplets, ChevronDown } from 'lucide-react';

export default function Repairability({ product }) {
  const isBike = product.themeKey === 'bike';
  const [showMore, setShowMore] = useState(false);
  const partsUrl = product.models?.[0]?.sparePartsUrl;
  const warrantyLines = String(product.guarantee || '')
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean);

  const maintenance =
    product.maintenanceAdv ||
    product.careInstructions?.map((item) => item.name).join(' ') ||
    '';

  return (
    <section
      data-surface="repairability"
      className="rounded-[2rem] border border-indigo-100 bg-white p-6 shadow-card"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-50 text-decathlon-blue">
            <Wrench className="h-5 w-5" />
          </span>
          <div>
            <span className="block font-mono text-[10px] font-bold uppercase text-decathlon-blue">
              ENTRETIEN &amp; GARANTIE
            </span>
            <h2 className="font-display text-xl font-extrabold text-decathlon-navy">
              {isBike ? 'Maintenance Gravel' : 'Soin Textile'}
            </h2>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowMore((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#F4F5FE] px-3.5 py-2 text-xs font-bold text-decathlon-blue hover:bg-decathlon-blue hover:text-white"
        >
          <span>{showMore ? 'Réduire' : 'Discover more'}</span>
          <ChevronDown className={`h-3.5 w-3.5 transition-transform ${showMore ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {/* Visual Icon Badges Grid */}
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-indigo-100 bg-[#F4F5FE] p-4">
          <ShieldCheck className="h-5 w-5 text-decathlon-blue" />
          <span className="mt-2 block font-mono text-[10px] font-bold uppercase text-decathlon-blue">
            Garantie
          </span>
          <span className="mt-0.5 block font-display text-sm font-extrabold text-decathlon-navy">
            {isBike ? 'Cadre à vie · 5 ans fourche' : `${warrantyLines[0] || '1'} an`}
          </span>
        </div>

        <div className="rounded-2xl border border-indigo-100 bg-[#F7F8FE] p-4">
          <Droplets className="h-5 w-5 text-decathlon-blue" />
          <span className="mt-2 block font-mono text-[10px] font-bold uppercase text-decathlon-blue">
            {isBike ? 'Lavage' : 'Programme'}
          </span>
          <span className="mt-0.5 block font-display text-sm font-extrabold text-decathlon-navy">
            {isBike ? 'Sans haute pression' : 'Délicat · 40°C max'}
          </span>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-indigo-100 bg-[#F7F8FE] p-4">
          <span className="font-mono text-[10px] font-bold uppercase text-slate-400">
            {isBike ? 'Réfs Officielles' : 'Pièces & SAV'}
          </span>
          {isBike ? (
            <div className="mt-1 flex flex-wrap gap-1.5 font-mono text-[11px] font-bold text-decathlon-navy">
              <span className="rounded-lg bg-white px-2 py-0.5">8551979</span>
              <span className="rounded-lg bg-white px-2 py-0.5">8363393</span>
              <span className="rounded-lg bg-white px-2 py-0.5">8486947</span>
            </div>
          ) : (
            <span className="mt-1 font-display text-sm font-extrabold text-decathlon-navy">
              Tests abrasion labo
            </span>
          )}
          {partsUrl && (
            <a
              href={`https://www.decathlon.fr/${partsUrl}`}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-decathlon-blue hover:underline"
            >
              <span>Decathlon SAV</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>
      </div>

      {showMore && (
        <div className="mt-4 space-y-2 rounded-2xl bg-[#F7F8FE] p-4 text-xs leading-relaxed text-slate-600">
          <p className="whitespace-pre-line">{maintenance}</p>
          {isBike && product.storageAdv && (
            <p className="border-t border-indigo-100 pt-2 whitespace-pre-line">{product.storageAdv}</p>
          )}
          {!isBike && product.careSymbols?.length > 0 && (
            <div className="flex flex-wrap gap-1.5 border-t border-indigo-100 pt-2">
              {product.careSymbols.map((s) => (
                <span key={s.careSymbolId} className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold">
                  {s.careSymbolLabel}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
