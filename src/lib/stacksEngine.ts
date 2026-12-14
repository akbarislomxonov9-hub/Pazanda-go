export type StillKey = 'hero' | 'honey' | 'vanilla' | 'straw' | 'cocoa' | 'three' | 'seated';
export type SyrupKey = 'honey' | 'vanilla' | 'straw' | 'cocoa';
export type ClipId = 'c1' | 'c2' | 'c3';
export type BeatId = 'hero' | 'turn' | 'two' | 'more' | 'told' | null;

export const TOTAL_SCREENS = 11.35;

export const STILL_URLS: Record<StillKey, string> = {
  hero: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261201_064826_180e5be9-7b69-4397-b0bd-d42953e9bc8b.png&w=1920&q=85',
  honey: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261201_064900_a814f648-5361-4144-8702-5565b0a058fe.png&w=1920&q=85',
  vanilla: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261201_064938_9e351d09-258e-4b7c-bfef-c8ab63ce88c9.png&w=1920&q=85',
  straw: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261201_064942_0eb4000d-6ed7-41c4-87c4-7c9a757fc0c6.png&w=1920&q=85',
  cocoa: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261201_064946_f0d3ce72-1fae-423a-8000-889dd3cceae5.png&w=1920&q=85',
  three: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261201_064950_55427a9a-006f-4ddd-a99f-02659141874a.png&w=1920&q=85',
  seated: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261201_065031_edb169b4-37d5-4e4e-bb5f-94a23adad1b4.png&w=1920&q=85',
};

export const CLIP_SPECS: Record<
  ClipId,
  { url: string; lastFrame: number; startStill: StillKey; endStill: StillKey }
> = {
  c1: {
    url: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261201_071946_40ed96f8-fbe7-46a9-96bd-b30b1275eb54.mp4',
    lastFrame: 105,
    startStill: 'hero',
    endStill: 'honey',
  },
  c2: {
    url: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261201_065031_63806a5c-4d8e-455c-b359-1b564cb85bdd.mp4',
    lastFrame: 72,
    startStill: 'honey',
    endStill: 'three',
  },
  c3: {
    url: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261201_065112_8bec2082-ad59-4ac7-9821-9ae353a54f5c.mp4',
    lastFrame: 70,
    startStill: 'three',
    endStill: 'seated',
  },
};

export interface SegmentDef {
  key: 'hero' | 'c1' | 'turn' | 'two' | 'c2' | 'more' | 'c3' | 'told';
  len: number;
  start: number;
  end: number;
}

export const SEGMENTS: SegmentDef[] = [
  { key: 'hero', len: 0.35, start: 0, end: 0.35 },
  { key: 'c1', len: 2.6, start: 0.35, end: 2.95 },
  { key: 'turn', len: 1.0, start: 2.95, end: 3.95 },
  { key: 'two', len: 1.8, start: 3.95, end: 5.75 },
  { key: 'c2', len: 1.5, start: 5.75, end: 7.25 },
  { key: 'more', len: 1.8, start: 7.25, end: 9.05 },
  { key: 'c3', len: 1.4, start: 9.05, end: 10.45 },
  { key: 'told', len: 0.9, start: 10.45, end: 11.35 },
];

export interface BandSpec {
  id: 'top' | 'middle' | 'bottom';
  yMin: number;
  yMax: number;
  dotX: number;
  dotY: number;
  label: string;
  ariaLabel: string;
}

export const PANCAKE_BANDS: BandSpec[] = [
  {
    id: 'top',
    yMin: 360,
    yMax: 578,
    dotX: 1112,
    dotY: 470,
    label: 'YANGI PISHGAN',
    ariaLabel: 'Ustki pankeyk',
  },
  {
    id: 'middle',
    yMin: 578,
    yMax: 688,
    dotX: 770,
    dotY: 640,
    label: 'QATIQLI MAYIN XAMIR',
    ariaLabel: 'O‘rta pankeyk',
  },
  {
    id: 'bottom',
    yMin: 688,
    yMax: 800,
    dotX: 1150,
    dotY: 752,
    label: 'ASALGA TO‘YINGAN',
    ariaLabel: 'Ostki pankeyk',
  },
];

export const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

