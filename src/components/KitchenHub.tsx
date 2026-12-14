import React, { useEffect, useMemo, useState } from 'react';
import {
  Play,
  Plus,
  Search,
  Timer,
  Pause,
  RotateCcw,
  Scale,
  Calendar,
  Trash2,
} from 'lucide-react';
import {
  KITCHEN_CONVERTER_ITEMS,
  KitchenRecipe,
  RecipeCategory,
  WEEK_DAYS,
  WOMEN_KITCHEN_RECIPES,
  WOMEN_KITCHEN_SECRETS,
} from '../data/womenKitchenData';

interface KitchenHubProps {
  onAddToCart: (item: { name: string; variant: string; price: number; thumbUrl: string }) => void;
  onOpenLesson: (recipeId: string) => void;
}

function formatUzs(uzs: number): string {
  return uzs.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' so‘m';
}

const PLANNER_STORAGE_KEY = 'pazanda_weekly_planner_v1';

export const KitchenHub: React.FC<KitchenHubProps> = ({ onAddToCart, onOpenLesson }) => {
  // Catalog filter & search
  const [category, setCategory] = useState<RecipeCategory>('all');
  const [query, setQuery] = useState('');

  // Kitchen Timer state (seconds)
  const [timerTotalSec, setTimerTotalSec] = useState(120);
  const [timerRemainingSec, setTimerRemainingSec] = useState(120);
  const [timerRunning, setTimerRunning] = useState(false);

  // Measurement Converter state
  const [convIngId, setConvIngId] = useState(KITCHEN_CONVERTER_ITEMS[0].id);
  const [convMeasure, setConvMeasure] = useState<'tbsp' | 'tsp' | 'cup'>('tbsp');
  const [convCount, setConvCount] = useState<number>(2);

  // Weekly Planner state (day -> recipeId)
  const [weeklyPlan, setWeeklyPlan] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem(PLANNER_STORAGE_KEY);
      return saved ? JSON.parse(saved) : { Dushanba: 'buttermilk-pancakes', Shanba: 'cocoa-brownie-pie' };
    } catch {
      return { Dushanba: 'buttermilk-pancakes', Shanba: 'cocoa-brownie-pie' };
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(PLANNER_STORAGE_KEY, JSON.stringify(weeklyPlan));
    } catch {
      // ignore storage errors
    }
  }, [weeklyPlan]);

  // Timer interval
  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setTimerRemainingSec((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const filteredRecipes = useMemo(() => {
    const q = query.trim().toLowerCase();
    return WOMEN_KITCHEN_RECIPES.filter((r) => {
      const matchCat = category === 'all' || r.category === category;
      const matchQ =
        !q ||
        r.name.toLowerCase().includes(q) ||
        r.subtitle.toLowerCase().includes(q) ||
        r.ingredients.some((i) => i.name.toLowerCase().includes(q));
      return matchCat && matchQ;
    });
  }, [category, query]);

  const selectedMeasureItem =
    KITCHEN_CONVERTER_ITEMS.find((m) => m.id === convIngId) || KITCHEN_CONVERTER_ITEMS[0];

  const convertedValue = useMemo(() => {
    const perUnit =
      convMeasure === 'tbsp'
        ? selectedMeasureItem.tbspGrams
        : convMeasure === 'tsp'
        ? selectedMeasureItem.tspGrams
        : selectedMeasureItem.cupGrams;
    const total = Math.round(perUnit * Math.max(0, convCount) * 10) / 10;
    return `${total} ${selectedMeasureItem.unitLabel}`;
  }, [selectedMeasureItem, convMeasure, convCount]);

  const setPresetTimer = (sec: number) => {
    setTimerRunning(false);
    setTimerTotalSec(sec);
    setTimerRemainingSec(sec);
  };

  const formatClock = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleAssignDay = (day: string, recipeId: string) => {
    setWeeklyPlan((prev) => {
      if (!recipeId) {
        const next = { ...prev };
        delete next[day];
        return next;
      }
      return { ...prev, [day]: recipeId };
    });
  };

  return (
    <section
      id="kitchen-hub"
      className="relative z-20 border-t px-5 py-16 sm:px-10 sm:py-24"
      style={{
        backgroundColor: '#FAF2D8',
        borderColor: 'rgba(63, 46, 18, 0.14)',
        color: '#3F2E12',
      }}
    >
      <div className="mx-auto max-w-[1200px] space-y-20">
        {/* 1. CATALOG & ANIMATED LESSONS */}
        <div className="space-y-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl space-y-2">
              <div
                className="text-xs font-semibold uppercase tracking-[0.14em]"
                style={{ color: '#8A7A5C' }}
              >
                PAZANDA · AYOLLAR OSHXONASI KATALOGI
              </div>
              <h2
                className="text-4xl sm:text-6xl uppercase leading-[0.95]"
                style={{ fontFamily: "'Anton', sans-serif", color: '#B8501A' }}
              >
                SHIRINLIKLAR, RETSEPTLAR VA JONLI DARSLAR
              </h2>
              <p className="text-base leading-relaxed text-[#3F2E12]/85">
                Har bir taomni tayyor holda buyurtma qilishingiz yoki uyda animatsiyali darslik yordamida pishirishni o‘rganishingiz mumkin.
              </p>
            </div>

            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A7A5C]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Taom yoki masalliq qidirish..."
                className="w-full rounded-full border bg-[#FFFBEF] py-2.5 pl-10 pr-4 text-sm text-[#3F2E12] placeholder:text-[#8A7A5C]"
                style={{ borderColor: 'rgba(63, 46, 18, 0.2)' }}
              />
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { key: 'all', label: 'Barcha taomlar' },
                { key: 'pancake', label: 'Pankeyklar' },
                { key: 'pastry', label: 'Shirinliklar' },
                { key: 'breakfast', label: 'Nonushta & Salat' },
                { key: 'drink', label: 'Choy & Ichimlik' },
              ] as const
            ).map((tab) => {
              const active = category === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setCategory(tab.key)}
                  className="rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] transition-colors whitespace-nowrap shrink-0"
                  style={{
                    backgroundColor: active ? '#B8501A' : '#FFFBEF',
                    color: active ? '#FFFFFF' : '#3F2E12',
                    border: active ? '1px solid #B8501A' : '1px solid rgba(63, 46, 18, 0.16)',
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Recipe Grid */}
          {filteredRecipes.length === 0 ? (
            <div
              className="rounded-2xl border p-10 text-center text-sm"
              style={{ backgroundColor: '#FFFBEF', borderColor: 'rgba(63, 46, 18, 0.14)', color: '#8A7A5C' }}
            >
              Qidiruv bo‘yicha taom topilmadi.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredRecipes.map((recipe: KitchenRecipe) => (
                <article
                  key={recipe.id}
                  className="flex flex-col justify-between overflow-hidden rounded-2xl border transition-transform duration-200 hover:-translate-y-0.5"
                  style={{
                    backgroundColor: '#FFFBEF',
                    borderColor: 'rgba(63, 46, 18, 0.15)',
                  }}
                >
                  <div>
                    <div
                      className="relative h-52 w-full overflow-hidden"
                      style={{ backgroundColor: '#FAF2D8' }}
                    >
                      <img
                        src={recipe.thumbUrl}
                        alt={recipe.name}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-center"
                      />
                    </div>

                    <div className="space-y-2.5 p-5">
                      <div
                        className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.08em]"
                        style={{ color: '#8A7A5C' }}
                      >
                        <span>{recipe.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{recipe.prepTime}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{recipe.calories}</span>
                      </div>

                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="text-lg font-bold leading-snug text-[#3F2E12]">
                          {recipe.name}
                        </h3>
                        <span
                          className="shrink-0 text-sm font-bold tabular-nums whitespace-nowrap"
                          style={{ color: '#B8501A' }}
                        >
                          {formatUzs(recipe.price)}
                        </span>
                      </div>

                      <p className="text-sm leading-relaxed text-[#3F2E12]/80">
                        {recipe.subtitle}
                      </p>
                    </div>
                  </div>

                  <div
                    className="flex items-center gap-2 border-t px-5 py-4"
                    style={{ borderColor: 'rgba(63, 46, 18, 0.1)' }}
                  >
                    <button
                      type="button"
                      onClick={() => onOpenLesson(recipe.id)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border px-3 py-2 text-xs font-semibold uppercase tracking-wider transition-colors hover:border-[#B8501A] hover:text-[#B8501A] whitespace-nowrap"
                      style={{ borderColor: 'rgba(63, 46, 18, 0.25)', color: '#3F2E12' }}
                    >
                      <Play className="h-3.5 w-3.5 fill-current text-[#B8501A]" />
                      <span>Darslik</span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        onAddToCart({
                          name: recipe.name.toUpperCase(),
                          variant: `${recipe.categoryLabel} · ${recipe.defaultPortions} kishilik`,
                          price: recipe.price,
                          thumbUrl: recipe.thumbUrl,
                        })
                      }
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-3 py-2 text-xs font-bold uppercase tracking-wider text-white transition-opacity hover:opacity-90 whitespace-nowrap"
                      style={{ backgroundColor: '#B8501A' }}
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Savatga</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        {/* 2. INTERACTIVE KITCHEN TOOLS: LIVE TIMER + SPOON-TO-GRAM CONVERTER */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Live Kitchen Timer */}
          <div
            className="flex flex-col justify-between rounded-2xl border p-6 sm:p-8"
            style={{ backgroundColor: '#FFFBEF', borderColor: 'rgba(63, 46, 18, 0.15)' }}
          >
            <div className="space-y-2">
              <div
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em]"
                style={{ color: '#8A7A5C' }}
              >
                <Timer className="h-4 w-4 text-[#B8501A]" />
                <span>OSHXONA TAYMERI</span>
              </div>
              <h3
                className="text-3xl uppercase"
                style={{ fontFamily: "'Anton', sans-serif", color: '#B8501A' }}
              >
                PISHIRISH VAQTINI NAZORAT QILING
              </h3>
            </div>

            <div className="my-6 flex flex-col items-center justify-center rounded-xl py-6" style={{ backgroundColor: '#FAF2D8' }}>
              <div
                className="text-6xl tabular-nums leading-none"
                style={{ fontFamily: "'Anton', sans-serif", color: timerRemainingSec === 0 ? '#B8501A' : '#3F2E12' }}
              >
                {formatClock(timerRemainingSec)}
              </div>
              {timerRemainingSec === 0 && (
                <div className="mt-2 text-xs font-bold uppercase tracking-widest text-[#B8501A]">
                  Vaqt tugadi — ag‘darish yoki tekshirish vaqti!
                </div>
              )}
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {[
                  { label: '2 daq · Pankeyk', sec: 120 },
                  { label: '5 daq · Choy', sec: 300 },
                  { label: '10 daq · Xamir', sec: 600 },
                  { label: '22 daq · Brauni', sec: 1320 },
                ].map((preset) => (
                  <button
                    key={preset.sec}
                    type="button"
                    onClick={() => setPresetTimer(preset.sec)}
                    className="rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors hover:border-[#B8501A]"
                    style={{
                      borderColor:
                        timerTotalSec === preset.sec ? '#B8501A' : 'rgba(63, 46, 18, 0.18)',
                      backgroundColor: '#FFFBEF',
                    }}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (timerRemainingSec === 0) setTimerRemainingSec(timerTotalSec);
                    setTimerRunning((r) => !r);
                  }}
                  className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white"
                  style={{ backgroundColor: '#B8501A' }}
                >
                  {timerRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  <span>{timerRunning ? 'To‘xtatish' : 'Boshlash'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTimerRunning(false);
                    setTimerRemainingSec(timerTotalSec);
                  }}
                  aria-label="Taymerni qayta o‘rnatish"
                  className="flex h-10 w-10 items-center justify-center rounded-full border hover:border-[#B8501A]"
                  style={{ borderColor: 'rgba(63, 46, 18, 0.2)' }}
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const next = Math.max(30, timerRemainingSec - 60);
                    setTimerRemainingSec(next);
                    setTimerTotalSec(next);
                  }}
                  className="rounded-lg border px-3 py-1.5 text-xs font-semibold tabular-nums hover:border-[#B8501A]"
                  style={{ borderColor: 'rgba(63, 46, 18, 0.2)' }}
                >
                  −1 daq
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const next = timerRemainingSec + 60;
                    setTimerRemainingSec(next);
                    setTimerTotalSec(next);
                  }}
                  className="rounded-lg border px-3 py-1.5 text-xs font-semibold tabular-nums hover:border-[#B8501A]"
                  style={{ borderColor: 'rgba(63, 46, 18, 0.2)' }}
                >
                  +1 daq
                </button>
              </div>
            </div>
          </div>

          {/* Spoon & Cup to Grams Converter */}
          <div
            className="flex flex-col justify-between rounded-2xl border p-6 sm:p-8"
            style={{ backgroundColor: '#FFFBEF', borderColor: 'rgba(63, 46, 18, 0.15)' }}
          >
            <div className="space-y-2">
              <div
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em]"
                style={{ color: '#8A7A5C' }}
              >
                <Scale className="h-4 w-4 text-[#B8501A]" />
                <span>TAROZISIZ O‘LCHOV KONVERTERI</span>
              </div>
              <h3
                className="text-3xl uppercase"
                style={{ fontFamily: "'Anton', sans-serif", color: '#B8501A' }}
              >
                QOSHIQ VA STAKANDAN GRAMMGA
              </h3>
            </div>

            <div className="my-6 space-y-4">
              <div>
                <div className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-[#8A7A5C]">
                  Mahsulotni tanlang
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {KITCHEN_CONVERTER_ITEMS.map((item) => {
                    const active = item.id === convIngId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setConvIngId(item.id)}
                        className="rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors"
                        style={{
                          backgroundColor: active ? '#B8501A' : '#FAF2D8',
                          color: active ? '#FFFFFF' : '#3F2E12',
                        }}
                      >
                        {item.ingredient}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <div className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-[#8A7A5C]">
                    O‘lchov birligi
                  </div>
                  <div className="flex gap-1.5">
                    {(
                      [
                        { key: 'tbsp', label: 'Osh qoshiq' },
                        { key: 'tsp', label: 'Choy qoshiq' },
                        { key: 'cup', label: 'Stakan' },
                      ] as const
                    ).map((m) => (
                      <button
                        key={m.key}
                        type="button"
                        onClick={() => setConvMeasure(m.key)}
                        className="flex-1 rounded-lg border py-2 text-xs font-semibold transition-colors"
                        style={{
                          borderColor: convMeasure === m.key ? '#B8501A' : 'rgba(63,46,18,0.18)',
                          backgroundColor: convMeasure === m.key ? '#FAF2D8' : 'transparent',
                        }}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-[#8A7A5C]">
                    Miqdori
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setConvCount((c) => Math.max(0.5, c - 0.5))}
                      className="h-9 w-9 rounded-lg border font-bold"
                      style={{ borderColor: 'rgba(63,46,18,0.2)' }}
                    >
                      −
                    </button>
                    <input
                      type="number"
                      min={0.5}
                      step={0.5}
                      value={convCount}
                      onChange={(e) => setConvCount(Math.max(0, Number(e.target.value) || 0))}
                      className="h-9 w-full rounded-lg border bg-[#FAF2D8] text-center text-sm font-bold tabular-nums"
                      style={{ borderColor: 'rgba(63,46,18,0.2)' }}
                    />
                    <button
                      type="button"
                      onClick={() => setConvCount((c) => c + 0.5)}
                      className="h-9 w-9 rounded-lg border font-bold"
                      style={{ borderColor: 'rgba(63,46,18,0.2)' }}
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div
              className="flex items-center justify-between rounded-xl px-5 py-4"
              style={{ backgroundColor: '#FAF2D8' }}
            >
              <span className="text-sm font-medium text-[#3F2E12]">Aniq o‘lchov natijasi:</span>
              <span
                className="text-3xl tabular-nums leading-none"
                style={{ fontFamily: "'Anton', sans-serif", color: '#B8501A' }}
              >
                {convertedValue}
              </span>
            </div>
          </div>
        </div>

        {/* 3. WEEKLY FAMILY MEAL PLANNER */}
        <div
          className="rounded-2xl border p-6 sm:p-8"
          style={{ backgroundColor: '#FFFBEF', borderColor: 'rgba(63, 46, 18, 0.15)' }}
        >
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-1.5">
              <div
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em]"
                style={{ color: '#8A7A5C' }}
              >
                <Calendar className="h-4 w-4 text-[#B8501A]" />
                <span>OILAVIY DASTURXON REJASI</span>
              </div>
              <h3
                className="text-3xl sm:text-4xl uppercase"
                style={{ fontFamily: "'Anton', sans-serif", color: '#B8501A' }}
              >
                HAFTALIK NONUSHTA VA CHOY REJALASHTIRGICHI
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setWeeklyPlan({})}
              className="inline-flex items-center gap-1.5 self-start rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#8A7A5C] hover:border-[#B8501A] hover:text-[#B8501A]"
              style={{ borderColor: 'rgba(63, 46, 18, 0.2)' }}
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Rejani tozalash</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-7">
            {WEEK_DAYS.map((day) => {
              const assignedId = weeklyPlan[day] || '';
              const assignedRecipe = WOMEN_KITCHEN_RECIPES.find((r) => r.id === assignedId);
              return (
                <div
                  key={day}
                  className="flex flex-col justify-between rounded-xl border p-3.5"
                  style={{
                    backgroundColor: assignedRecipe ? '#FAF2D8' : 'transparent',
                    borderColor: 'rgba(63, 46, 18, 0.14)',
                  }}
                >
                  <div className="space-y-2">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#B8501A]">
                      {day}
                    </div>
                    <select
                      aria-label={`${day} uchun taom tanlash`}
                      value={assignedId}
                      onChange={(e) => handleAssignDay(day, e.target.value)}
                      className="w-full rounded-lg border bg-[#FFFBEF] px-2 py-1.5 text-xs text-[#3F2E12]"
                      style={{ borderColor: 'rgba(63, 46, 18, 0.2)' }}
                    >
                      <option value="">— Tanlash —</option>
                      {WOMEN_KITCHEN_RECIPES.map((r) => (
                        <option key={r.id} value={r.id}>
                          {r.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {assignedRecipe && (
                    <button
                      type="button"
                      onClick={() => onOpenLesson(assignedRecipe.id)}
                      className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#B8501A] hover:underline"
                    >
                      <Play className="h-3 w-3 fill-current" />
                      <span>Darslikni ko‘rish</span>
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* 4. WOMEN'S KITCHEN SECRETS */}
        <div className="space-y-6">
          <div className="space-y-1.5">
            <div
              className="text-xs font-semibold uppercase tracking-[0.14em]"
              style={{ color: '#8A7A5C' }}
            >
              AYOLLAR OSHXONASI KUTUBXONASI
            </div>
            <h3
              className="text-3xl sm:text-4xl uppercase"
              style={{ fontFamily: "'Anton', sans-serif", color: '#B8501A' }}
            >
              MUKAMMAL PISHIRIQ UCHUN 4 TA OLTIN QOIDA
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {WOMEN_KITCHEN_SECRETS.map((sec) => (
              <div
                key={sec.num}
                className="space-y-2.5 rounded-2xl border p-6"
                style={{ backgroundColor: '#FFFBEF', borderColor: 'rgba(63, 46, 18, 0.14)' }}
              >
                <div
                  className="text-3xl leading-none"
                  style={{ fontFamily: "'Anton', sans-serif", color: '#B8501A' }}
                >
                  {sec.num}
                </div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-[#3F2E12]">
                  {sec.title}
                </h4>
                <p className="text-sm leading-relaxed text-[#3F2E12]/80">{sec.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
