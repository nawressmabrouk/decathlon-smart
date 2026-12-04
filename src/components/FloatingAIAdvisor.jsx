import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bot,
  X,
  Send,
  Sparkles,
  Volume2,
  Trash2,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { runSmartAI } from '../services/aiService';
import { formatPrice } from '../utils/formatters';

const LEVEL_OPTIONS = [
  { id: 'beginner', label: 'Débutant' },
  { id: 'intermediate', label: 'Intermédiaire' },
  { id: 'expert', label: 'Expert' },
];

function buildInitialMessage(product, activeModel, activeSku) {
  const isBike = product.themeKey === 'bike';
  return {
    id: `welcome-${product.id}`,
    role: 'assistant',
    text: isBike
      ? `Prêt pour votre briefing ${product.shortTitle}. Posez une question sur la taille, la transmission ou le Tubeless.`
      : `Prêt pour votre guide ${product.shortTitle}. Comparez les coloris, pointures ou usages.`,
    productCard: {
      title: product.shortTitle,
      image: activeModel?.images?.[0] || product.models?.[0]?.images?.[0],
      price: formatPrice(activeSku?.price ?? product.models?.[0]?.skus?.[0]?.price),
      rating: `${product.reviews?.notation}/5 ★`,
    },
    provider: 'Fiche officielle vérifiée',
    followUps: isBike
      ? ['Taille pour 178 cm ?', 'Passage Tubeless ?', 'Forces & limites ?']
      : ['4 coloris ?', 'Tennis / Padel ?', 'Pointure 39/42 ?'],
  };
}