export function getBeatForTarget(target: number): BeatId {
  // hero while target < c1 start + 10% of c1 (0.35 + 0.26 = 0.61)
  if (target < 0.35 + 0.1 * 2.6) return 'hero';
  // turn from c1 end - 6% of c1 (2.95 - 0.156 = 2.794) until turn end - 25% of turn (3.95 - 0.25 = 3.70)
  if (target >= 2.95 - 0.06 * 2.6 && target < 3.95 - 0.25 * 1.0) return 'turn';
  // two from turn end (3.95) until c2 start + 8% of c2 (5.75 + 0.12 = 5.87)
  if (target >= 3.95 && target < 5.75 + 0.08 * 1.5) return 'two';
  // more from c2 end - 4% of c2 (7.25 - 0.06 = 7.19) until c3 start + 8% of c3 (9.05 + 0.112 = 9.162)
  if (target >= 7.25 - 0.04 * 1.5 && target < 9.05 + 0.08 * 1.4) return 'more';
  // told from c3 end - 8% of c3 (10.45 - 0.112 = 10.338) onward
  if (target >= 10.45 - 0.08 * 1.4) return 'told';
  return null;
}

export interface FrameRect {
  x: number;
  y: number;
  w: number;
  h: number;
  scale: number;
}

export function computeFrameRect(W: number, H: number): FrameRect {
  const isLandscape = W / Math.max(1, H) >= 1.15 && W > 820;
  if (isLandscape) {
    const scale = (0.92 * H) / 1080;
    const w = 1920 * scale;
    const h = 1080 * scale;
    const x = (W - w) / 2;
    const y = (H - h) / 2 - 0.035 * H;
    return { x, y, w, h, scale };
  }
  const k = W < 600 ? 2.45 : 1.95;
  const scale = Math.min((W * k) / 1920, (H * 1.05) / 1080);
  const w = 1920 * scale;
  const h = 1080 * scale;
  const x = (W - w) / 2;
  const y = (H - h) / 2;
  return { x, y, w, h, scale };
}

export class StacksMediaStore {
  public stills: Partial<Record<StillKey, HTMLImageElement>> = {};
  public clips: Record<ClipId, (HTMLImageElement | undefined)[]> = { c1: [], c2: [], c3: [] };
  private objectUrls: string[] = [];
  private onFrameCallback: () => void;
  private destroyed = false;

  constructor(onFrame: () => void) {
    this.onFrameCallback = onFrame;
  }

