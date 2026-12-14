import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Play,
  Pause,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  X,
  Flame,
  Check,
  Users,
} from 'lucide-react';
import { SyrupKey } from '../lib/stacksEngine';
import { KitchenRecipe, WOMEN_KITCHEN_RECIPES } from '../data/womenKitchenData';

interface CookingLessonModalProps {
  open: boolean;
  recipeId?: string;
  selectedSyrup: SyrupKey;
  onSelectSyrup: (syrup: SyrupKey) => void;
  onClose: () => void;
}

const SYRUP_COLORS: Record<SyrupKey, { name: string; color: string; drip: string }> = {
  honey: { name: 'Asal', color: '#F2C13F', drip: '#D99B1C' },
  vanilla: { name: 'Vanil krem', color: '#E9D9C6', drip: '#D6BE9F' },
  straw: { name: 'Qulupnay', color: '#F4ACBB', drip: '#DE778F' },
  cocoa: { name: 'Shokolad-kakao', color: '#8D5433', drip: '#5C321A' },
};

function formatScaledAmount(base: number, portions: number, defaultPortions: number): string {
  const val = (base * portions) / defaultPortions;
  const rounded = Math.round(val * 10) / 10;
  return Number.isInteger(rounded) ? `${rounded}` : `${rounded}`;
}

