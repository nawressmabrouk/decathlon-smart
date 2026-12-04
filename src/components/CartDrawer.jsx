import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, ShoppingBag, CheckCircle2, Plus, Minus } from 'lucide-react';
import { formatPrice } from '../utils/formatters';

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const total = items.reduce((sum, item) => sum + Number(item.price || 0) * (item.quantity || 1), 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/55 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-drawer-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            data-surface="cart-drawer"
            className="flex h-full w-full max-w-md flex-col justify-between bg-white p-6 text-decathlon-navy shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-indigo-100 pb-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-decathlon-blue">
                  <ShoppingBag className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 id="cart-drawer-title" className="font-display text-xl font-extrabold">
                  Votre Panier ({items.length})
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fermer le panier"
                className="rounded-xl border border-indigo-100 p-2 text-slate-600 transition hover:bg-indigo-50"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="my-4 flex-1 space-y-3 overflow-y-auto">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center text-slate-500">
                  <ShoppingBag className="h-12 w-12 text-indigo-200" aria-hidden="true" />
                  <p className="mt-3 text-sm font-bold text-decathlon-navy">
                    Votre panier est vide.
                  </p>
                  <p className="mt-1 max-w-xs text-xs text-slate-500">
                    Ajoutez les Chaussettes RS 100 ou le Van Rysel GRVL AF pour tester le récapitulatif.
                  </p>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.cartKey}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-indigo-100 bg-[#F7F8FE] p-3.5"
                  >
                    {item.image && (
                      <img
                        src={item.image}
                        alt=""
                        className="h-14 w-14 shrink-0 rounded-xl bg-white object-contain p-1"
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <span className="block truncate font-display text-sm font-bold text-decathlon-navy">
                        {item.name}
                      </span>
                      {item.meta && (
                        <span className="mt-0.5 block text-xs text-slate-500">{item.meta}</span>
                      )}
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <span className="text-xs font-extrabold text-decathlon-blue">
                          {formatPrice((item.price || 0) * (item.quantity || 1))}
                        </span>
                        {onUpdateQuantity && (
                          <div className="flex items-center gap-1 rounded-lg border border-indigo-100 bg-white px-1 py-0.5">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.cartKey, (item.quantity || 1) - 1)}
                              aria-label="Diminuer la quantité"
                              className="p-1 text-slate-600 hover:text-decathlon-blue"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-[1.25rem] text-center font-mono text-xs font-bold">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.cartKey, (item.quantity || 1) + 1)}
                              aria-label="Augmenter la quantité"
                              className="p-1 text-slate-600 hover:text-decathlon-blue"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.cartKey)}
                      aria-label={`Supprimer ${item.name}`}
                      className="rounded-lg p-1.5 text-slate-400 transition hover:bg-indigo-50 hover:text-decathlon-blue"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-indigo-100 pt-4">
                <div className="flex items-center justify-between text-base font-extrabold">
                  <span>Total estimé</span>
                  <span className="font-display text-2xl text-decathlon-blue">
                    {formatPrice(total)}
                  </span>
                </div>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-decathlon-blue">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>Simulation e-commerce · Prix issus des fiches JSON</span>
                </p>
                <div className="mt-4 flex gap-2">
                  <button
                    type="button"
                    onClick={onClearCart}
                    className="rounded-xl border border-slate-200 px-4 py-3 text-xs font-bold text-slate-600 transition hover:bg-slate-100"
                  >
                    Vider
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 rounded-xl bg-decathlon-navy px-4 py-3 text-sm font-bold text-white transition hover:bg-decathlon-blue"
                  >
                    Continuer l&apos;exploration
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