  public loadStills(onHeroLoaded: () => void) {
    const heroImg = new Image();
    heroImg.crossOrigin = 'anonymous';
    heroImg.onload = () => {
      this.stills.hero = heroImg;
      onHeroLoaded();
      this.onFrameCallback();
    };
    heroImg.src = STILL_URLS.hero;

    (Object.keys(STILL_URLS) as StillKey[]).forEach((key) => {
      if (key === 'hero') return;
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        this.stills[key] = img;
        this.onFrameCallback();
      };
      img.src = STILL_URLS[key];
    });
  }

  public async cacheAllClips(reducedMotion: boolean) {
    if (reducedMotion) return;
    const order: ClipId[] = ['c1', 'c2', 'c3'];
    for (const id of order) {
      if (this.destroyed) break;
      await this.decodeClipFrames(id);
    }
  }

  private getCacheDimensions(): { cw: number; ch: number } {
    const W = window.innerWidth || 1440;
    const H = window.innerHeight || 900;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const maxW = W < 700 ? 960 : 1280;
    const cw = clamp(Math.round(Math.max(W, (H * 16) / 9) * dpr), 854, maxW);
    const ch = Math.round((cw * 9) / 16);
    return { cw, ch };
  }

  private async storeBlobInSlot(
    clipId: ClipId,
    slot: number,
    canvas: HTMLCanvasElement
  ): Promise<void> {
    if (this.destroyed || this.clips[clipId][slot]) return;
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob((b) => resolve(b), 'image/jpeg', 0.88)
    );
    if (!blob || this.destroyed) return;
    const url = URL.createObjectURL(blob);
    this.objectUrls.push(url);
    const img = new Image();
    img.src = url;
    try {
      await img.decode();
    } catch {
      // Fallback if decode rejects
    }
    if (!this.destroyed) {
      this.clips[clipId][slot] = img;
      this.onFrameCallback();
    }
  }

  private decodeClipFrames(clipId: ClipId): Promise<void> {
    const spec = CLIP_SPECS[clipId];
    const { cw, ch } = this.getCacheDimensions();

    return new Promise<void>((resolve) => {
      const video = document.createElement('video');
      video.muted = true;
      video.playsInline = true;
      video.crossOrigin = 'anonymous';
      video.preload = 'auto';
      video.src = spec.url;

      const off = document.createElement('canvas');
      off.width = cw;
      off.height = ch;
      const octx = off.getContext('2d');

      let finished = false;
      let safetyTimer = 0;

      const cleanupAndResolve = () => {
        video.pause();
        video.removeAttribute('src');
        video.load();
        resolve();
      };

      const fillMissingSlots = async () => {
        if (finished) return;
        finished = true;
        clearTimeout(safetyTimer);
        video.pause();

        if (octx && !this.destroyed) {
          for (let n = 0; n <= spec.lastFrame; n++) {
            if (this.destroyed) break;
            if (this.clips[clipId][n]) continue;
            await new Promise<void>((resSeek) => {
              let doneSeek = false;
              const finishSeek = () => {
                if (doneSeek) return;
                doneSeek = true;
                video.removeEventListener('seeked', finishSeek);
                resSeek();
              };
              video.addEventListener('seeked', finishSeek, { once: true });
              video.currentTime = (n + 0.5) / 25;
              setTimeout(finishSeek, 350);
            });
            if (this.destroyed) break;
            octx.drawImage(video, 0, 0, cw, ch);
            await this.storeBlobInSlot(clipId, n, off);
          }
        }
        cleanupAndResolve();
      };

      safetyTimer = window.setTimeout(() => {
        fillMissingSlots();
      }, 20000);

      const startPlaybackCapture = () => {
        if (finished || this.destroyed) return;
        const hasRVFC = 'requestVideoFrameCallback' in video;

        if (!hasRVFC) {
          fillMissingSlots();
          return;
        }

        const onVideoFrame = (
          _now: number,
          metadata: { mediaTime: number }
        ) => {
          if (finished || this.destroyed) return;
          const exactIdx = metadata.mediaTime * 25;
          const slot = clamp(Math.round(exactIdx), 0, spec.lastFrame);
          if (octx && !this.clips[clipId][slot]) {
            octx.drawImage(video, 0, 0, cw, ch);
            this.storeBlobInSlot(clipId, slot, off);
          }
          if (exactIdx >= spec.lastFrame + 0.5 || video.ended) {
            fillMissingSlots();
            return;
          }
          (
            video as HTMLVideoElement & {
              requestVideoFrameCallback: (
                cb: (n: number, m: { mediaTime: number }) => void
              ) => number;
            }
          ).requestVideoFrameCallback(onVideoFrame);
        };

        (
          video as HTMLVideoElement & {
            requestVideoFrameCallback: (
              cb: (n: number, m: { mediaTime: number }) => void
            ) => number;
          }
        ).requestVideoFrameCallback(onVideoFrame);

        video.addEventListener('ended', () => fillMissingSlots(), { once: true });
        video.play().catch(() => {
          fillMissingSlots();
        });
      };

      video.addEventListener('loadeddata', startPlaybackCapture, { once: true });
      video.addEventListener('error', () => {
        clearTimeout(safetyTimer);
        cleanupAndResolve();
      }, { once: true });
    });
  }

  public getNearestFrame(clipId: ClipId, targetIdx: number): HTMLImageElement | undefined {
    const frames = this.clips[clipId];
    if (frames[targetIdx]) return frames[targetIdx];
    for (let d = 1; d <= 11; d++) {
      if (frames[targetIdx - d]) return frames[targetIdx - d];
      if (frames[targetIdx + d]) return frames[targetIdx + d];
    }
    return undefined;
  }

  public destroy() {
    this.destroyed = true;
    for (const url of this.objectUrls) {
      URL.revokeObjectURL(url);
    }
    this.objectUrls = [];
  }
}

export interface DyeState {
  current: SyrupKey;
  from: SyrupKey;
  to: SyrupKey;
  startTime: number;
  seed: number;
  animating: boolean;
}

export class SceneRenderer {
  private maskCanvas = document.createElement('canvas');
  private tempCanvas = document.createElement('canvas');

  private drawFeather(ctx: CanvasRenderingContext2D, W: number, H: number, R: FrameRect) {
    // Left / right edge feather over 20% of R's width if visible on screen
    const sideW = 0.2 * R.w;
    if (R.x > -2 && R.x < W) {
      const g = ctx.createLinearGradient(R.x, 0, R.x + sideW, 0);
      g.addColorStop(0, '#FAF2D8');
      g.addColorStop(1, 'rgba(250,242,216,0)');
      ctx.fillStyle = g;
      ctx.fillRect(R.x - 2, Math.max(0, R.y), sideW + 2, R.h);
    }
    if (R.x + R.w > 0 && R.x + R.w < W + 2) {
      const g = ctx.createLinearGradient(R.x + R.w, 0, R.x + R.w - sideW, 0);
      g.addColorStop(0, '#FAF2D8');
      g.addColorStop(1, 'rgba(250,242,216,0)');
      ctx.fillStyle = g;
      ctx.fillRect(R.x + R.w - sideW, Math.max(0, R.y), sideW + 2, R.h);
    }

    // Top / bottom edge feather over 8% of R's height if visible on screen
    const vertH = 0.08 * R.h;
    if (R.y > -2 && R.y < H) {
      const g = ctx.createLinearGradient(0, R.y, 0, R.y + vertH);
      g.addColorStop(0, '#FAF2D8');
      g.addColorStop(1, 'rgba(250,242,216,0)');
      ctx.fillStyle = g;
      ctx.fillRect(Math.max(0, R.x), R.y - 2, R.w, vertH + 2);
    }
    if (R.y + R.h > 0 && R.y + R.h < H + 2) {
      const g = ctx.createLinearGradient(0, R.y + R.h, 0, R.y + R.h - vertH);
      g.addColorStop(0, '#FAF2D8');
      g.addColorStop(1, 'rgba(250,242,216,0)');
      ctx.fillStyle = g;
      ctx.fillRect(Math.max(0, R.x), R.y + R.h - vertH, R.w, vertH + 2);
    }
  }

