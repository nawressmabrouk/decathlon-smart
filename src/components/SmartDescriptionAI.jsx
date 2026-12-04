import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BrainCircuit,
  Sparkles,
  BookOpen,
  MessageSquareQuote,
  Compass,
  GitCompare,
  Send,
  Star,
  Volume2,
  CheckCircle2,
  AlertTriangle,
  Bot,
  ArrowRight,
} from 'lucide-react';
import { runSmartAI } from '../services/aiService';

const LEVELS = [
  { id: 'beginner', label: 'Débutant' },
  { id: 'intermediate', label: 'Intermédiaire' },
  { id: 'expert', label: 'Expert' },
];

export default function SmartDescriptionAI({
  product,
  comparisonProduct,
  activeModel,
  activeSku,
  speech,
  onOpenFloatingAI,
}) {
  const isBike = product.themeKey === 'bike';
  const availableTerms = product.technicalTerms?.length
    ? product.technicalTerms
    : (product.productBenefits || []).map((b) => ({ term: b.productBenefitLabel }));

  const [level, setLevel] = useState('beginner');
  const [activeTab, setActiveTab] = useState('rewrite');
  const [selectedTerm, setSelectedTerm] = useState(availableTerms[0]?.term || '');
  const [customNeed, setCustomNeed] = useState(
    isBike ? 'Gravel 40 km + bikepacking léger' : 'Tennis loisir 1×/semaine'
  );

  const [aiResult, setAiResult] = useState({
    mode: 'demo',
    provider: 'Fiche officielle vérifiée',
    text: '',
    insights: [],
    followUps: [],
  });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setSelectedTerm(
      product.technicalTerms?.[0]?.term || product.productBenefits?.[0]?.productBenefitLabel || ''
    );
    setCustomNeed(
      product.themeKey === 'bike'
        ? 'Gravel 40 km + bikepacking léger'
        : 'Tennis loisir 1×/semaine'
    );
  }, [product]);

  useEffect(() => {
    let cancelled = false;
    async function fetchAI() {
      setIsLoading(true);
      const validTerm = availableTerms.some((t) => t.term === selectedTerm)
        ? selectedTerm
        : availableTerms[0]?.term || '';
      const res = await runSmartAI({
        task: activeTab,
        product,
        comparisonProduct,
        activeModel,
        activeSku,
        level,
        term: validTerm,
        need: customNeed,
      });
      if (!cancelled) {
        setAiResult(res);
        setIsLoading(false);
      }
    }
    fetchAI();
    return () => {
      cancelled = true;
    };
  }, [activeTab, product, comparisonProduct, level, selectedTerm]);

  const handleRecommendSubmit = async (e) => {
    e?.preventDefault();
    if (!customNeed.trim()) return;
    setIsLoading(true);
    const res = await runSmartAI({
      task: 'recommend',
      product,
      comparisonProduct,
      activeModel,
      activeSku,
      level,
      need: customNeed,
    });
    setAiResult(res);
    setIsLoading(false);
  };

  const tabs = [
    { id: 'rewrite', label: 'Résumé', icon: Sparkles },
    { id: 'vocab', label: 'Lexique', icon: BookOpen },
    { id: 'compare', label: 'Comparer', icon: GitCompare },
    { id: 'reviews', label: 'Avis', icon: MessageSquareQuote },
    { id: 'recommend', label: 'Coach', icon: Compass },
  ];

  return (
    <section
      id="smart-description-ai"
      data-surface="smart-ai"
      className={`relative overflow-hidden rounded-[2rem] border p-6 sm:p-7 ${
        isBike
          ? 'border-indigo-300/30 bg-gradient-to-br from-[#090B20] via-[#111640] to-[#0E1234] text-white shadow-tech'
          : 'border-indigo-200 bg-gradient-to-br from-white via-[#F4F5FE] to-[#ECEEFE] text-decathlon-navy shadow-card'
      }`}
    >
      {/* Compact Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-decathlon-blue text-white shadow-glow">
            <BrainCircuit className="h-5 w-5" />
          </span>
          <div>
            <span className="block font-mono text-[10px] font-bold uppercase tracking-wider text-indigo-400">
              DECATHLON AI · SMART ADVISOR
            </span>
            <h2 className="font-display text-xl font-extrabold sm:text-2xl">
              {product.shortTitle}
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Compact Level Switcher */}
          <div
            role="radiogroup"
            aria-label="Niveau sportif"
            className={`inline-flex rounded-xl p-1 ${
              isBike ? 'bg-white/10' : 'border border-indigo-100 bg-white'
            }`}
          >
            {LEVELS.map((lvl) => (
              <button
                key={lvl.id}
                type="button"
                role="radio"
                aria-checked={level === lvl.id}
                onClick={() => setLevel(lvl.id)}
                className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                  level === lvl.id
                    ? 'bg-decathlon-blue text-white'
                    : isBike
                    ? 'text-indigo-200 hover:text-white'
                    : 'text-slate-600 hover:text-decathlon-navy'
                }`}
              >
                {lvl.label}
              </button>
            ))}
          </div>

          {onOpenFloatingAI && (
            <button
              type="button"
              onClick={() => onOpenFloatingAI()}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                isBike ? 'bg-white text-decathlon-navy' : 'bg-decathlon-navy text-white'
              }`}
            >
              <Bot className="h-3.5 w-3.5 text-decathlon-blue" />
              <span className="hidden sm:inline">Chat AI</span>
            </button>
          )}
        </div>
      </div>

      {/* Visual Metric Insight Cards */}
      {aiResult.insights?.length > 0 && (
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {aiResult.insights.map((ins) => (
            <div
              key={ins.label}
              className={`rounded-2xl border p-3 ${
                isBike ? 'border-white/10 bg-white/5' : 'border-indigo-100 bg-white'
              }`}
            >
              <span className="block font-mono text-[10px] uppercase opacity-60">{ins.label}</span>
              <span className="mt-0.5 block font-display text-sm font-extrabold">{ins.value}</span>
            </div>
          ))}
        </div>
      )}

      {/* Module Tabs */}
      <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1" role="tablist">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                active
                  ? isBike
                    ? 'bg-white text-decathlon-navy'
                    : 'bg-decathlon-navy text-white'
                  : isBike
                  ? 'border border-white/15 bg-white/5 text-indigo-100'
                  : 'border border-indigo-100 bg-white text-slate-600'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Contextual Controls */}
      {activeTab === 'vocab' && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {availableTerms.map((item) => (
            <button
              key={item.term}
              type="button"
              onClick={() => setSelectedTerm(item.term)}
              className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                selectedTerm === item.term
                  ? 'bg-decathlon-blue text-white'
                  : isBike
                  ? 'bg-white/10 text-indigo-200'
                  : 'bg-white text-decathlon-navy border border-indigo-100'
              }`}
            >
              {item.term}
            </button>
          ))}
        </div>
      )}

      {activeTab === 'recommend' && (
        <form onSubmit={handleRecommendSubmit} className="mt-3 flex gap-2">
          <input
            type="text"
            value={customNeed}
            onChange={(e) => setCustomNeed(e.target.value)}
            aria-label="Votre besoin sportif"
            className={`flex-1 rounded-xl border px-3.5 py-2 text-xs focus:outline-none sm:text-sm ${
              isBike
                ? 'border-white/20 bg-white/10 text-white'
                : 'border-indigo-200 bg-white text-decathlon-navy'
            }`}
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-decathlon-blue px-4 py-2 text-xs font-bold text-white"
          >
            <Send className="h-3.5 w-3.5" />
            <span>Analyser</span>
          </button>
        </form>
      )}

      {/* Visual Output Card */}
      <div
        aria-live="polite"
        className={`mt-4 rounded-2xl border p-4 sm:p-5 ${
          isBike ? 'border-white/15 bg-slate-950/75' : 'border-indigo-100 bg-white'
        }`}
      >
        {isLoading ? (
          <div className="space-y-2 py-2">
            <div className="ds-skeleton h-3.5 w-2/3 rounded" />
            <div className="ds-skeleton h-3.5 w-full rounded" />
          </div>
        ) : (
          <div className="space-y-3">
            {/* Visual Side-by-Side Product Comparison */}
            {activeTab === 'compare' && comparisonProduct && (
              <div className="grid gap-3 sm:grid-cols-2">
                {[product, comparisonProduct].map((item) => (
                  <div
                    key={item.id}
                    className={`flex items-center gap-3 rounded-2xl border p-3 ${
                      isBike ? 'border-white/10 bg-white/5' : 'border-indigo-100 bg-[#F7F8FE]'
                    }`}
                  >
                    <img
                      src={item.models?.[0]?.images?.[0]}
                      alt={item.shortTitle}
                      className="h-14 w-14 rounded-xl bg-white object-contain p-1"
                    />
                    <div className="text-xs">
                      <span className="block font-extrabold">{item.shortTitle}</span>
                      <span className="font-mono text-[11px] text-indigo-400">
                        {item.weight} · {item.reviews?.notation}/5 ★
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'compare' && aiResult.comparisonRows?.length > 0 && (
              <div className="grid gap-2 sm:grid-cols-2">
                {aiResult.comparisonRows.slice(0, 4).map((r) => (
                  <div
                    key={r.metric}
                    className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs ${
                      isBike ? 'bg-white/5' : 'bg-[#F7F8FE]'
                    }`}
                  >
                    <span className="opacity-65">{r.metric}</span>
                    <span className="font-bold">{r.current}</span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'reviews' && aiResult.prosCons && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-display text-lg font-extrabold">
                    <Star className={`h-5 w-5 ${isBike ? 'fill-indigo-300 text-indigo-300' : 'fill-decathlon-blue text-decathlon-blue'}`} />
                    {product.reviews?.notation}/5
                  </span>
                  <span className="font-mono text-xs opacity-70">
                    {Number(product.reviews?.count || 0).toLocaleString('fr-FR')} avis vérifiés
                  </span>
                </div>

                <div className="grid gap-2.5 sm:grid-cols-2">
                  <div className={`rounded-2xl border p-3 ${isBike ? 'border-indigo-400/25 bg-indigo-500/10' : 'border-indigo-200 bg-[#F4F5FE]'}`}>
                    <span className={`inline-flex items-center gap-1 text-[11px] font-extrabold ${isBike ? 'text-indigo-200' : 'text-decathlon-blue'}`}>
                      <CheckCircle2 className="h-3.5 w-3.5" /> Forces
                    </span>
                    <ul className="mt-1.5 space-y-1 text-xs">
                      {aiResult.prosCons.pros.slice(0, 3).map((p) => (
                        <li key={p}>• {p}</li>
                      ))}
                    </ul>
                  </div>

                  <div className={`rounded-2xl border p-3 ${isBike ? 'border-white/15 bg-white/5' : 'border-slate-200 bg-slate-50'}`}>
                    <span className={`inline-flex items-center gap-1 text-[11px] font-extrabold ${isBike ? 'text-indigo-300' : 'text-decathlon-navy'}`}>
                      <AlertTriangle className="h-3.5 w-3.5" /> Limites
                    </span>
                    <ul className="mt-1.5 space-y-1 text-xs">
                      {aiResult.prosCons.cons.slice(0, 3).map((c) => (
                        <li key={c}>• {c}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {activeTab !== 'reviews' && activeTab !== 'compare' && (
              <AnimatePresence mode="wait">
                <motion.p
                  key={aiResult.text}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="whitespace-pre-line text-xs leading-relaxed sm:text-sm"
                >
                  {aiResult.text}
                </motion.p>
              </AnimatePresence>
            )}

            {/* Footer Actions */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-indigo-200/20 pt-2.5 text-[11px]">
              <span className="font-mono opacity-65">{aiResult.provider}</span>

              <div className="flex items-center gap-2">
                {aiResult.text && speech && (
                  <button
                    type="button"
                    onClick={() => speech.speak(aiResult.text)}
                    className="inline-flex items-center gap-1 font-bold text-decathlon-blue hover:underline"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    <span>Écouter</span>
                  </button>
                )}
                {aiResult.followUps?.[0] && onOpenFloatingAI && (
                  <button
                    type="button"
                    onClick={() => onOpenFloatingAI(aiResult.followUps[0])}
                    className="inline-flex items-center gap-1 rounded-full bg-decathlon-blue/15 px-2.5 py-1 font-bold text-decathlon-blue hover:bg-decathlon-blue hover:text-white"
                  >
                    <span>{aiResult.followUps[0]}</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
