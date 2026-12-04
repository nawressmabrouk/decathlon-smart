import React from 'react';
import { motion } from 'framer-motion';
import {
  Accessibility,
  Home,
  ShoppingBag,
  Sparkles,
  Bike,
  Footprints,
  Layers,
  Bot,
} from 'lucide-react';

export default function Navbar({
  currentView,
  onNavigateHome,
  onNavigateProduct,
  products,
  selectedProduct,
  onSelectProduct,
  cartCount,
  onOpenCart,
  onToggleA11y,
  onOpenAI,
  a11ySettings,
}) {
  const isBikeTheme = currentView === 'product' && selectedProduct?.themeKey === 'bike';
  const hasA11yActive =
    a11ySettings.highContrast || a11ySettings.simplifiedMode || a11ySettings.fontSize !== 'normal';

  return (
    <header
      data-surface="navbar"
      className="sticky top-0 z-40 border-b border-indigo-100/90 bg-white/88 text-decathlon-navy backdrop-blur-xl transition-colors"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-xl focus:bg-decathlon-blue focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Aller au contenu principal
      </a>

      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <button
          type="button"
          onClick={onNavigateHome}
          data-brand-logo
          className="group flex shrink-0 items-center gap-2.5 text-left focus:outline-none"
          aria-label="Retour à l'accueil DECATHLON SMART"
        >
          <img
            src="/images/decathlon-logo.png"
            alt="Decathlon"
            width={198}
            height={36}
            className="h-6 w-auto object-contain transition-transform group-hover:scale-[1.03] sm:h-7 md:h-8"
          />
          <span className="hidden rounded-full bg-indigo-50 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-decathlon-blue sm:inline-block">
            SMART
          </span>
        </button>

        {/* Center: Instant Caméléon Switcher */}
        <nav
          aria-label="Navigation principale et sélecteur Caméléon"
          className="flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            onClick={onNavigateHome}
            className={`relative inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
              currentView === 'home'
                ? 'bg-decathlon-navy text-white shadow-sm'
                : 'text-slate-600 hover:bg-indigo-50 hover:text-decathlon-blue'
            }`}
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            <span>Accueil</span>
          </button>

          <div
            className="flex items-center rounded-2xl border border-indigo-100 bg-[#F4F5FE] p-1"
            role="group"
            aria-label="Basculer entre les produits Caméléon"
          >
            {products.map((p) => {
              const active = currentView === 'product' && selectedProduct?.id === p.id;
              const Icon = p.themeKey === 'bike' ? Bike : Footprints;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    onSelectProduct(p.id);
                    onNavigateProduct();
                  }}
                  aria-pressed={active}
                  className={`relative inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition sm:text-sm ${
                    active ? 'text-white' : 'text-slate-600 hover:text-decathlon-navy'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="navActiveProductPill"
                      className={`absolute inset-0 rounded-xl shadow-sm ${
                        p.themeKey === 'bike' ? 'bg-decathlon-navy' : 'bg-decathlon-blue'
                      }`}
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    />
                  )}
                  <Icon className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
                  <span className="relative z-10">{p.shortTitle}</span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Right Actions: AI, Accessibility & Cart */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenAI?.()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-2 text-xs font-bold text-decathlon-blue transition hover:bg-decathlon-blue hover:text-white sm:text-sm"
            aria-label="Ouvrir DECATHLON AI"
          >
            <Bot className="h-4 w-4" aria-hidden="true" />
            <span className="hidden lg:inline">AI Advisor</span>
          </button>

          <button
            type="button"
            onClick={onToggleA11y}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition sm:text-sm ${
              hasA11yActive
                ? 'border-decathlon-blue bg-decathlon-blue/15 text-decathlon-blue'
                : 'border-indigo-100 bg-white text-slate-700 hover:border-decathlon-blue hover:text-decathlon-blue'
            }`}
            aria-label="Ouvrir le panneau d'accessibilité et lecture audio"
          >
            <Accessibility className="h-4 w-4" aria-hidden="true" />
            <span className="hidden md:inline">Accessibilité</span>
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="relative inline-flex items-center gap-1.5 rounded-xl bg-decathlon-navy px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-decathlon-blue sm:text-sm"
            aria-label={`Ouvrir le panier (${cartCount} article${cartCount > 1 ? 's' : ''})`}
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Panier</span>
            <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-decathlon-blue px-1.5 text-[11px] font-extrabold text-white">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Mode indicator strip */}
      {currentView === 'product' && (
        <div
          className={`border-t px-4 py-1.5 text-center text-[11px] font-semibold transition-colors ${
            isBikeTheme
              ? 'border-indigo-950/20 bg-[#0E1234] text-indigo-200'
              : 'border-indigo-100 bg-[#F4F5FE] text-decathlon-dark'
          }`}
        >
          <span className="inline-flex items-center gap-1.5">
            <Layers className="h-3.5 w-3.5 text-decathlon-blue" aria-hidden="true" />
            <span>
              Mode Caméléon actif :{' '}
              <strong>
                {isBikeTheme
                  ? 'Cockpit Ingénierie Gravel (Van Rysel GRVL AF)'
                  : 'Studio Textile Confort & Couleurs (Chaussettes RS 100)'}
              </strong>
            </span>
            <Sparkles className="non-essential-visual h-3 w-3 text-indigo-400" aria-hidden="true" />
          </span>
        </div>
      )}
    </header>
  );
}