  private drawClipSegment(
    ctx: CanvasRenderingContext2D,
    store: StacksMediaStore,
    clipId: ClipId,
    p: number,
    R: FrameRect,
    reducedMotion: boolean
  ) {
    const spec = CLIP_SPECS[clipId];
    if (reducedMotion) {
      const stillKey = p < 0.5 ? spec.startStill : spec.endStill;
      const still = store.stills[stillKey];
      if (still) ctx.drawImage(still, R.x, R.y, R.w, R.h);
      return;
    }

    const f = clamp(p, 0, 1) * spec.lastFrame;
    const i0 = Math.floor(f);
    const i1 = Math.min(spec.lastFrame, i0 + 1);
    const frac = f - i0;

    const img0 = store.getNearestFrame(clipId, i0);
    const img1 = i1 !== i0 ? store.getNearestFrame(clipId, i1) : undefined;

    if (!img0 && !img1) {
      const fallbackStill = store.stills[p < 0.5 ? spec.startStill : spec.endStill];
      if (fallbackStill) {
        ctx.drawImage(fallbackStill, R.x, R.y, R.w, R.h);
      }
      return;
    }

    if (img0) {
      ctx.drawImage(img0, R.x, R.y, R.w, R.h);
    }
    if (img1 && img1 !== img0 && frac > 0.005) {
      ctx.save();
      ctx.globalAlpha = frac;
      ctx.drawImage(img1, R.x, R.y, R.w, R.h);
      ctx.restore();
    }
  }

  private drawDye(
    ctx: CanvasRenderingContext2D,
    store: StacksMediaStore,
    dye: DyeState,
    now: number,
    R: FrameRect,
    reducedMotion: boolean
  ): boolean {
    const fromImg = store.stills[dye.from];
    const toImg = store.stills[dye.to];

    if (!dye.animating || reducedMotion) {
      const img = store.stills[dye.current] || store.stills.honey;
      if (img) ctx.drawImage(img, R.x, R.y, R.w, R.h);
      return false;
    }

    const t = clamp((now - dye.startTime) / 760, 0, 1);
    if (fromImg) {
      ctx.drawImage(fromImg, R.x, R.y, R.w, R.h);
    }

    if (t >= 1) {
      if (toImg) ctx.drawImage(toImg, R.x, R.y, R.w, R.h);
      dye.current = dye.to;
      dye.from = dye.to;
      dye.animating = false;
      return false;
    }

    if (toImg) {
      const rw = Math.max(3, Math.round(R.w));
      const rh = Math.max(3, Math.round(R.h));
      const mw = Math.max(1, Math.round(rw / 3));
      const mh = Math.max(1, Math.round(rh / 3));

      if (this.maskCanvas.width !== mw || this.maskCanvas.height !== mh) {
        this.maskCanvas.width = mw;
        this.maskCanvas.height = mh;
      }
      if (this.tempCanvas.width !== rw || this.tempCanvas.height !== rh) {
        this.tempCanvas.width = rw;
        this.tempCanvas.height = rh;
      }

      const mctx = this.maskCanvas.getContext('2d');
      const tctx = this.tempCanvas.getContext('2d');
      if (mctx && tctx) {
        // 1. Organic 72-point polar blob mask
        mctx.clearRect(0, 0, mw, mh);
        const blurPx = Math.max(2, 0.012 * mw);
        mctx.save();
        mctx.filter = `blur(${blurPx}px)`;
        mctx.fillStyle = '#FFFFFF';
        mctx.beginPath();

        const cx = 0.5 * mw;
        const cy = 0.6 * mh;
        const e = t * (1.15 - 0.15 * t);
        const baseR = 0.185 * mw * e;

        for (let k = 0; k < 72; k++) {
          const a = (k / 72) * Math.PI * 2;
          const wobble =
            1 +
            0.16 * Math.sin(5 * a + dye.seed + 5 * t) +
            0.09 * Math.sin(9 * a - 1.7 * dye.seed - 3.4 * t) +
            0.05 * Math.sin(14 * a + 0.6 * dye.seed);
          const r = baseR * wobble;
          const px = cx + Math.cos(a) * r * 1.25;
          const py = cy + Math.sin(a) * r * 0.9;
          if (k === 0) mctx.moveTo(px, py);
          else mctx.lineTo(px, py);
        }
        mctx.closePath();
        mctx.fill();
        mctx.restore();

        // 2. Composite "to" still with mask via destination-in
        tctx.clearRect(0, 0, rw, rh);
        tctx.globalCompositeOperation = 'source-over';
        tctx.drawImage(toImg, 0, 0, rw, rh);
        tctx.globalCompositeOperation = 'destination-in';
        tctx.drawImage(this.maskCanvas, 0, 0, rw, rh);
        tctx.globalCompositeOperation = 'source-over';

        ctx.drawImage(this.tempCanvas, R.x, R.y, R.w, R.h);
      }
    }

    return true;
  }

