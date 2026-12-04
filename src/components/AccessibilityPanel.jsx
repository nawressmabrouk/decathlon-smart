import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Volume2,
  Square,
  Eye,
  Type,
  Sparkles,
  RotateCcw,
  Keyboard,
} from 'lucide-react';

export default function AccessibilityPanel({
  isOpen,
  onClose,
  settings,
  onToggleSimplified,
  onToggleHighContrast,
  onSetFontSize,
  onResetAll,
  speech,
  audioSummaryText,
}) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="a11y-panel-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            data-surface="a11y-drawer"
            className="flex h-full w-full max-w-md flex-col justify-between overflow-y-auto bg-white p-6 text-slate-900 shadow-2xl"
          >
            <div>
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-decathlon-blue">
                    Niveau 3 • Inclusion
                  </span>
                  <h2 id="a11y-panel-title" className="font-display text-xl font-extrabold">
                    Accessibilité &amp; Lecture Audio
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Fermer le panneau d'accessibilité"
                  className="rounded-xl border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-100"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-6 space-y-6">
                {/* 1. Audio Description (Web Speech API) */}
                <div className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4">
                  <div className="flex items-center gap-2 font-display text-sm font-bold text-slate-900">
                    <Volume2 className="h-4 w-4 text-decathlon-blue" aria-hidden="true" />
                    <span>Description Audio (Synthèse Vocale)</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600">
                    Écoutez la présentation complète et les spécifications clés du produit affiché.
                  </p>

                  {speech.isSupported ? (
                    <div className="mt-3 space-y-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            speech.isSpeaking ? speech.stop() : speech.speak(audioSummaryText)
                          }
                          className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-white transition ${
                            speech.isSpeaking
                              ? 'bg-decathlon-navy hover:bg-decathlon-dark'
                              : 'bg-decathlon-blue hover:bg-decathlon-dark'
                          }`}
                        >
                          {speech.isSpeaking ? (
                            <>
                              <Square className="h-4 w-4 fill-current" aria-hidden="true" />
                              <span>Arrêter la lecture</span>
                            </>
                          ) : (
                            <>
                              <Volume2 className="h-4 w-4" aria-hidden="true" />
                              <span>Écouter la fiche produit</span>
                            </>
                          )}
                        </button>
                      </div>

                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-700">Vitesse de lecture :</span>
                        <div className="flex gap-1.5">
                          {[0.9, 1, 1.2].map((r) => (
                            <button
                              key={r}
                              type="button"
                              onClick={() => speech.setRate(r)}
                              aria-pressed={speech.rate === r}
                              className={`rounded-lg px-2.5 py-1 font-semibold transition ${
                                speech.rate === r
                                  ? 'bg-decathlon-navy text-white'
                                  : 'bg-white text-slate-700 border border-slate-200'
                              }`}
                            >
                              {r}x
                            </button>
                          ))}
                        </div>
                      </div>

                      <div aria-live="polite" className="text-xs font-medium text-decathlon-dark">
                        {speech.isSpeaking ? 'Lecture audio en cours...' : 'Prêt pour la lecture.'}
                      </div>
                    </div>
                  ) : (
                    <p className="mt-2 text-xs text-slate-600">
                      La synthèse vocale n&apos;est pas prise en charge par ce navigateur.
                    </p>
                  )}
                </div>

                {/* 2. Font Size */}
                <div className="rounded-2xl border border-slate-200 p-4">
                  <div className="flex items-center gap-2 font-display text-sm font-bold">
                    <Type className="h-4 w-4 text-decathlon-blue" aria-hidden="true" />
                    <span>Taille du texte</span>
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {[
                      { id: 'normal', label: 'Standard' },
                      { id: 'lg', label: 'Grand (+12%)' },
                      { id: 'xl', label: 'Très grand' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => onSetFontSize(opt.id)}
                        aria-pressed={settings.fontSize === opt.id}
                        className={`rounded-xl border px-3 py-2 text-xs font-bold transition ${
                          settings.fontSize === opt.id
                            ? 'border-decathlon-blue bg-decathlon-blue text-white'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-decathlon-blue'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 3. High Contrast & Simplified Reading */}
                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={onToggleHighContrast}
                    aria-pressed={settings.highContrast}
                    className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left transition ${
                      settings.highContrast
                        ? 'border-decathlon-blue bg-decathlon-sky'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <Eye className="mt-0.5 h-5 w-5 text-decathlon-blue" aria-hidden="true" />
                      <div>
                        <span className="block text-sm font-bold">Mode Contraste Élevé</span>
                        <span className="text-xs text-slate-600">
                          Fond noir pur, texte blanc et contours haute visibilité.
                        </span>
                      </div>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        settings.highContrast
                          ? 'bg-decathlon-blue text-white'
                          : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {settings.highContrast ? 'ACTIF' : 'OFF'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={onToggleSimplified}
                    aria-pressed={settings.simplifiedMode}
                    className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left transition ${
                      settings.simplifiedMode
                        ? 'border-decathlon-blue bg-decathlon-sky'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <Sparkles className="mt-0.5 h-5 w-5 text-decathlon-blue" aria-hidden="true" />
                      <div>
                        <span className="block text-sm font-bold">Mode Lecture Simplifiée</span>
                        <span className="text-xs text-slate-600">
                          Masque les décors secondaires et resserre l&apos;espacement pour aller à
                          l&apos;essentiel.
                        </span>
                      </div>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        settings.simplifiedMode
                          ? 'bg-decathlon-blue text-white'
                          : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {settings.simplifiedMode ? 'ACTIF' : 'OFF'}
                    </span>
                  </button>
                </div>

                {/* Keyboard shortcuts info */}
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600">
                  <div className="flex items-center gap-2 font-bold text-slate-800">
                    <Keyboard className="h-4 w-4 text-decathlon-blue" aria-hidden="true" />
                    <span>Navigation Clavier</span>
                  </div>
                  <p className="mt-1.5 leading-relaxed">
                    Utilisez <kbd className="rounded border bg-white px-1.5 py-0.5">Tab</kbd> pour
                    parcourir les contrôles,{' '}
                    <kbd className="rounded border bg-white px-1.5 py-0.5">Entrée</kbd> /{' '}
                    <kbd className="rounded border bg-white px-1.5 py-0.5">Espace</kbd> pour activer
                    et les flèches <kbd className="rounded border bg-white px-1.5 py-0.5">←</kbd>{' '}
                    <kbd className="rounded border bg-white px-1.5 py-0.5">→</kbd> dans la galerie
                    photo.
                  </p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onResetAll}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Réinitialiser les réglages</span>
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
