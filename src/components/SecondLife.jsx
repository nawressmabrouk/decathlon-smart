import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Recycle, Award, ShieldCheck } from 'lucide-react';

export default function SecondLife({ product }) {
  const isBike = product.themeKey === 'bike';
  const climate = product.climateImpactKgCO2e;

  if (!isBike && climate) {
    const total = Number(climate.total || 0);
    const items = [
      { label: 'Usage', val: Number(climate.use || 0), color: 'bg-decathlon-blue' },
      { label: 'Transport', val: Number(climate.transport || 0), color: 'bg-indigo-400' },
      { label: 'Fin de vie', val: Number(climate.endOfLife || 0), color: 'bg-indigo-300' },
    ];

    return (
      <section
        data-surface="second-life"
        className="rounded-[2rem] border border-indigo-100 bg-gradient-to-br from-white via-[#F7F8FE] to-[#ECEEFE] p-6 shadow-card"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-100 text-decathlon-blue">
              <Leaf className="h-5 w-5" />
            </span>
            <div>
              <span className="block font-mono text-[10px] font-bold uppercase text-decathlon-blue">
                CLIMAT VÉRIFIÉ
              </span>
              <h2 className="font-display text-xl font-extrabold text-decathlon-navy">
                Bilan CO2e
              </h2>
            </div>
          </div>

          <span className="rounded-2xl bg-decathlon-blue px-3.5 py-2 font-display text-lg font-extrabold text-white">
            {total.toFixed(2).replace('.', ',')} kg CO2e
          </span>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {items.map((item, idx) => {
            const pct = total > 0 ? Math.min(100, Math.round((item.val / total) * 100)) : 0;
            return (
              <div key={item.label} className="rounded-2xl border border-indigo-100 bg-white p-3.5">
                <div className="flex items-center justify-between text-xs font-bold text-decathlon-navy">
                  <span>{item.label}</span>
                  <span className="font-mono text-decathlon-blue">
                    {item.val.toFixed(2).replace('.', ',')} kg
                  </span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${Math.max(6, pct)}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: idx * 0.1 }}
                    className={`h-full rounded-full ${item.color}`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>
    );
  }

  return (
    <section
      data-surface="second-life"
      className="rounded-[2rem] border border-indigo-100 bg-white p-6 shadow-card"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-50 text-decathlon-blue">
            <Recycle className="h-5 w-5" />
          </span>
          <div>
            <span className="block font-mono text-[10px] font-bold uppercase text-decathlon-blue">
              DURABILITÉ MÉCANIQUE
            </span>
            <h2 className="font-display text-xl font-extrabold text-decathlon-navy">
              Longévité &amp; Seconde Vie
            </h2>
          </div>
        </div>

        <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-decathlon-blue">
          <Award className="h-3.5 w-3.5" />
          Cadre à vie
        </span>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl bg-[#F7F8FE] p-4">
          <ShieldCheck className="h-5 w-5 text-decathlon-blue" />
          <span className="mt-2 block font-display text-sm font-extrabold text-decathlon-navy">
            Standards BSA 68 &amp; Flatmount
          </span>
        </div>
        <div className="rounded-2xl bg-[#F7F8FE] p-4">
          <Award className="h-5 w-5 text-decathlon-blue" />
          <span className="mt-2 block font-display text-sm font-extrabold text-decathlon-navy">
            5 ans Fourche Carbone
          </span>
        </div>
        <div className="rounded-2xl bg-[#F7F8FE] p-4">
          <Recycle className="h-5 w-5 text-indigo-400" />
          <span className="mt-2 block font-display text-sm font-extrabold text-decathlon-navy">
            Seconde Vie : non fournie
          </span>
        </div>
      </div>
    </section>
  );
}
