import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  Crosshair,
  ZoomIn,
  ZoomOut,
  Bot,
  Eye,
  EyeOff,
  RotateCw,
  ChevronDown,
} from 'lucide-react';

const BIKE_HOTSPOTS = [
  {
    id: 'cockpit',
    label: 'Cockpit Flare 16°',
    x: 70,
    y: 35,
    metric: 'Alu 6061 · Reach 70 mm',
    macroIndex: 7,
    detail: 'Cintre Ø31,8 mm · Flare 16° · Drop 130 mm.',
    aiQuery: 'Explique-moi le cintre flare 16° et la potence sur le GRVL AF.',
  },
  {
    id: 'fork',
    label: 'Fourche Carbone',
    x: 70,
    y: 54,
    metric: '3 inserts bikepacking',
    macroIndex: 8,
    detail: 'Pivot aluminium · pneus jusqu’à 50 mm.',
    aiQuery: 'Que peut-on fixer sur la fourche carbone du GRVL AF ?',
  },
  {
    id: 'brakes',
    label: 'Disques 160 mm',
    x: 75,
    y: 64,
    metric: 'SRAM Apex D1 Flatmount',
    macroIndex: 8,
    detail: 'Freinage hydraulique Centerlock · plaquettes organiques.',
    aiQuery: 'Comment fonctionnent les freins hydrauliques SRAM Apex 160 mm ?',
  },
  {
    id: 'crankset',
    label: 'Mono-plateau 40T',
    x: 45,
    y: 66,
    metric: 'DUB WIDE · BSA 68 mm',
    macroIndex: 6,
    detail: 'Manivelles 165 / 172,5 / 175 mm selon taille.',
    aiQuery: 'Pourquoi un boîtier BSA 68 mm et un mono-plateau 40T ?',
  },
  {
    id: 'drivetrain',
    label: 'SRAM Apex 1×12',
    x: 24,
    y: 64,
    metric: 'Cassette XPLR 11/44T',
    macroIndex: 6,
    detail: 'Dérailleur Apex 12v · chaîne 114 maillons.',
    aiQuery: 'Explique la transmission SRAM Apex 1x12 (40T / 11-44T).',
  },
  {
    id: 'saddle',
    label: 'Selle & Tige Flex',
    x: 34,
    y: 32,
    metric: 'Ø27,2 mm · Confort 30°',
    macroIndex: 9,
    detail: 'Selle 155×250 mm · tige Alu filtrant les chocs.',
    aiQuery: 'Comment la tige de selle 27,2 mm filtre-t-elle les vibrations ?',
  },
  {
    id: 'wheels',
    label: 'Roues 6069 & 45c',
    x: 19,
    y: 49,
    metric: 'Tubeless Ready · 1877 g',
    macroIndex: 10,
    detail: 'Pneus Hutchinson Touareg 700×45 mm (2,5–3,5 bar).',
    aiQuery: 'Comment passer les roues Alu 6069 en Tubeless ?',
  },
];

const SOCKS_ZONES = [
  {
    id: 'cuff',
    label: 'Tige Mi-Mollet',
    x: 46,
    y: 28,
    metric: '1% Élasthanne',
    macroIndex: 1,
    detail: 'Maintien formé sans glissement.',
    aiQuery: 'Comment la tige haute et le 1% d’élasthanne maintiennent-ils la chaussette ?',
  },
  {
    id: 'cotton',
    label: 'Coton 79%',
    x: 44,
    y: 55,
    metric: 'Maille douce',
    macroIndex: 2,
    detail: '79% Coton · 18% Polyester respirant.',
    aiQuery: 'Pourquoi 79% coton et 18% polyester sur ces chaussettes RS 100 ?',
  },
  {
    id: 'heel',
    label: 'Bouclette Talon',
    x: 33,
    y: 62,
    metric: 'Anti-irritations',
    macroIndex: 3,
    detail: 'Renfort épais amortissant sous le talon.',
    aiQuery: 'Explique-moi le rôle de la bouclette sous le talon et la pointe.',
  },
  {
    id: 'toe',
    label: 'Pointe Renforcée',
    x: 58,
    y: 74,
    metric: 'Tests abrasion',
    macroIndex: 2,
    detail: 'Protection orteils & plante des pieds.',
    aiQuery: 'Ces renforts conviennent-ils au padel ou au tennis loisir ?',
  },
];

