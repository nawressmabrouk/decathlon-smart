import React from 'react';
import { ShieldCheck, Sparkles } from 'lucide-react';

export default function Footer({ onNavigateHome, onOpenAI }) {
  return (
    <footer
      data-surface="footer"
      className="border-t border-indigo-100 bg-[#F7F8FE] py-10 text-xs text-slate-600"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-4 sm:flex-row sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onNavigateHome}
          data-brand-logo
          className="flex items-center gap-3 text-left transition hover:opacity-85"
          aria-label="Retour à l'accueil Decathlon Smart"
        >
          <img
            src="/images/decathlon-logo.png"
            alt="Decathlon"
            width={198}
            height={36}
            className="h-6 w-auto object-contain"
          />
          <span className="hidden border-l border-indigo-200 pl-3 text-[11px] font-medium text-slate-400 sm:inline">
            Every Product Has Its Own Experience.
          </span>
        </button>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {onOpenAI && (
            <button
              type="button"
              onClick={() => onOpenAI()}
              className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-white px-3.5 py-1.5 font-bold text-decathlon-blue transition hover:bg-decathlon-blue hover:text-white"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>DECATHLON AI Advisor</span>
            </button>
          )}

          <div className="flex items-center gap-2 text-center sm:text-right">
            <ShieldCheck className="h-4 w-4 shrink-0 text-decathlon-blue" aria-hidden="true" />
            <span>
             
              <code>velo.json</code>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