export default function FloatingAIAdvisor({
  isOpen,
  onToggle,
  onClose,
  product,
  comparisonProduct,
  activeModel,
  activeSku,
  pendingPrompt,
  onConsumePendingPrompt,
  speech,
}) {
  const [level, setLevel] = useState('intermediate');
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messagesByProduct, setMessagesByProduct] = useState({});
  const scrollRef = useRef(null);

  const messages =
    messagesByProduct[product.id] || [buildInitialMessage(product, activeModel, activeSku)];

  const appendMessage = (productId, msg) => {
    setMessagesByProduct((prev) => {
      const current = prev[productId] || [buildInitialMessage(product, activeModel, activeSku)];
      return {
        ...prev,
        [productId]: [...current, msg],
      };
    });
  };

  const sendQuery = async (rawText) => {
    const clean = rawText.trim();
    if (!clean || isTyping) return;

    const targetProduct = product;
    appendMessage(targetProduct.id, {
      id: `user-${Date.now()}`,
      role: 'user',
      text: clean,
    });
    setInput('');
    setIsTyping(true);

    try {
      const history = (messagesByProduct[targetProduct.id] || []).slice(-4).map((m) => ({
        role: m.role,
        content: m.text,
      }));

      const res = await runSmartAI({
        task: 'chat',
        product: targetProduct,
        comparisonProduct,
        activeModel,
        activeSku,
        level,
        message: clean,
        conversationHistory: history,
      });

      appendMessage(targetProduct.id, {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        text: res.text,
        provider: res.provider,
        insights: res.insights,
        followUps: res.followUps,
      });
    } catch {
      appendMessage(targetProduct.id, {
        id: `err-${Date.now()}`,
        role: 'assistant',
        text: 'Service IA indisponible. Consultez les fiches visuelles de la page.',
        provider: 'Hors-ligne',
      });
    } finally {
      setIsTyping(false);
    }
  };

  useEffect(() => {
    if (isOpen && pendingPrompt) {
      const promptToRun = pendingPrompt;
      onConsumePendingPrompt?.();
      sendQuery(promptToRun);
    }
  }, [isOpen, pendingPrompt]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages.length, isTyping, isOpen]);

  const resetChat = () => {
    setMessagesByProduct((prev) => ({
      ...prev,
      [product.id]: [buildInitialMessage(product, activeModel, activeSku)],
    }));
  };

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.96 }}
            onClick={onToggle}
            aria-label="Ouvrir DECATHLON AI"
            data-surface="floating-ai-button"
            className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full border border-indigo-300/60 bg-gradient-to-r from-[#0E1234] via-[#161D56] to-[#3643BA] py-2.5 pl-2.5 pr-4 text-white shadow-glow backdrop-blur-xl"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-decathlon-blue">
              <span className="animate-pulse-ring absolute inset-0 rounded-full bg-indigo-400 opacity-60" />
              <Bot className="relative h-5 w-5 text-white" />
            </span>
            <span className="font-display text-xs font-extrabold">DECATHLON AI</span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            role="dialog"
            aria-modal="false"
            aria-label="DECATHLON AI — Your Smart Sports Advisor"
            data-surface="floating-ai-panel"
            className="fixed bottom-4 right-4 z-50 flex h-[min(600px,82vh)] w-[calc(100vw-2rem)] max-w-[420px] flex-col overflow-hidden rounded-[2rem] border border-indigo-200/80 bg-white/95 shadow-2xl backdrop-blur-2xl"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#0E1234] via-[#161D56] to-[#232E95] px-5 py-3.5 text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15">
                    <Bot className="h-5 w-5 text-indigo-300" />
                  </span>
                  <div>
                    <h2 className="font-display text-sm font-extrabold">DECATHLON AI</h2>
                    <span className="block font-mono text-[10px] text-indigo-200">
                      {product.shortTitle}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={resetChat}
                    aria-label="Réinitialiser"
                    className="rounded-xl p-1.5 text-indigo-200 hover:bg-white/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Fermer"
                    className="rounded-xl p-1.5 text-indigo-200 hover:bg-white/10"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-2.5 flex gap-1 rounded-xl bg-white/10 p-1">
                {LEVEL_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setLevel(opt.id)}
                    className={`flex-1 rounded-lg py-1 text-[11px] font-bold transition ${
                      level === opt.id ? 'bg-white text-decathlon-navy' : 'text-indigo-100'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Thread */}
            <div
              ref={scrollRef}
              className="flex-1 space-y-3 overflow-y-auto bg-gradient-to-b from-[#F4F5FE] to-white p-4"
            >
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                      msg.role === 'user'
                        ? 'rounded-br-sm bg-decathlon-blue text-white'
                        : 'rounded-bl-sm border border-indigo-100 bg-white text-decathlon-navy shadow-sm'
                    }`}
                  >
                    {/* Visual Mini Product Card inside Welcome */}
                    {msg.productCard && (
                      <div className="mb-2.5 flex items-center gap-2.5 rounded-xl bg-[#F4F5FE] p-2">
                        <img
                          src={msg.productCard.image}
                          alt={msg.productCard.title}
                          className="studio-blend h-11 w-11 rounded-lg bg-white object-contain p-1"
                        />
                        <div className="min-w-0 flex-1">
                          <span className="block truncate font-display text-xs font-extrabold">
                            {msg.productCard.title}
                          </span>
                          <span className="font-mono text-[10px] font-bold text-decathlon-blue">
                            {msg.productCard.price} · {msg.productCard.rating}
                          </span>
                        </div>
                      </div>
                    )}

                    <p className="whitespace-pre-line">{msg.text}</p>

                    {msg.role === 'assistant' && msg.insights?.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1">
                        {msg.insights.slice(0, 3).map((ins) => (
                          <span
                            key={ins.label}
                            className="rounded-md bg-indigo-50 px-2 py-0.5 text-[10px] font-bold text-decathlon-blue"
                          >
                            {ins.value}
                          </span>
                        ))}
                      </div>
                    )}

                    {msg.role === 'assistant' && (
                      <div className="mt-1.5 flex items-center justify-between text-[10px] text-slate-400">
                        <span className="inline-flex items-center gap-1">
                          <ShieldCheck className="h-3 w-3 text-decathlon-blue" />
                          {msg.provider}
                        </span>
                        {speech && (
                          <button
                            type="button"
                            onClick={() => speech.speak(msg.text)}
                            className="inline-flex items-center gap-1 font-bold text-decathlon-blue"
                          >
                            <Volume2 className="h-3 w-3" />
                            <span>Audio</span>
                          </button>
                        )}
                      </div>
                    )}
                  </div>

                  {msg.role === 'assistant' && msg.followUps?.length > 0 && (
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {msg.followUps.map((f) => (
                        <button
                          key={f}
                          type="button"
                          onClick={() => sendQuery(f)}
                          className="inline-flex items-center gap-1 rounded-full border border-indigo-200 bg-white px-2.5 py-1 text-[11px] font-bold text-decathlon-blue hover:bg-decathlon-blue hover:text-white"
                        >
                          <span>{f}</span>
                          <ArrowRight className="h-2.5 w-2.5" />
                        </button>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}

              {isTyping && (
                <div className="inline-flex items-center gap-1.5 rounded-2xl border border-indigo-100 bg-white px-3.5 py-2.5">
                  <Sparkles className="h-3.5 w-3.5 text-decathlon-blue" />
                  <span className="flex gap-1">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-decathlon-blue [animation-delay:-0.3s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-decathlon-blue [animation-delay:-0.15s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-decathlon-blue" />
                  </span>
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendQuery(input);
              }}
              className="border-t border-indigo-100 bg-white p-3"
            >
              <div className="flex items-center gap-2 rounded-2xl border border-indigo-200 bg-[#F7F8FE] p-1">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Taille, avis, technique..."
                  className="flex-1 bg-transparent px-3 py-1.5 text-xs text-decathlon-navy focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  aria-label="Envoyer"
                  className="flex h-8 w-8 items-center justify-center rounded-xl bg-decathlon-blue text-white disabled:opacity-40"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