  public render(
    ctx: CanvasRenderingContext2D,
    W: number,
    H: number,
    shown: number,
    store: StacksMediaStore,
    dye: DyeState,
    now: number,
    activeBand: 'top' | 'middle' | 'bottom' | null,
    dimAmount: number,
    reducedMotion: boolean
  ): FrameRect {
    ctx.fillStyle = '#FAF2D8';
    ctx.fillRect(0, 0, W, H);

    const R = computeFrameRect(W, H);

    // Determine what to draw based on shown (0 -> 11.35)
    if (shown < 0.35) {
      const hero = store.stills.hero || store.getNearestFrame('c1', 0);
      if (hero) ctx.drawImage(hero, R.x, R.y, R.w, R.h);
    } else if (shown < 2.95) {
      const p = (shown - 0.35) / 2.6;
      this.drawClipSegment(ctx, store, 'c1', p, R, reducedMotion);
    } else if (shown < 5.75) {
      // Between turn start (2.95) and c2 start (5.75): show dye / honey still
      if (dye.current !== 'honey' || dye.animating) {
        this.drawDye(ctx, store, dye, now, R, reducedMotion);
      } else {
        const honeyImg = store.stills.honey || store.getNearestFrame('c1', 105);
        if (honeyImg) ctx.drawImage(honeyImg, R.x, R.y, R.w, R.h);
      }
    } else if (shown < 7.25) {
      const p = (shown - 5.75) / 1.5;
      this.drawClipSegment(ctx, store, 'c2', p, R, reducedMotion);
    } else if (shown < 9.05) {
      // Hold clip 2 frame 72 (fallback: three)
      const f72 = !reducedMotion ? store.getNearestFrame('c2', 72) : undefined;
      const img = f72 || store.stills.three;
      if (img) ctx.drawImage(img, R.x, R.y, R.w, R.h);
    } else if (shown < 10.45) {
      const p = (shown - 9.05) / 1.4;
      this.drawClipSegment(ctx, store, 'c3', p, R, reducedMotion);
    } else {
      // Hold clip 3 frame 70 (fallback: seated)
      const f70 = !reducedMotion ? store.getNearestFrame('c3', 70) : undefined;
      const img = f70 || store.stills.seated;
      if (img) ctx.drawImage(img, R.x, R.y, R.w, R.h);
    }

    // Hover dimming on beat 5 (more)
    if (dimAmount > 0.005 && activeBand) {
      const band = PANCAKE_BANDS.find((b) => b.id === activeBand);
      if (band) {
        const mapX = (fx: number) => R.x + (fx / 1920) * R.w;
        const mapY = (fy: number) => R.y + (fy / 1080) * R.h;

        ctx.save();
        ctx.beginPath();
        // Outer stack region: x 540..1385, y 330..860
        ctx.rect(mapX(540), mapY(330), mapX(1385) - mapX(540), mapY(860) - mapY(330));
        // Cut out active band: x 680..1245, y band.yMin..band.yMax
        ctx.rect(
          mapX(680),
          mapY(band.yMin),
          mapX(1245) - mapX(680),
          mapY(band.yMax) - mapY(band.yMin)
        );
        ctx.fillStyle = `rgba(250, 242, 216, ${0.55 * dimAmount})`;
        ctx.fill('evenodd');
        ctx.restore();
      }
    }

    this.drawFeather(ctx, W, H, R);
    return R;
  }
}