export const CookingLessonModal: React.FC<CookingLessonModalProps> = ({
  open,
  recipeId,
  selectedSyrup,
  onSelectSyrup,
  onClose,
}) => {
  const [activeRecipeId, setActiveRecipeId] = useState<string>(
    recipeId || WOMEN_KITCHEN_RECIPES[0].id
  );
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [portions, setPortions] = useState<number>(2);
  const [checkedIngs, setCheckedIngs] = useState<Record<string, boolean>>({});

  const activeRecipe: KitchenRecipe =
    WOMEN_KITCHEN_RECIPES.find((r) => r.id === activeRecipeId) || WOMEN_KITCHEN_RECIPES[0];

  const steps = activeRecipe.lessonSteps;
  const currentStep = steps[Math.min(stepIdx, steps.length - 1)];
  const syrupInfo = SYRUP_COLORS[selectedSyrup];

  useEffect(() => {
    if (open && recipeId) {
      const found = WOMEN_KITCHEN_RECIPES.find((r) => r.id === recipeId);
      if (found) {
        setActiveRecipeId(found.id);
        setPortions(found.defaultPortions);
        setStepIdx(0);
        setProgress(0);
        setIsPlaying(true);
        setCheckedIngs({});
      }
    }
  }, [open, recipeId]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open || !isPlaying) return;
    const durationMs = currentStep.durationSec * 1000;
    const start = performance.now() - progress * durationMs;
    let raf = 0;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / durationMs);
      setProgress(p);
      if (p >= 1) {
        if (stepIdx < steps.length - 1) {
          setStepIdx((prev) => prev + 1);
          setProgress(0);
        } else {
          setIsPlaying(false);
        }
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [open, isPlaying, stepIdx, currentStep.durationSec, steps.length]);

  if (!open) return null;

  const switchRecipe = (r: KitchenRecipe) => {
    setActiveRecipeId(r.id);
    setPortions(r.defaultPortions);
    setStepIdx(0);
    setProgress(0);
    setIsPlaying(true);
    setCheckedIngs({});
  };

  const selectStep = (idx: number) => {
    setStepIdx(idx);
    setProgress(0);
    setIsPlaying(true);
  };

  const toggleIngredient = (name: string) => {
    setCheckedIngs((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      style={{ backgroundColor: 'rgba(63, 46, 18, 0.48)', backdropFilter: 'blur(6px)' }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Ayollar oshxonasi animatsiyali pishirish darsligi"
    >
      <div
        className="relative flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border shadow-2xl"
        style={{
          backgroundColor: '#FFFBEF',
          borderColor: 'rgba(63, 46, 18, 0.2)',
          color: '#3F2E12',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-4 sm:px-6"
          style={{ borderColor: 'rgba(63, 46, 18, 0.14)' }}
        >
          <div>
            <div
              className="text-xs font-semibold uppercase tracking-[0.14em]"
              style={{ color: '#8A7A5C' }}
            >
              PAZANDA · AYOLLAR OSHXONASI STUDIYASI
            </div>
            <h2
              className="mt-0.5 text-2xl sm:text-3xl uppercase leading-none"
              style={{ fontFamily: "'Anton', sans-serif", color: '#B8501A' }}
            >
              {activeRecipe.name}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Darslikni yopish"
            className="flex h-10 w-10 items-center justify-center rounded-full border transition-colors hover:border-[#B8501A] hover:text-[#B8501A]"
            style={{ borderColor: 'rgba(63, 46, 18, 0.2)' }}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Recipe Switcher Bar */}
        <div
          className="flex items-center gap-2 overflow-x-auto border-b px-5 py-2.5 sm:px-6"
          style={{
            backgroundColor: '#FAF2D8',
            borderColor: 'rgba(63, 46, 18, 0.1)',
          }}
        >
          {WOMEN_KITCHEN_RECIPES.map((r) => {
            const active = r.id === activeRecipe.id;
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => switchRecipe(r)}
                className="rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                style={{
                  backgroundColor: active ? '#B8501A' : 'rgba(63, 46, 18, 0.07)',
                  color: active ? '#FFFFFF' : '#3F2E12',
                }}
              >
                {r.name}
              </button>
            );
          })}
        </div>

        {/* Main Studio Grid */}
        <div className="grid flex-1 grid-cols-1 overflow-y-auto md:grid-cols-12">
          {/* Left: Animated Culinary Stage */}
          <div
            className="relative flex flex-col justify-between p-5 sm:p-6 md:col-span-7"
            style={{ backgroundColor: '#FAF2D8' }}
          >
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.12em]">
              <span style={{ color: '#B8501A' }}>
                {currentStep.num}-BOSQICH / 0{steps.length}
              </span>
              <span className="inline-flex items-center gap-1.5" style={{ color: '#3F2E12' }}>
                <Flame className="h-3.5 w-3.5 text-[#B8501A]" />
                <span>{currentStep.heat}</span>
              </span>
            </div>

            {/* Animated SVG Stage */}
            <div className="my-4 flex h-60 sm:h-72 items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeRecipe.id}-${currentStep.id}`}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                  className="flex h-full w-full items-center justify-center"
                >
                  {currentStep.scene === 'batter' && (
                    <svg viewBox="0 0 360 240" className="h-full w-full max-w-[340px]">
                      <path
                        d="M70 115 C70 190, 290 190, 290 115 Z"
                        fill="#FFFBEF"
                        stroke="#3F2E12"
                        strokeWidth="3"
                      />
                      <ellipse
                        cx="180"
                        cy="115"
                        rx="110"
                        ry="24"
                        fill="#F4E2B5"
                        stroke="#3F2E12"
                        strokeWidth="3"
                      />
                      <motion.ellipse
                        cx="180"
                        cy="116"
                        rx="76"
                        ry="14"
                        fill="none"
                        stroke="#D9A74A"
                        strokeWidth="3"
                        strokeDasharray="24 14"
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
                        style={{ transformOrigin: '180px 116px' }}
                      />
                      <motion.g
                        animate={{ x: [-18, 18, -18], rotate: [-12, 12, -12] }}
                        transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                        style={{ transformOrigin: '180px 30px' }}
                      >
                        <line x1="180" y1="18" x2="180" y2="72" stroke="#B8501A" strokeWidth="6" strokeLinecap="round" />
                        <ellipse cx="180" cy="95" rx="18" ry="26" fill="none" stroke="#3F2E12" strokeWidth="2.5" />
                        <ellipse cx="180" cy="95" rx="9" ry="26" fill="none" stroke="#3F2E12" strokeWidth="2" />
                      </motion.g>
                      {[135, 165, 200, 225].map((cx, idx) => (
                        <motion.circle
                          key={cx}
                          cx={cx}
                          cy={115}
                          r={3.5}
                          fill="#FFFBEF"
                          animate={{ cy: [118, 108, 118], opacity: [0.3, 1, 0.3] }}
                          transition={{ repeat: Infinity, duration: 1.4, delay: idx * 0.3 }}
                        />
                      ))}
                    </svg>
                  )}

                  {currentStep.scene === 'skillet' && (
                    <svg viewBox="0 0 360 240" className="h-full w-full max-w-[340px]">
                      {[130, 165, 200, 235].map((x, idx) => (
                        <motion.path
                          key={x}
                          d={`M${x} 205 C${x - 8} 190, ${x + 2} 182, ${x} 170 C${x + 10} 182, ${x + 12} 194, ${x} 205 Z`}
                          fill="#B8501A"
                          animate={{ scaleY: [0.85, 1.2, 0.85], opacity: [0.65, 1, 0.65] }}
                          transition={{ repeat: Infinity, duration: 0.9, delay: idx * 0.15 }}
                          style={{ transformOrigin: `${x}px 205px` }}
                        />
                      ))}
                      <path d="M275 142 L342 132 L345 144 L275 154 Z" fill="#3F2E12" />
                      <path d="M78 135 L282 135 L268 166 L92 166 Z" fill="#3F2E12" />
                      <ellipse cx="180" cy="135" rx="102" ry="18" fill="#544020" stroke="#3F2E12" strokeWidth="3" />
                      <motion.g
                        animate={{ x: [-44, 44, -44] }}
                        transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
                      >
                        <motion.ellipse
                          cx="180"
                          cy="137"
                          rx="26"
                          ry="6"
                          fill="#F2C13F"
                          opacity="0.7"
                          animate={{ rx: [18, 30, 18] }}
                          transition={{ repeat: Infinity, duration: 2.8 }}
                        />
                        <rect x="168" y="118" width="24" height="16" rx="3" fill="#F7D560" stroke="#3F2E12" strokeWidth="2" />
                      </motion.g>
                      {[140, 180, 220].map((x, idx) => (
                        <motion.path
                          key={x}
                          d={`M${x} 105 Q${x - 8} 88 ${x} 72 Q${x + 8} 56 ${x} 42`}
                          fill="none"
                          stroke="#B8501A"
                          strokeWidth="2"
                          strokeLinecap="round"
                          animate={{ y: [6, -10, 6], opacity: [0.15, 0.55, 0.15] }}
                          transition={{ repeat: Infinity, duration: 2.2, delay: idx * 0.4 }}
                        />
                      ))}
                    </svg>
                  )}

                  {currentStep.scene === 'bubbles' && (
                    <svg viewBox="0 0 360 240" className="h-full w-full max-w-[340px]">
                      <path d="M275 152 L342 142 L345 154 L275 164 Z" fill="#3F2E12" />
                      <path d="M78 145 L282 145 L268 176 L92 176 Z" fill="#3F2E12" />
                      <ellipse cx="180" cy="145" rx="102" ry="18" fill="#544020" stroke="#3F2E12" strokeWidth="3" />
                      <motion.ellipse
                        cx="180"
                        cy="142"
                        rx="68"
                        ry="15"
                        fill="#E8B968"
                        stroke="#B8501A"
                        strokeWidth="2.5"
                        animate={{ ry: [13, 16, 13] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                      />
                      {[
                        { cx: 150, cy: 140, d: 0 },
                        { cx: 175, cy: 135, d: 0.35 },
                        { cx: 198, cy: 144, d: 0.7 },
                        { cx: 215, cy: 138, d: 1.0 },
                        { cx: 162, cy: 146, d: 0.5 },
                      ].map((b, i) => (
                        <motion.circle
                          key={i}
                          cx={b.cx}
                          cy={b.cy}
                          r="4"
                          fill="#FAF2D8"
                          stroke="#B8501A"
                          strokeWidth="1.5"
                          animate={{ scale: [0.2, 1.35, 0], opacity: [0, 1, 0] }}
                          transition={{ repeat: Infinity, duration: 1.6, delay: b.d }}
                          style={{ transformOrigin: `${b.cx}px ${b.cy}px` }}
                        />
                      ))}
                    </svg>
                  )}

                  {currentStep.scene === 'flip' && (
                    <svg viewBox="0 0 360 240" className="h-full w-full max-w-[340px]">
                      <path d="M275 170 L342 160 L345 172 L275 182 Z" fill="#3F2E12" />
                      <path d="M78 165 L282 165 L268 194 L92 194 Z" fill="#3F2E12" />
                      <ellipse cx="180" cy="165" rx="102" ry="16" fill="#544020" stroke="#3F2E12" strokeWidth="3" />
                      <motion.g
                        animate={{
                          y: [0, -78, -88, 0],
                          rotate: [0, 90, 180, 180],
                          scaleY: [1, 1.1, 1.15, 1.05],
                        }}
                        transition={{
                          repeat: Infinity,
                          duration: 2.6,
                          times: [0, 0.35, 0.65, 1],
                          ease: 'easeInOut',
                        }}
                        style={{ transformOrigin: '180px 156px' }}
                      >
                        <rect x="114" y="146" width="132" height="20" rx="10" fill="#D9822B" stroke="#3F2E12" strokeWidth="2.5" />
                        <ellipse cx="180" cy="148" rx="64" ry="8" fill="#E8A44C" />
                      </motion.g>
                      <motion.g
                        animate={{ y: [0, -14, 0], rotate: [0, -10, 0] }}
                        transition={{ repeat: Infinity, duration: 2.6, ease: 'easeInOut' }}
                        style={{ transformOrigin: '245px 168px' }}
                      >
                        <line x1="210" y1="168" x2="320" y2="146" stroke="#B8501A" strokeWidth="5" strokeLinecap="round" />
                        <rect x="148" y="164" width="66" height="6" rx="2" fill="#8A7A5C" />
                      </motion.g>
                    </svg>
                  )}

                  {currentStep.scene === 'syrup' && (
                    <svg viewBox="0 0 360 240" className="h-full w-full max-w-[340px]">
                      <ellipse cx="180" cy="204" rx="115" ry="18" fill="#FFFBEF" stroke="#3F2E12" strokeWidth="2.5" />
                      {[180, 158, 136].map((y, idx) => (
                        <rect
                          key={y}
                          x="112"
                          y={y}
                          width="136"
                          height="24"
                          rx="12"
                          fill={idx === 2 ? '#E8A852' : '#DFA048'}
                          stroke="#3F2E12"
                          strokeWidth="2.5"
                        />
                      ))}
                      <rect x="164" y="124" width="32" height="12" rx="3" fill="#F7D560" stroke="#3F2E12" strokeWidth="2" />
                      <motion.path
                        d="M180 18 L180 128"
                        stroke={syrupInfo.color}
                        strokeWidth="12"
                        strokeLinecap="round"
                        animate={{ pathLength: [0.3, 1, 0.3], opacity: [0.75, 1, 0.75] }}
                        transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
                      />
                      <motion.path
                        d="M126 138 Q152 132 180 135 Q208 132 234 138 Q228 168 218 160 Q206 146 196 172 Q184 184 176 164 Q162 150 150 176 Q138 182 134 156 Z"
                        fill={syrupInfo.color}
                        stroke={syrupInfo.drip}
                        strokeWidth="1.5"
                        animate={{ scale: [0.95, 1.03, 0.95] }}
                        transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
                        style={{ transformOrigin: '180px 145px' }}
                      />
                    </svg>
                  )}

                  {currentStep.scene === 'oven' && (
                    <svg viewBox="0 0 360 240" className="h-full w-full max-w-[340px]">
                      <rect x="65" y="34" width="230" height="176" rx="14" fill="#3F2E12" />
                      <rect x="85" y="64" width="190" height="124" rx="8" fill="#54381A" stroke="#8A7A5C" strokeWidth="2" />
                      {/* Warm oven glow */}
                      <motion.rect
                        x="90"
                        y="69"
                        width="180"
                        height="114"
                        rx="6"
                        fill="#B8501A"
                        animate={{ opacity: [0.22, 0.48, 0.22] }}
                        transition={{ repeat: Infinity, duration: 2.4 }}
                      />
                      {/* Baking tray & rising brownie/cake */}
                      <line x1="92" y1="154" x2="268" y2="154" stroke="#FAF2D8" strokeWidth="3" />
                      <motion.rect
                        x="116"
                        y="126"
                        width="128"
                        height="26"
                        rx="5"
                        fill="#8D5433"
                        stroke="#3F2E12"
                        strokeWidth="2"
                        animate={{ y: [132, 122, 122], height: [20, 30, 30] }}
                        transition={{ repeat: Infinity, duration: 3, ease: 'easeOut' }}
                      />
                      {/* Top knobs */}
                      {[140, 180, 220].map((cx) => (
                        <circle key={cx} cx={cx} cy="49" r="5" fill="#FAF2D8" />
                      ))}
                    </svg>
                  )}

                  {currentStep.scene === 'slice' && (
                    <svg viewBox="0 0 360 240" className="h-full w-full max-w-[340px]">
                      {/* Board */}
                      <rect x="64" y="168" width="232" height="16" rx="8" fill="#E3C794" stroke="#3F2E12" strokeWidth="2.5" />
                      {/* Cake / Toast layers */}
                      <rect x="112" y="138" width="136" height="30" rx="5" fill="#D9822B" stroke="#3F2E12" strokeWidth="2.5" />
                      <rect x="112" y="124" width="136" height="14" rx="4" fill={activeRecipe.accentColor} stroke="#3F2E12" strokeWidth="2" />
                      {/* Gliding knife */}
                      <motion.g
                        animate={{ y: [-34, 10, -34], x: [-12, 12, -12] }}
                        transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
                      >
                        <path d="M168 62 L182 62 L182 126 L168 118 Z" fill="#FAF2D8" stroke="#3F2E12" strokeWidth="2.5" />
                        <rect x="171" y="34" width="8" height="28" rx="3" fill="#B8501A" stroke="#3F2E12" strokeWidth="2" />
                      </motion.g>
                    </svg>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {currentStep.scene === 'syrup' && (
              <div className="mb-3 flex flex-wrap items-center justify-center gap-2">
                {(Object.keys(SYRUP_COLORS) as SyrupKey[]).map((key) => {
                  const s = SYRUP_COLORS[key];
                  const active = selectedSyrup === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => onSelectSyrup(key)}
                      className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-all"
                      style={{
                        borderColor: active ? '#3F2E12' : 'rgba(63,46,18,0.2)',
                        backgroundColor: active ? '#FFFBEF' : 'transparent',
                      }}
                    >
                      <span className="h-3 w-3 rounded-full" style={{ backgroundColor: s.color }} />
                      <span>{s.name}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Playback & Progress */}
            <div className="space-y-3">
              <div
                className="h-1.5 w-full overflow-hidden rounded-full"
                style={{ backgroundColor: 'rgba(63, 46, 18, 0.14)' }}
              >
                <div
                  className="h-full rounded-full transition-[width] duration-75"
                  style={{ width: `${Math.round(progress * 100)}%`, backgroundColor: '#B8501A' }}
                />
              </div>

              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition-transform hover:scale-[1.03]"
                    style={{ backgroundColor: '#B8501A' }}
                  >
                    {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                    <span>{isPlaying ? 'To‘xtatish' : 'Ijro etish'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => selectStep(0)}
                    aria-label="Boshidan boshlash"
                    className="flex h-9 w-9 items-center justify-center rounded-full border transition-colors hover:border-[#B8501A]"
                    style={{ borderColor: 'rgba(63, 46, 18, 0.2)' }}
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={stepIdx === 0}
                    onClick={() => selectStep(Math.max(0, stepIdx - 1))}
                    aria-label="Oldingi qadam"
                    className="flex h-9 w-9 items-center justify-center rounded-full border disabled:opacity-35"
                    style={{ borderColor: 'rgba(63, 46, 18, 0.2)' }}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    disabled={stepIdx === steps.length - 1}
                    onClick={() => selectStep(Math.min(steps.length - 1, stepIdx + 1))}
                    aria-label="Keyingi qadam"
                    className="flex h-9 w-9 items-center justify-center rounded-full border disabled:opacity-35"
                    style={{ borderColor: 'rgba(63, 46, 18, 0.2)' }}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Step List, Instructions, Portion Scaler & Checkable Ingredients */}
          <div className="flex flex-col justify-between p-5 sm:p-6 md:col-span-5">
            <div className="space-y-5">
              {/* Step Selector */}
              <div className="flex flex-wrap gap-1.5">
                {steps.map((st, idx) => {
                  const active = idx === stepIdx;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => selectStep(idx)}
                      className="rounded-lg px-2.5 py-1.5 text-xs font-semibold tabular-nums transition-colors"
                      style={{
                        backgroundColor: active ? '#B8501A' : 'rgba(63, 46, 18, 0.07)',
                        color: active ? '#FFFFFF' : '#3F2E12',
                      }}
                    >
                      {st.num}
                    </button>
                  );
                })}
              </div>

              <div>
                <h3
                  className="text-2xl uppercase leading-tight"
                  style={{ fontFamily: "'Anton', sans-serif", color: '#B8501A' }}
                >
                  {currentStep.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3F2E12]">
                  {currentStep.instruction}
                </p>
              </div>

              {/* Portion Scaler */}
              <div className="space-y-2 border-t pt-4" style={{ borderColor: 'rgba(63, 46, 18, 0.12)' }}>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em]"
                    style={{ color: '#8A7A5C' }}
                  >
                    <Users className="h-3.5 w-3.5 text-[#B8501A]" />
                    <span>Porsiya kalkulyatori</span>
                  </span>
                  <div className="flex items-center gap-1">
                    {[1, 2, 4, 6].map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setPortions(p)}
                        className="rounded-md px-2 py-1 text-xs font-semibold tabular-nums transition-colors"
                        style={{
                          backgroundColor: portions === p ? '#B8501A' : 'rgba(63, 46, 18, 0.08)',
                          color: portions === p ? '#FFFFFF' : '#3F2E12',
                        }}
                      >
                        {p}×
                      </button>
                    ))}
                  </div>
                </div>

                {/* Checkable scaled ingredients */}
                <ul className="space-y-1.5 pt-1 text-xs">
                  {activeRecipe.ingredients.map((ing) => {
                    const checked = !!checkedIngs[ing.name];
                    return (
                      <li key={ing.name}>
                        <button
                          type="button"
                          onClick={() => toggleIngredient(ing.name)}
                          className="flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left transition-colors hover:bg-[#FAF2D8]"
                        >
                          <span className="flex items-center gap-2">
                            <span
                              className="flex h-4 w-4 shrink-0 items-center justify-center rounded border"
                              style={{
                                borderColor: checked ? '#B8501A' : 'rgba(63, 46, 18, 0.3)',
                                backgroundColor: checked ? '#B8501A' : 'transparent',
                                color: '#FFFFFF',
                              }}
                            >
                              {checked && <Check className="h-3 w-3" />}
                            </span>
                            <span className={checked ? 'line-through opacity-55' : ''}>
                              {ing.name}
                            </span>
                          </span>
                          <span className="font-semibold tabular-nums text-[#B8501A]">
                            {formatScaledAmount(
                              ing.baseAmount,
                              portions,
                              activeRecipe.defaultPortions
                            )}{' '}
                            {ing.unit}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            <div
              className="mt-5 rounded-xl border p-3.5 text-xs leading-relaxed"
              style={{
                backgroundColor: '#FAF2D8',
                borderColor: 'rgba(184, 80, 26, 0.25)',
                color: '#3F2E12',
              }}
            >
              {currentStep.tip}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
