import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Minus, Play, Plus, Trash2 } from 'lucide-react';
import {
  BeatId,
  clamp,
  DyeState,
  FrameRect,
  getBeatForTarget,
  PANCAKE_BANDS,
  SceneRenderer,
  StacksMediaStore,
  STILL_URLS,
  SyrupKey,
  TOTAL_SCREENS,
} from './lib/stacksEngine';
import { CookingLessonModal } from './components/CookingLessonModal';
import { KitchenHub } from './components/KitchenHub';

interface SyrupOption {
  key: SyrupKey;
  label: string;
  fill: string;
}

const SYRUP_OPTIONS: SyrupOption[] = [
  { key: 'honey', label: 'Asal', fill: '#F2C13F' },
  { key: 'vanilla', label: 'Vanil krem', fill: '#E9D9C6' },
  { key: 'straw', label: 'Qulupnay', fill: '#F4ACBB' },
  { key: 'cocoa', label: 'Shokolad-kakao', fill: '#8D5433' },
];

interface CartItem {
  id: string;
  name: string;
  variant: string;
  price: number;
  qty: number;
  thumbUrl: string;
}

function formatPrice(uzs: number): string {
  return uzs.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' so‘m';
}

export default function App() {
  const [activeBeat, setActiveBeat] = useState<BeatId>('hero');
  const [syrup, setSyrup] = useState<SyrupKey>('honey');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [badgeBump, setBadgeBump] = useState(false);
  const [checkoutDone, setCheckoutDone] = useState(false);
  const [lessonOpen, setLessonOpen] = useState(false);
  const [lessonRecipeId, setLessonRecipeId] = useState<string>('buttermilk-pancakes');
  const [activeBandId, setActiveBandId] = useState<'top' | 'middle' | 'bottom' | null>(null);

  const storyRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const hotspotRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const storeRef = useRef<StacksMediaStore | null>(null);
  const rendererRef = useRef<SceneRenderer | null>(null);
  const needsDrawRef = useRef<boolean>(true);
  const lastRectRef = useRef<FrameRect | null>(null);
  const activeBandRef = useRef<'top' | 'middle' | 'bottom' | null>(null);
  const dimRef = useRef<number>(0);
  const syrupRef = useRef<SyrupKey>('honey');
  const currentBeatRef = useRef<BeatId>('hero');

  const dyeRef = useRef<DyeState>({
    current: 'honey',
    from: 'honey',
    to: 'honey',
    startTime: 0,
    seed: 1.7,
    animating: false,
  });

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.qty, 0), [cart]);
  const cartTotal = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.qty, 0), [cart]);

  useEffect(() => {
    if (cartOpen) {
      document.body.classList.add('cart-open');
    } else {
      document.body.classList.remove('cart-open');
    }
  }, [cartOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCartOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const triggerSyrupChange = useCallback((nextKey: SyrupKey) => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dye = dyeRef.current;
    const now = performance.now();

    if (nextKey === syrupRef.current && !dye.animating) return;

    if (reduced) {
      dye.current = nextKey;
      dye.from = nextKey;
      dye.to = nextKey;
      dye.animating = false;
    } else {
      let baseFrom = dye.current;
      if (dye.animating) {
        const t = clamp((now - dye.startTime) / 760, 0, 1);
        baseFrom = t >= 0.5 ? dye.to : dye.from;
      }
      dye.from = baseFrom;
      dye.to = nextKey;
      dye.startTime = now;
      dye.seed = Math.random() * 10;
      dye.animating = true;
    }

    syrupRef.current = nextKey;
    setSyrup(nextKey);
    needsDrawRef.current = true;
  }, []);

  // Main scroll-story RAF loop & frame cache setup
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let loadedSet = false;
    const markLoaded = () => {
      if (loadedSet) return;
      loadedSet = true;
      requestAnimationFrame(() => {
        document.documentElement.classList.add('loaded');
      });
    };

    const failsafe = window.setTimeout(markLoaded, 1800);

    const store = new StacksMediaStore(() => {
      needsDrawRef.current = true;
    });
    storeRef.current = store;
    const renderer = new SceneRenderer();
    rendererRef.current = renderer;

    store.loadStills(markLoaded);
    store.cacheAllClips(reducedMotion);

    let target = 0;
    let shown = 0;
    let lastTime = performance.now();
    let lastShownDrawn = -1;
    let rafId = 0;

    const computeTarget = (): number => {
      const story = storyRef.current;
      if (!story) return 0;
      const rect = story.getBoundingClientRect();
      const maxScroll = Math.max(1, story.offsetHeight - window.innerHeight);
      return clamp(-rect.top / maxScroll, 0, 1) * TOTAL_SCREENS;
    };

    const onScrollOrResize = () => {
      target = computeTarget();
      needsDrawRef.current = true;
    };

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    const tick = (now: number) => {
      const dt = Math.min(64, Math.max(0, now - lastTime));
      lastTime = now;

      target = computeTarget();
      if (reducedMotion) {
        shown = target;
      } else {
        const diff = target - shown;
        if (Math.abs(diff) < 0.0005) {
          shown = target;
        } else {
          shown += diff * (1 - Math.exp(-dt / 150));
        }
      }

      const beat = getBeatForTarget(target);
      if (beat !== currentBeatRef.current) {
        currentBeatRef.current = beat;
        setActiveBeat(beat);
        if (beat !== 'more') {
          activeBandRef.current = null;
          setActiveBandId(null);
        }
      }

      if (shown >= 5.77 && (syrupRef.current !== 'honey' || dyeRef.current.animating)) {
        dyeRef.current = {
          current: 'honey',
          from: 'honey',
          to: 'honey',
          startTime: 0,
          seed: 1.7,
          animating: false,
        };
        syrupRef.current = 'honey';
        setSyrup('honey');
        needsDrawRef.current = true;
      }

      const targetDim = beat === 'more' && activeBandRef.current ? 1 : 0;
      const dimDiff = targetDim - dimRef.current;
      let dimRunning = false;
      if (Math.abs(dimDiff) > 0.004) {
        dimRef.current += reducedMotion ? dimDiff : dimDiff * 0.18;
        dimRunning = true;
        needsDrawRef.current = true;
      } else if (dimRef.current !== targetDim) {
        dimRef.current = targetDim;
        needsDrawRef.current = true;
      }

      if (Math.abs(shown - lastShownDrawn) > 0.0001) {
        needsDrawRef.current = true;
      }

      if (needsDrawRef.current || dyeRef.current.animating || dimRunning) {
        const cv = canvasRef.current;
        const stage = stageRef.current;
        if (cv && stage) {
          const W = stage.clientWidth || window.innerWidth;
          const H = stage.clientHeight || window.innerHeight;
          const dpr = Math.min(2, window.devicePixelRatio || 1);
          const tw = Math.round(W * dpr);
          const th = Math.round(H * dpr);
          if (cv.width !== tw || cv.height !== th) {
            cv.width = tw;
            cv.height = th;
          }
          const ctx = cv.getContext('2d');
          if (ctx) {
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            const R = renderer.render(
              ctx,
              W,
              H,
              shown,
              store,
              dyeRef.current,
              now,
              activeBandRef.current,
              dimRef.current,
              reducedMotion
            );
            lastRectRef.current = R;
            lastShownDrawn = shown;
            needsDrawRef.current = false;

            PANCAKE_BANDS.forEach((b, idx) => {
              const btn = hotspotRefs.current[idx];
              if (!btn) return;
              btn.style.left = `${R.x + (b.dotX / 1920) * R.w}px`;
              btn.style.top = `${R.y + (b.dotY / 1080) * R.h}px`;
            });

            if (pillRef.current && activeBandRef.current) {
              const b = PANCAKE_BANDS.find((band) => band.id === activeBandRef.current);
              if (b) {
                const cx = R.x + ((680 + 1245) / 2 / 1920) * R.w;
                const ty = R.y + ((b.yMin + 6) / 1080) * R.h;
                pillRef.current.style.left = `${cx}px`;
                pillRef.current.style.top = `${ty}px`;
              }
            }
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      clearTimeout(failsafe);
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      store.destroy();
    };
  }, []);

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (currentBeatRef.current !== 'more' || !lastRectRef.current) return;
    const R = lastRectRef.current;
    const rect = e.currentTarget.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;

    const fx = ((sx - R.x) / R.w) * 1920;
    const fy = ((sy - R.y) / R.h) * 1080;

    let found: 'top' | 'middle' | 'bottom' | null = null;
    if (fx >= 680 && fx <= 1245) {
      const band = PANCAKE_BANDS.find((b) => fy >= b.yMin && fy <= b.yMax);
      if (band) found = band.id;
    }

    if (found !== activeBandRef.current) {
      activeBandRef.current = found;
      setActiveBandId(found);
      needsDrawRef.current = true;
    }
  };

  const handleStageMouseLeave = () => {
    if (activeBandRef.current !== null) {
      activeBandRef.current = null;
      setActiveBandId(null);
      needsDrawRef.current = true;
    }
  };

  const handleScrollToTurn = () => {
    const story = storyRef.current;
    if (!story) return;
    const maxScroll = Math.max(1, story.offsetHeight - window.innerHeight);
    const y = (2.95 / TOTAL_SCREENS) * maxScroll;
    window.scrollTo({ top: y, behavior: 'smooth' });
  };

  const scrollToKitchenHub = () => {
    setCartOpen(false);
    const el = document.getElementById('kitchen-hub');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const addItemToCart = useCallback(
    (payload: { name: string; variant: string; price: number; thumbUrl: string }) => {
      setCheckoutDone(false);
      setCart((prev) => {
        const existing = prev.find(
          (item) => item.name === payload.name && item.variant === payload.variant
        );
        if (existing) {
          return prev.map((item) =>
            item.id === existing.id ? { ...item, qty: item.qty + 1 } : item
          );
        }
        return [
          ...prev,
          {
            id: `${Date.now()}-${Math.random()}`,
            name: payload.name,
            variant: payload.variant,
            price: payload.price,
            qty: 1,
            thumbUrl: payload.thumbUrl,
          },
        ];
      });
      setBadgeBump(true);
      window.setTimeout(() => setBadgeBump(false), 300);
      setCartOpen(true);
    },
    []
  );

  const handleAddFromBeat = (source: 'two' | 'more' | 'told') => {
    const currentSyrup = syrupRef.current;
    const syrupLabel = SYRUP_OPTIONS.find((s) => s.key === currentSyrup)?.label || 'Asal';

    if (source === 'two') {
      addItemToCart({
        name: 'IKKI QAVATLI PANKEYK',
        variant: `${syrupLabel} · 2 qavat`,
        price: 68000,
        thumbUrl: STILL_URLS[currentSyrup],
      });
    } else {
      addItemToCart({
        name: 'UCH QAVATLI PANKEYK',
        variant: 'Asal · 3 qavat',
        price: 86000,
        thumbUrl: STILL_URLS.three,
      });
    }
  };

  const updateCartQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const openLessonFor = (id: string) => {
    setLessonRecipeId(id);
    setLessonOpen(true);
  };

  const activeBandSpec = activeBandId
    ? PANCAKE_BANDS.find((b) => b.id === activeBandId) || null
    : null;

  return (
    <>
      <section id="story" ref={storyRef}>
        <div
          id="stage"
          ref={stageRef}
          onMouseMove={handleStageMouseMove}
          onMouseLeave={handleStageMouseLeave}
        >
          <canvas id="scene" ref={canvasRef} aria-hidden="true" />

          {/* Two-item top bar: wordmark + cart */}
          <header className="nav">
            <a
              href="./"
              className="wordmark"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              PAZANDA
            </a>
            <button
              type="button"
              className="cart-btn"
              onClick={() => setCartOpen(true)}
            >
              <span>SAVAT</span>
              <span className={`cart-count ${badgeBump ? 'bump' : ''}`}>{cartCount}</span>
            </button>
          </header>

          {/* Beat 0: Hero */}
          <div className={`beat ${activeBeat === 'hero' ? 'on' : ''}`} data-beat="hero">
            <div className="hero-top">
              <div className="eyebrow fx">PAZANDA · AYOLLAR OSHXONASI</div>
              <p className="copy fx d1">
                Cho‘yan tovada sekin pishirilgan ikki qavat mayin pankeyk. Ustidan asal quying, choy damlang va o‘zingizga vaqt ajrating.
              </p>
            </div>

            <h1 className="big hero-head" aria-label="Rad etib bo‘lmaydi.">
              <span className="line">
                <span>RAD ETIB</span>
              </span>
              <span className="line">
                <span>BO‘LMAYDI.</span>
              </span>
            </h1>

            <button
              type="button"
              className="scroll-badge fx d2"
              aria-label="Pastga aylantirish"
              onClick={handleScrollToTurn}
            >
              <svg className="scroll-badge-ring" viewBox="0 0 120 120" aria-hidden="true">
                <defs>
                  <path
                    id="badgeCircle"
                    d="M60,60 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0"
                  />
                </defs>
                <text>
                  <textPath href="#badgeCircle" startOffset="0%">
                    YANA BIR LUQMA · PASTGA · YANA BIR LUQMA · PASTGA ·
                  </textPath>
                </text>
              </svg>
              <span className="scroll-badge-dot">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <polyline points="6 13 12 19 18 13" />
                </svg>
              </span>
            </button>
          </div>

          {/* Beat 2: Your turn */}
          <div className={`beat ${activeBeat === 'turn' ? 'on' : ''}`} data-beat="turn">
            <h2 className="big title fx">NAVBAT SIZDA.</h2>
          </div>

          {/* Beat 3: The double + dye swatches */}
          <div className={`beat ${activeBeat === 'two' ? 'on' : ''}`} data-beat="two">
            <div className="beat-top">
              <div className="eyebrow fx">PAZANDA · IKKI QAVAT</div>
              <p className="copy fx d1">
                Qatiq xamiridan ikki mayin kulcha, ustida sariyog‘. Siyropni tanlang va qanday singishini tomosha qiling.
              </p>
              <button
                type="button"
                className="lesson-inline-btn fx d2"
                onClick={() => openLessonFor('buttermilk-pancakes')}
              >
                <Play className="h-3 w-3 fill-current" />
                <span>Pishirishni animatsiya bilan o‘rganish</span>
              </button>
            </div>

            <div className="price fx d1">
              <div className="price-num">68 000</div>
              <div className="price-sub">SO‘M · 1 KISHILIK PORTSIYA</div>
            </div>

            <div className="swatches fx d2" role="group" aria-label="Siyrop">
              {SYRUP_OPTIONS.map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  className="swatch"
                  style={{ backgroundColor: opt.fill }}
                  aria-label={opt.label}
                  aria-pressed={syrup === opt.key}
                  title={opt.label}
                  onClick={() => triggerSyrupChange(opt.key)}
                />
              ))}
            </div>

            <button
              type="button"
              className="add-btn fx d3"
              onClick={() => handleAddFromBeat('two')}
            >
              QO‘SHISH
            </button>

            <h2 className="big title fx">IKKI QAVAT.</h2>
          </div>

          {/* Beat 5: One more + hotspots & hover dimming */}
          <div className={`beat ${activeBeat === 'more' ? 'on' : ''}`} data-beat="more">
            <div className="beat-top">
              <div className="eyebrow fx">PAZANDA · UCH QAVAT</div>
              <p className="copy fx d1">
                Yana bir issiq pankeyk ustiga qo‘shildi. Xuddi o‘sha asal, yanada ko‘proq mehr. Ayollar dasturxoni uchun.
              </p>
              <button
                type="button"
                className="lesson-inline-btn fx d2"
                onClick={() => openLessonFor('buttermilk-pancakes')}
              >
                <Play className="h-3 w-3 fill-current" />
                <span>Pishirish darsligini ochish</span>
              </button>
            </div>

            <div className="price fx d1">
              <div className="price-num">86 000</div>
              <div className="price-sub">SO‘M · DUGONALAR DASTURXONI</div>
            </div>

            {PANCAKE_BANDS.map((b, idx) => (
              <button
                key={b.id}
                type="button"
                ref={(el) => {
                  hotspotRefs.current[idx] = el;
                }}
                className={`hotspot fx d2 ${activeBandId === b.id ? 'active' : ''}`}
                aria-label={b.ariaLabel}
                onMouseEnter={() => {
                  activeBandRef.current = b.id;
                  setActiveBandId(b.id);
                  needsDrawRef.current = true;
                }}
                onMouseLeave={() => {
                  activeBandRef.current = null;
                  setActiveBandId(null);
                  needsDrawRef.current = true;
                }}
                onClick={() => {
                  const next = activeBandRef.current === b.id ? null : b.id;
                  activeBandRef.current = next;
                  setActiveBandId(next);
                  needsDrawRef.current = true;
                }}
              >
                <span className="hotspot-dot" />
              </button>
            ))}

            <button
              type="button"
              className="add-btn fx d3"
              onClick={() => handleAddFromBeat('more')}
            >
              QO‘SHISH
            </button>

            <h2 className="big title fx">YANA BITTA.</h2>
          </div>

          {/* Beat 7: Told you */}
          <div className={`beat ${activeBeat === 'told' ? 'on' : ''}`} data-beat="told">
            <div className="beat-top">
              <button
                type="button"
                className="lesson-inline-btn fx d1"
                onClick={scrollToKitchenHub}
              >
                <span>Retseptlar katalogi, taymer va rejalashtirgich ↓</span>
              </button>
            </div>

            <div className="price fx d1">
              <div className="price-num">86 000</div>
              <div className="price-sub">SO‘M · DUGONALAR DASTURXONI</div>
            </div>

            <button
              type="button"
              className="add-btn fx d2"
              onClick={() => handleAddFromBeat('told')}
            >
              QO‘SHISH
            </button>

            <h2 className="big title sm fx">
              AYTDIM-KU.
              <br className="mob-br" /> RAD ETISH QIYIN.
            </h2>
          </div>

          {/* Hotspot Pill */}
          <div
            id="pill"
            ref={pillRef}
            className={activeBeat === 'more' && activeBandSpec ? 'show' : ''}
          >
            {activeBandSpec?.label ?? ''}
          </div>
        </div>
      </section>

      {/* Rich Ayollar Oshxonasi Hub below the pinned scroll story */}
      <KitchenHub onAddToCart={addItemToCart} onOpenLesson={openLessonFor} />

      {/* Cart veil + drawer */}
      <div className="veil" onClick={() => setCartOpen(false)} />

      <aside className="drawer" aria-label="Savat">
        <div className="drawer-title">SAVAT</div>
        <button
          type="button"
          className="drawer-close"
          aria-label="Savatni yopish"
          onClick={() => setCartOpen(false)}
        >
          ✕
        </button>

        <div className="drawer-list">
          {checkoutDone ? (
            <div
              className="mt-4 rounded-xl border p-4 text-sm leading-relaxed"
              style={{
                backgroundColor: '#FAF2D8',
                borderColor: 'rgba(184, 80, 26, 0.3)',
                color: '#3F2E12',
              }}
            >
              Buyurtmangiz qabul qilindi! Ayollar oshxonasida hozirgina issiq taomlar tayyorlanmoqda.
            </div>
          ) : cart.length === 0 ? (
            <p className="drawer-empty">Likopchada hozircha hech narsa yo‘q.</p>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="drawer-row">
                <div
                  className="drawer-thumb"
                  style={{ backgroundImage: `url(${item.thumbUrl})` }}
                />
                <div className="space-y-1.5">
                  <div className="drawer-item-name">{item.name}</div>
                  <div className="drawer-item-var">{item.variant}</div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#3F2E12]/20 px-2 py-0.5">
                    <button
                      type="button"
                      aria-label="Kamaytirish"
                      onClick={() => updateCartQty(item.id, -1)}
                      className="flex h-5 w-5 items-center justify-center rounded-full hover:bg-[#FAF2D8]"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="min-w-[16px] text-center text-xs font-bold tabular-nums">
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      aria-label="Ko‘paytirish"
                      onClick={() => updateCartQty(item.id, 1)}
                      className="flex h-5 w-5 items-center justify-center rounded-full hover:bg-[#FAF2D8]"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                    <button
                      type="button"
                      aria-label="O‘chirish"
                      onClick={() => updateCartQty(item.id, -item.qty)}
                      className="ml-1 text-[#8A7A5C] hover:text-[#B8501A]"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                </div>
                <div className="drawer-item-price">{formatPrice(item.price * item.qty)}</div>
              </div>
            ))
          )}
        </div>

        <div className="drawer-total">
          <span>JAMI ({cartCount})</span>
          <span>{formatPrice(cartTotal)}</span>
        </div>

        <button
          type="button"
          className="drawer-checkout"
          onClick={() => {
            if (cart.length > 0) {
              setCart([]);
              setCheckoutDone(true);
            }
          }}
        >
          BUYURTMA BERISH
        </button>

        <button
          type="button"
          className="drawer-lesson-btn"
          onClick={() => {
            setCartOpen(false);
            openLessonFor('buttermilk-pancakes');
          }}
        >
          Animatsiyali pishirish darsligi
        </button>

        <button
          type="button"
          className="drawer-lesson-btn"
          onClick={scrollToKitchenHub}
        >
          Oshxona katalogiga o‘tish
        </button>
      </aside>

      {/* Interactive Animated Cooking Lesson Modal */}
      <CookingLessonModal
        open={lessonOpen}
        recipeId={lessonRecipeId}
        selectedSyrup={syrup}
        onSelectSyrup={(next) => triggerSyrupChange(next)}
        onClose={() => setLessonOpen(false)}
      />
    </>
  );
}