// Orbit order through real studio angles
const BIKE_ORBIT_ANGLES = [1, 0, 3, 6, 7, 8, 9, 2];

export default function ProductStage3D({
  product,
  activeModel,
  activeSize,
  onSelectModel,
  onAskAI,
}) {
  const images = activeModel?.images || [];
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxZoomed, setLightboxZoomed] = useState(false);
  const [showHotspots, setShowHotspots] = useState(true);
  const [activeHotspotId, setActiveHotspotId] = useState(null);
  const [showHotspotDetail, setShowHotspotDetail] = useState(false);
  const [zoomHover, setZoomHover] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [isAutoOrbit, setIsAutoOrbit] = useState(false);

  const isBike = product.themeKey === 'bike';
  const stageRef = useRef(null);
  const dragStartX = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 24 });
  const rotateY = useTransform(smoothX, [0, 1], [-6, 6]);
  const rotateX = useTransform(smoothY, [0, 1], [6, -6]);

  useEffect(() => {
    if (!isLightboxOpen) return;
    const onKey = (e) => e.key === 'Escape' && setIsLightboxOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isLightboxOpen]);

  useEffect(() => {
    setActiveIndex(0);
    setActiveHotspotId(isBike ? BIKE_HOTSPOTS[0].id : SOCKS_ZONES[2].id);
    setShowHotspotDetail(false);
    setZoomHover(false);
    setIsAutoOrbit(false);
  }, [activeModel?.modelId, product.id, isBike]);

  const orbitIndices = isBike
    ? BIKE_ORBIT_ANGLES.filter((i) => i < images.length)
    : images.map((_, i) => i);

  // Optional auto-orbit preview across real camera angles
  useEffect(() => {
    if (!isAutoOrbit || orbitIndices.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prevIdx) => {
        const pos = orbitIndices.indexOf(prevIdx);
        const nextPos = (pos + 1) % orbitIndices.length;
        return orbitIndices[nextPos];
      });
    }, 1500);
    return () => clearInterval(timer);
  }, [isAutoOrbit, orbitIndices.length]);

  const safeIndex = activeIndex < images.length ? activeIndex : 0;
  const prev = () => setActiveIndex((safeIndex - 1 + images.length) % images.length);
  const next = () => setActiveIndex((safeIndex + 1) % images.length);

  const handleStageMouseMove = (e) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const xPct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const yPct = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    mouseX.set(xPct);
    mouseY.set(yPct);
    if (zoomHover) {
      setZoomOrigin({ x: xPct * 100, y: yPct * 100 });
    }
  };

  const handlePointerDown = (e) => {
    if (zoomHover) return;
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e) => {
    if (dragStartX.current === null || zoomHover) return;
    const dx = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(dx) > 40) {
      setIsAutoOrbit(false);
      if (dx < 0) next();
      else prev();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') prev();
    if (e.key === 'ArrowRight') next();
  };

  if (!images.length) return null;

  const hotspotsList = isBike ? BIKE_HOTSPOTS : SOCKS_ZONES;
  const activeHotspot = hotspotsList.find((h) => h.id === activeHotspotId) || hotspotsList[0];
  const activeMacroImg = images[activeHotspot?.macroIndex] || images[0];

  const showPinsOnImage =
    showHotspots &&
    !zoomHover &&
    ((isBike && safeIndex === 0) || (!isBike && safeIndex === 1 && images.length >= 4));

  const getBikeAngleLabel = (idx) => {
    const labels = [
      'Profil',
      '3/4 Avant',
      'Gravel Live',
      '3/4 Arrière',
      'Tailles',
      'Géométrie',
      'Transmission',
      'Cockpit',
      'Fourche',
      'Selle',
      'Cadre',
      'Détail',
    ];
    return labels[idx] || `Vue ${idx + 1}`;
  };

  const socksAuraColor = (() => {
    const hex = (activeModel?.colorHex || '#3643BA').toLowerCase();
    if (hex === '#000000' || hex === '#2c2b2e') return 'from-indigo-100 via-white to-slate-100';
    return 'from-indigo-100 via-white to-[#ECEEFE]';
  })();

  const orbitPos = Math.max(0, orbitIndices.indexOf(safeIndex));

  return (
    <div
      onKeyDown={handleKeyDown}
      tabIndex={0}
      aria-label="Scène interactive produit 3D"
      className="focus:outline-none"
    >
      {/* Main 3D Stage */}
      <div className="perspective-1200">
        <motion.div
          ref={stageRef}
          onMouseMove={handleStageMouseMove}
          onMouseLeave={() => {
            mouseX.set(0.5);
            mouseY.set(0.5);
          }}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          style={
            shouldReduceMotion || zoomHover
              ? undefined
              : { rotateX, rotateY, transformStyle: 'preserve-3d' }
          }
          data-surface="gallery-main"
          className={`relative select-none overflow-hidden rounded-[2.25rem] border transition-colors duration-500 ${
            isBike
              ? 'border-indigo-200/80 bg-gradient-to-br from-white via-[#F4F5FE] to-[#E5E7FB] shadow-tech'
              : `border-indigo-100 bg-gradient-to-br ${socksAuraColor} shadow-card`
          }`}
        >
          {/* Floating Minimal Top Bar */}
          <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 px-4 pt-4 sm:px-6">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-decathlon-navy px-3 py-1 font-mono text-[11px] font-bold text-indigo-200">
                <RotateCw className={`h-3 w-3 ${isAutoOrbit ? 'animate-spin' : ''}`} />
                {isBike ? getBikeAngleLabel(safeIndex) : `Vue ${safeIndex + 1}/${images.length}`}
              </span>

              {isBike && activeSize && (
                <span className="rounded-full bg-decathlon-blue px-3 py-1 font-mono text-[11px] font-bold text-white">
                  {activeSize}
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5">
              {/* Auto-Orbit Toggle */}
              <button
                type="button"
                onClick={() => setIsAutoOrbit((v) => !v)}
                aria-pressed={isAutoOrbit}
                className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 font-mono text-[11px] font-bold transition ${
                  isAutoOrbit
                    ? 'border-decathlon-blue bg-decathlon-blue text-white'
                    : 'border-indigo-100 bg-white/90 text-decathlon-navy hover:border-decathlon-blue'
                }`}
              >
                <RotateCw className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">360°</span>
              </button>

              {/* Hotspots Toggle */}
              {(isBike || images.length >= 4) && (
                <button
                  type="button"
                  onClick={() => {
                    setIsAutoOrbit(false);
                    if (isBike && safeIndex !== 0) setActiveIndex(0);
                    if (!isBike && safeIndex !== 1 && images.length >= 4) setActiveIndex(1);
                    setShowHotspots((v) => !v);
                  }}
                  aria-pressed={showHotspots}
                  className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-bold transition ${
                    showHotspots
                      ? 'border-decathlon-blue bg-decathlon-blue text-white'
                      : 'border-indigo-100 bg-white/90 text-decathlon-navy hover:border-decathlon-blue'
                  }`}
                >
                  {showHotspots ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                  <span className="hidden sm:inline">{isBike ? 'Hotspots' : 'Zones'}</span>
                </button>
              )}

              {/* Hover Zoom Toggle */}
              <button
                type="button"
                onClick={() => setZoomHover((v) => !v)}
                aria-pressed={zoomHover}
                aria-label="Zoom interactif"
                className={`rounded-xl border p-1.5 transition ${
                  zoomHover
                    ? 'border-decathlon-blue bg-decathlon-blue text-white'
                    : 'border-indigo-100 bg-white/90 text-decathlon-navy hover:border-decathlon-blue'
                }`}
              >
                {zoomHover ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
              </button>

              {/* Fullscreen */}
              <button
                type="button"
                onClick={() => {
                  setLightboxZoomed(false);
                  setIsLightboxOpen(true);
                }}
                aria-label="Plein écran"
                className="rounded-xl border border-indigo-100 bg-white/90 p-1.5 text-decathlon-navy transition hover:bg-decathlon-blue hover:text-white"
              >
                <Maximize2 className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Giant Studio Stage */}
          <div className="relative mx-auto flex aspect-[4/3] items-center justify-center px-3 py-3 sm:px-8 sm:py-5">
            <div
              aria-hidden="true"
              className="non-essential-visual pointer-events-none absolute bottom-5 h-8 w-3/4 rounded-full bg-decathlon-navy/10 blur-2xl"
            />

            <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-2xl">
              <AnimatePresence mode="wait">
                <motion.img
                  key={images[safeIndex]}
                  src={images[safeIndex]}
                  alt={`${product.name} - vue ${safeIndex + 1}`}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  draggable={false}
                  onClick={() => !zoomHover && setIsLightboxOpen(true)}
                  style={
                    zoomHover
                      ? {
                          transform: 'scale(1.9)',
                          transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                        }
                      : { transform: 'translateZ(26px)' }
                  }
                  className={`max-h-full max-w-full object-contain transition-transform duration-150 ${
                    safeIndex === 0 || (isBike && safeIndex !== 2) ? 'studio-blend' : 'rounded-2xl'
                  } ${zoomHover ? 'cursor-crosshair' : 'cursor-grab active:cursor-grabbing'}`}
                />
              </AnimatePresence>

              {/* Component Hotspots */}
              {showPinsOnImage && (
                <div className="pointer-events-none absolute inset-0 z-20">
                  {hotspotsList.map((spot) => {
                    const isSelected = activeHotspot?.id === spot.id;
                    return (
                      <button
                        key={spot.id}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveHotspotId(spot.id);
                          setShowHotspotDetail(false);
                        }}
                        aria-label={spot.label}
                        aria-pressed={isSelected}
                        style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                        className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                      >
                        <span className="relative flex h-7 w-7 items-center justify-center">
                          <span
                            className={`animate-pulse-ring absolute inline-flex h-full w-full rounded-full ${
                              isSelected ? 'bg-decathlon-blue' : 'bg-indigo-400'
                            }`}
                          />
                          <span
                            className={`relative flex h-6 w-6 items-center justify-center rounded-full border-2 border-white shadow-md transition-transform ${
                              isSelected
                                ? 'scale-125 bg-decathlon-blue text-white'
                                : 'bg-decathlon-navy/90 text-white hover:scale-110 hover:bg-decathlon-blue'
                            }`}
                          >
                            <Crosshair className="h-3 w-3" />
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setIsAutoOrbit(false);
                    prev();
                  }}
                  aria-label="Image précédente"
                  className="absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full border border-indigo-100 bg-white/90 p-2 text-decathlon-navy shadow-md backdrop-blur transition hover:bg-decathlon-blue hover:text-white"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsAutoOrbit(false);
                    next();
                  }}
                  aria-label="Image suivante"
                  className="absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full border border-indigo-100 bg-white/90 p-2 text-decathlon-navy shadow-md backdrop-blur transition hover:bg-decathlon-blue hover:text-white"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>

          {/* 360 Orbit Angle Scrubber */}
          <div className="relative z-20 flex items-center gap-3 border-t border-indigo-100/70 bg-white/75 px-5 py-2.5 backdrop-blur">
            <span className="shrink-0 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Angle Orbit
            </span>
            <input
              type="range"
              aria-label="Rotation multi-angles"
              min={0}
              max={Math.max(0, orbitIndices.length - 1)}
              value={orbitPos}
              onChange={(e) => {
                setIsAutoOrbit(false);
                const target = orbitIndices[Number(e.target.value)];
                if (target !== undefined) setActiveIndex(target);
              }}
              className="flex-1 accent-[#3643BA]"
            />
            {!isBike && product.models?.length > 1 && (
              <div className="flex items-center gap-1.5">
                {product.models.map((m) => (
                  <button
                    key={m.modelId}
                    type="button"
                    onClick={() => onSelectModel?.(m.modelId)}
                    aria-label={m.colorLabel}
                    className={`h-4 w-4 rounded-full border transition ${
                      m.modelId === activeModel?.modelId
                        ? 'scale-125 border-decathlon-blue ring-2 ring-decathlon-blue/30'
                        : 'border-slate-300 opacity-75 hover:opacity-100'
                    }`}
                    style={{ backgroundColor: m.colorHex }}
                  />
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Visual Hotspot Macro Card (Image + Metric + Ask AI, minimal text!) */}
      {showHotspots && activeHotspot && (
        <motion.div
          key={activeHotspot.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          data-surface="hotspot-inspector"
          className={`mt-3 rounded-3xl border p-3.5 shadow-sm ${
            isBike
              ? 'border-indigo-200/60 bg-decathlon-navy text-white'
              : 'border-indigo-100 bg-white text-decathlon-navy'
          }`}
        >
          <div className="no-scrollbar mb-3 flex gap-1.5 overflow-x-auto pb-0.5">
            {hotspotsList.map((spot) => {
              const selected = spot.id === activeHotspot.id;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => {
                    setActiveHotspotId(spot.id);
                    setShowHotspotDetail(false);
                    if (isBike && safeIndex !== 0) setActiveIndex(0);
                    if (!isBike && safeIndex !== 1 && images.length >= 4) setActiveIndex(1);
                  }}
                  className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-bold transition ${
                    selected
                      ? 'bg-decathlon-blue text-white'
                      : isBike
                      ? 'bg-white/10 text-indigo-200 hover:bg-white/20'
                      : 'bg-indigo-50 text-slate-600 hover:bg-indigo-100'
                  }`}
                >
                  {spot.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3.5">
            {/* Real Macro Component Thumbnail */}
            <button
              type="button"
              onClick={() => setActiveIndex(activeHotspot.macroIndex)}
              aria-label={`Voir gros plan ${activeHotspot.label}`}
              className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-white/20 bg-white p-1 transition hover:scale-105"
            >
              <img
                src={activeMacroImg}
                alt={activeHotspot.label}
                className="h-full w-full rounded-xl object-cover"
              />
            </button>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-sm font-extrabold sm:text-base">
                  {activeHotspot.label}
                </h3>
                <span
                  className={`rounded-lg px-2 py-0.5 font-mono text-[10px] font-bold ${
                    isBike ? 'bg-white/15 text-indigo-300' : 'bg-indigo-50 text-decathlon-blue'
                  }`}
                >
                  {activeHotspot.metric}
                </span>
              </div>

              {showHotspotDetail ? (
                <p className={`mt-1 text-xs ${isBike ? 'text-indigo-100/80' : 'text-slate-600'}`}>
                  {activeHotspot.detail}
                </p>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowHotspotDetail(true)}
                  className={`mt-1 inline-flex items-center gap-1 text-[11px] font-bold ${
                    isBike ? 'text-indigo-300' : 'text-decathlon-blue'
                  } hover:underline`}
                >
                  <span>Discover more</span>
                  <ChevronDown className="h-3 w-3" />
                </button>
              )}
            </div>

            {onAskAI && (
              <button
                type="button"
                onClick={() => onAskAI(activeHotspot.aiQuery)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-2xl px-3.5 py-2.5 text-xs font-bold transition ${
                  isBike
                    ? 'bg-white text-decathlon-navy hover:bg-indigo-50'
                    : 'bg-decathlon-navy text-white hover:bg-decathlon-blue'
                }`}
              >
                <Bot className="h-3.5 w-3.5 text-decathlon-blue" />
                <span className="hidden sm:inline">Ask AI</span>
              </button>
            )}
          </div>
        </motion.div>
      )}

      {/* Visual Thumbnails */}
      <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1">
        {images.map((url, idx) => (
          <button
            key={url}
            type="button"
            onClick={() => {
              setIsAutoOrbit(false);
              setActiveIndex(idx);
            }}
            aria-label={`Photo ${idx + 1}`}
            aria-pressed={idx === safeIndex}
            className={`group relative h-16 w-20 shrink-0 overflow-hidden rounded-2xl border-2 bg-white p-1 transition ${
              idx === safeIndex
                ? 'border-decathlon-blue ring-2 ring-decathlon-blue/25'
                : 'border-indigo-100 opacity-75 hover:opacity-100'
            }`}
          >
            <img src={url} alt="" loading="lazy" className="h-full w-full object-contain" />
            {isBike && (
              <span className="absolute inset-x-0 bottom-0 truncate bg-decathlon-navy/80 px-1 py-0.5 text-center font-mono text-[9px] font-bold text-white">
                {getBikeAngleLabel(idx)}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label="Vue agrandie"
            onClick={() => setIsLightboxOpen(false)}
          >
            <div
              className="relative flex max-h-[90vh] max-w-[92vw] flex-col items-center gap-3"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex w-full items-center justify-between text-white">
                <span className="font-mono text-xs text-indigo-300">
                  {product.shortTitle} · {safeIndex + 1}/{images.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setLightboxZoomed((z) => !z)}
                    className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold hover:bg-white/20"
                  >
                    {lightboxZoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
                    <span>{lightboxZoomed ? '1×' : '1.6×'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsLightboxOpen(false)}
                    aria-label="Fermer"
                    className="rounded-full bg-white/10 p-2 hover:bg-white/20"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>
              <div className="overflow-auto rounded-3xl bg-white p-4 shadow-2xl">
                <img
                  src={images[safeIndex]}
                  alt={product.name}
                  onClick={() => setLightboxZoomed((z) => !z)}
                  className={`max-h-[76vh] object-contain transition-transform duration-300 ${
                    lightboxZoomed ? 'scale-150 cursor-zoom-out' : 'cursor-zoom-in'
                  }`}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
