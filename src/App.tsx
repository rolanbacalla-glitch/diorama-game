import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CoverPropId,
  DIFFICULTY_META,
  DIFFICULTY_ORDER,
  DifficultyLevel,
  getNextDifficulty,
  getOtherSceneId,
  getProgressKey,
  HiddenItemDef,
  ItemId,
  ProgressKey,
  SCENE_ORDER,
  SceneId,
  SCENES_MANIFEST,
} from './data/sceneManifest';
import { generateHuntRound } from './data/huntEngine';
import { soundEngine } from './audio/soundEngine';
import { DioramaStage, HintTarget } from './components/DioramaStage';
import { ChecklistTray } from './components/ChecklistTray';
import { ControlDock } from './components/ControlDock';
import {
  CompletionPostcard,
  EffectsLayer,
  FlyingCloneEffect,
  HintLeafArcEffect,
  LoupeModal,
  SettingsModal,
  SparkleEffect,
  TitleScreen,
} from './components/Overlays';

type GameState = 'TITLE' | 'PLAYING' | 'COMPLETED';

interface LevelProgress {
  roundNumber: number;
  items: HiddenItemDef[];
  collectedIds: Set<ItemId>;
  openedCovers: Set<CoverPropId>;
  completedEver: boolean;
}

interface CameraState {
  tx: number;
  ty: number;
  zoom: number;
}

interface CameraTween {
  startTx: number;
  startTy: number;
  startZoom: number;
  endTx: number;
  endTy: number;
  endZoom: number;
  startTime: number;
  duration: number;
}

const MIN_ZOOM = 1.0;
const MAX_ZOOM = 3.0;
const PAN_THRESHOLD_PX = 8;
const STORAGE_KEY = 'autumn_haven_progress_v1';

interface SavedState {
  completedKeys: string[];
  isMuted?: boolean;
  highContrastAssist?: boolean;
  reducedMotion?: boolean;
}

function loadSavedState(): SavedState | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SavedState>;
    return {
      completedKeys: Array.isArray(parsed.completedKeys)
        ? parsed.completedKeys.filter((k): k is string => typeof k === 'string')
        : [],
      isMuted: typeof parsed.isMuted === 'boolean' ? parsed.isMuted : undefined,
      highContrastAssist:
        typeof parsed.highContrastAssist === 'boolean' ? parsed.highContrastAssist : undefined,
      reducedMotion: typeof parsed.reducedMotion === 'boolean' ? parsed.reducedMotion : undefined,
    };
  } catch {
    return null;
  }
}

function saveState(state: SavedState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

function clamp(val: number, min: number, max: number) {
  return Math.max(min, Math.min(max, val));
}

function createInitialProgress(savedCompletedKeys?: Set<string>): Record<ProgressKey, LevelProgress> {
  const entries = {} as Record<ProgressKey, LevelProgress>;
  SCENE_ORDER.forEach((sid) => {
    DIFFICULTY_ORDER.forEach((diff) => {
      const key = getProgressKey(sid, diff);
      entries[key] = {
        roundNumber: 1,
        items: generateHuntRound(sid, diff, 1),
        collectedIds: new Set(),
        openedCovers: new Set(),
        completedEver: savedCompletedKeys?.has(key) ?? false,
      };
    });
  });
  return entries;
}

export default function App() {
  const savedRef = useRef<SavedState | null | undefined>(undefined);
  if (savedRef.current === undefined) {
    savedRef.current = loadSavedState();
  }

  const [gameState, setGameState] = useState<GameState>('TITLE');
  const [sceneId, setSceneId] = useState<SceneId>('street_market');
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('easy');
  const [progressByKey, setProgressByKey] = useState<Record<ProgressKey, LevelProgress>>(() =>
    createInitialProgress(new Set(savedRef.current?.completedKeys ?? []))
  );

  // Settings & accessibility state
  const [isMuted, setIsMuted] = useState(() => savedRef.current?.isMuted ?? false);
  const [highContrastAssist, setHighContrastAssist] = useState(
    () => savedRef.current?.highContrastAssist ?? false
  );
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (savedRef.current?.reducedMotion !== undefined) {
      return savedRef.current.reducedMotion;
    }
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [inspectedItem, setInspectedItem] = useState<HiddenItemDef | null>(null);

  // Visual feedback & hint state
  const [zoomDisplay, setZoomDisplay] = useState(1.0);
  const [hintTarget, setHintTarget] = useState<HintTarget | null>(null);
  const [hintArc, setHintArc] = useState<HintLeafArcEffect | null>(null);
  const [aiHintText, setAiHintText] = useState<string | null>(null);
  const aiHintTimeoutRef = useRef<number | null>(null);
  const [sparkles, setSparkles] = useState<SparkleEffect[]>([]);
  const [flyingClones, setFlyingClones] = useState<FlyingCloneEffect[]>([]);

  const activeScene = SCENES_MANIFEST[sceneId];
  const diffConfig = DIFFICULTY_META[difficulty];
  const activeKey = getProgressKey(sceneId, difficulty);
  const currentProgress = progressByKey[activeKey];
  const activeItems = currentProgress.items;
  const activeRoundNumber = currentProgress.roundNumber;

  const activeCollectedIds = currentProgress.collectedIds;
  const openedCovers = currentProgress.openedCovers;

  // Track which of the (diorama × difficulty) levels have been completed at least once
  const completedKeys = useMemo(() => {
    const done = new Set<ProgressKey>();
    SCENE_ORDER.forEach((sid) => {
      DIFFICULTY_ORDER.forEach((diff) => {
        const key = getProgressKey(sid, diff);
        const prog = progressByKey[key];
        const allFoundNow =
          prog.items.length > 0 && prog.items.every((it) => prog.collectedIds.has(it.id));
        if (prog.completedEver || allFoundNow) {
          done.add(key);
        }
      });
    });
    return done;
  }, [progressByKey]);

  // DOM & 60fps Camera refs (mutated in rAF to avoid React re-renders during drag/pinch)
  const stageRef = useRef<HTMLDivElement | null>(null);
  const worldLayerRef = useRef<HTMLDivElement | null>(null);
  const stageSizeRef = useRef({ width: 375, height: 640 });
  const cameraRef = useRef<CameraState>({ tx: 0, ty: 0, zoom: 1.0 });
  const velocityRef = useRef({ vx: 0, vy: 0 });
  const tweenRef = useRef<CameraTween | null>(null);

  // Pointer tracking refs for pan-vs-tap disambiguation & two-finger pinch-zoom
  const activePointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const pinchRef = useRef<{
    initialDist: number;
    initialZoom: number;
    worldMidX: number;
    worldMidY: number;
  } | null>(null);
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    lastX: number;
    lastY: number;
    lastTime: number;
    moved: boolean;
    wasPinch: boolean;
  } | null>(null);
  const lastEmptyTapRef = useRef<{ time: number; x: number; y: number } | null>(null);
  const effectIdRef = useRef(1);
  const hintTimeoutRef = useRef<number | null>(null);
  const completionTimeoutRef = useRef<number | null>(null);
  const transientTimersRef = useRef<Set<number>>(new Set());
  const hintAbortRef = useRef<AbortController | null>(null);

  const scheduleTimeout = useCallback((fn: () => void, ms: number): number => {
    const id = window.setTimeout(() => {
      transientTimersRef.current.delete(id);
      fn();
    }, ms);
    transientTimersRef.current.add(id);
    return id;
  }, []);

  const clearTransientEffects = useCallback(() => {
    transientTimersRef.current.forEach((id) => window.clearTimeout(id));
    transientTimersRef.current.clear();
    if (hintTimeoutRef.current !== null) {
      window.clearTimeout(hintTimeoutRef.current);
      hintTimeoutRef.current = null;
    }
    if (aiHintTimeoutRef.current !== null) {
      window.clearTimeout(aiHintTimeoutRef.current);
      aiHintTimeoutRef.current = null;
    }
    if (completionTimeoutRef.current !== null) {
      window.clearTimeout(completionTimeoutRef.current);
      completionTimeoutRef.current = null;
    }
    if (hintAbortRef.current) {
      hintAbortRef.current.abort();
      hintAbortRef.current = null;
    }
    setSparkles([]);
    setFlyingClones([]);
    setHintArc(null);
    setHintTarget(null);
    setAiHintText(null);
  }, []);

  // Sync mute preference into procedural sound engine on initial load & changes
  useEffect(() => {
    soundEngine.setMuted(isMuted);
  }, [isMuted]);

  // Persist completed level keys & accessibility preferences in localStorage
  useEffect(() => {
    saveState({
      completedKeys: Array.from(completedKeys),
      isMuted,
      highContrastAssist,
      reducedMotion,
    });
  }, [completedKeys, highContrastAssist, isMuted, reducedMotion]);

  // Cancel any pending timers or in-flight hint request on unmount
  useEffect(() => {
    return () => {
      transientTimersRef.current.forEach((id) => window.clearTimeout(id));
      transientTimersRef.current.clear();
      if (hintTimeoutRef.current !== null) window.clearTimeout(hintTimeoutRef.current);
      if (aiHintTimeoutRef.current !== null) window.clearTimeout(aiHintTimeoutRef.current);
      if (completionTimeoutRef.current !== null) window.clearTimeout(completionTimeoutRef.current);
      if (hintAbortRef.current) hintAbortRef.current.abort();
    };
  }, []);

  const worldW = activeScene.worldWidth;
  const worldH = activeScene.worldHeight;

  const getBaseScale = useCallback(() => {
    const { width, height } = stageSizeRef.current;
    return Math.max(width / worldW, height / worldH);
  }, [worldH, worldW]);

  const clampCamera = useCallback(
    (tx: number, ty: number, zoom: number): CameraState => {
      const clampedZoom = clamp(zoom, MIN_ZOOM, MAX_ZOOM);
      const effScale = getBaseScale() * clampedZoom;
      const { width, height } = stageSizeRef.current;
      const bottomClearance = gameState === 'PLAYING' ? 84 : 0;
      const minX = Math.min(0, width - worldW * effScale);
      const minY = Math.min(0, height - bottomClearance - worldH * effScale);
      return {
        tx: clamp(tx, minX, 0),
        ty: clamp(ty, minY, 0),
        zoom: clampedZoom,
      };
    },
    [gameState, getBaseScale, worldH, worldW]
  );

  const applyCameraTransform = useCallback(
    (cam: CameraState, syncZoomBadge = false) => {
      cameraRef.current = cam;
      const effScale = getBaseScale() * cam.zoom;
      if (worldLayerRef.current) {
        worldLayerRef.current.style.transform = `translate3d(${cam.tx}px, ${cam.ty}px, 0) scale(${effScale})`;
      }
      if (syncZoomBadge) {
        setZoomDisplay((prev) => (Math.abs(prev - cam.zoom) > 0.015 ? cam.zoom : prev));
      }
    },
    [getBaseScale]
  );

  const getCenteredCamera = useCallback(
    (worldX: number, worldY: number, zoom: number): CameraState => {
      const clampedZoom = clamp(zoom, MIN_ZOOM, MAX_ZOOM);
      const effScale = getBaseScale() * clampedZoom;
      const { width, height } = stageSizeRef.current;
      const rawTx = width / 2 - worldX * effScale;
      const rawTy = height * 0.47 - worldY * effScale;
      return clampCamera(rawTx, rawTy, clampedZoom);
    },
    [clampCamera, getBaseScale]
  );

  const animateCameraTo = useCallback(
    (target: CameraState, durationMs = 460) => {
      velocityRef.current = { vx: 0, vy: 0 };
      if (reducedMotion || durationMs <= 0) {
        tweenRef.current = null;
        applyCameraTransform(target, true);
        return;
      }
      const cur = cameraRef.current;
      tweenRef.current = {
        startTx: cur.tx,
        startTy: cur.ty,
        startZoom: cur.zoom,
        endTx: target.tx,
        endTy: target.ty,
        endZoom: target.zoom,
        startTime: performance.now(),
        duration: durationMs,
      };
    },
    [applyCameraTransform, reducedMotion]
  );

  // Preload only the active diorama + next diorama in the background to save mobile bandwidth
  useEffect(() => {
    const nextId = getOtherSceneId(sceneId);
    [SCENES_MANIFEST[sceneId].imageUrl, SCENES_MANIFEST[nextId].imageUrl].forEach((url) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = url;
    });
  }, [sceneId]);

  // Observe stage container size & maintain clean boundary clamping on resize
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const isFirst =
          stageSizeRef.current.width === 375 &&
          stageSizeRef.current.height === 640 &&
          cameraRef.current.tx === 0 &&
          cameraRef.current.ty === 0;
        stageSizeRef.current = { width: rect.width, height: rect.height };
        if (isFirst) {
          const focus = SCENES_MANIFEST[sceneId].defaultFocus;
          const initial = getCenteredCamera(focus.x, focus.y, 1.0);
          applyCameraTransform(initial, true);
        } else {
          const clamped = clampCamera(
            cameraRef.current.tx,
            cameraRef.current.ty,
            cameraRef.current.zoom
          );
          applyCameraTransform(clamped, true);
        }
      }
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, [applyCameraTransform, clampCamera, getCenteredCamera, sceneId]);

  // Main 60fps animation loop (paused automatically when tab/app is hidden)
  useEffect(() => {
    let rafId = 0;
    let lastTs = performance.now();
    let isHidden = typeof document !== 'undefined' ? document.hidden : false;

    const tick = (now: number) => {
      if (isHidden) {
        rafId = 0;
        return;
      }
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;

      if (gameState === 'TITLE' && !reducedMotion) {
        const t = now * 0.00022;
        const base = SCENES_MANIFEST[sceneId].defaultFocus;
        const focusX = base.x + Math.sin(t) * 200;
        const focusY = base.y + Math.cos(t * 0.8) * 145;
        const cam = getCenteredCamera(focusX, focusY, 1.18);
        applyCameraTransform(cam, false);
      } else if (tweenRef.current) {
        const tw = tweenRef.current;
        const rawProgress = (now - tw.startTime) / tw.duration;
        const p = clamp(rawProgress, 0, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const nextCam = clampCamera(
          tw.startTx + (tw.endTx - tw.startTx) * eased,
          tw.startTy + (tw.endTy - tw.startTy) * eased,
          tw.startZoom + (tw.endZoom - tw.startZoom) * eased
        );
        applyCameraTransform(nextCam, true);
        if (p >= 1) {
          tweenRef.current = null;
        }
      } else if (
        !dragRef.current &&
        !pinchRef.current &&
        (Math.abs(velocityRef.current.vx) > 0.02 || Math.abs(velocityRef.current.vy) > 0.02)
      ) {
        const decay = Math.pow(0.91, dt * 60);
        velocityRef.current.vx *= decay;
        velocityRef.current.vy *= decay;

        const cur = cameraRef.current;
        const next = clampCamera(
          cur.tx + velocityRef.current.vx * (dt * 1000),
          cur.ty + velocityRef.current.vy * (dt * 1000),
          cur.zoom
        );
        if (next.tx === cur.tx) velocityRef.current.vx = 0;
        if (next.ty === cur.ty) velocityRef.current.vy = 0;
        applyCameraTransform(next, false);
      }

      rafId = requestAnimationFrame(tick);
    };

    const handleVisibilityChange = () => {
      isHidden = document.hidden;
      if (isHidden) {
        soundEngine.suspend();
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else if (!rafId) {
        lastTs = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    if (!isHidden) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [applyCameraTransform, clampCamera, gameState, getCenteredCamera, reducedMotion, sceneId]);

  const spawnSparkle = useCallback(
    (x: number, y: number, kind: 'collect' | 'rustle') => {
      const id = effectIdRef.current++;
      setSparkles((prev) => [...prev, { id, x, y, kind }]);
      scheduleTimeout(() => {
        setSparkles((prev) => prev.filter((sp) => sp.id !== id));
      }, 700);
    },
    [scheduleTimeout]
  );

  // Collect a discovered item with full audiovisual juice
  const collectItem = useCallback(
    (item: HiddenItemDef, screenX: number, screenY: number) => {
      if (currentProgress.collectedIds.has(item.id)) return;

      const nextCollected = new Set(currentProgress.collectedIds);
      nextCollected.add(item.id);
      const total = activeItems.length;
      const isNowComplete = nextCollected.size >= total;

      setProgressByKey((prev) => ({
        ...prev,
        [activeKey]: {
          ...prev[activeKey],
          collectedIds: nextCollected,
          completedEver: prev[activeKey].completedEver || isNowComplete,
        },
      }));

      soundEngine.playCollectChime(nextCollected.size / total);
      spawnSparkle(screenX, screenY, 'collect');
      setHintTarget(null);

      // Curved flying clone into top checklist tray slot
      const tileEl = document.querySelector<HTMLElement>(`[data-tile-id="${item.id}"]`);
      const rect = tileEl?.getBoundingClientRect();
      const toX = rect ? rect.left + rect.width / 2 : window.innerWidth * 0.5;
      const toY = rect ? rect.top + rect.height / 2 : 76;

      const cloneId = effectIdRef.current++;
      setFlyingClones((clones) => [
        ...clones,
        { id: cloneId, itemId: item.id, fromX: screenX, fromY: screenY, toX, toY },
      ]);
      scheduleTimeout(() => {
        setFlyingClones((clones) => clones.filter((c) => c.id !== cloneId));
      }, 720);

      // Level Completion Celebration!
      if (nextCollected.size >= total) {
        const focus = SCENES_MANIFEST[sceneId].defaultFocus;
        if (completionTimeoutRef.current !== null) {
          window.clearTimeout(completionTimeoutRef.current);
        }
        completionTimeoutRef.current = window.setTimeout(() => {
          completionTimeoutRef.current = null;
          setGameState('COMPLETED');
          soundEngine.playVictoryFanfare();
          const overview = getCenteredCamera(focus.x, focus.y, 1.0);
          animateCameraTo(overview, 650);
        }, 680);
      }
    },
    [
      activeItems.length,
      activeKey,
      animateCameraTo,
      currentProgress.collectedIds,
      getCenteredCamera,
      sceneId,
      scheduleTimeout,
      spawnSparkle,
    ]
  );

  // Accessible Screen-Space Hit Testing (guarantees >= 26px radius / 52x52px touch target)
  const handleStageTap = useCallback(
    (clientX: number, clientY: number) => {
      if (gameState !== 'PLAYING' || !stageRef.current) return;

      const stageRect = stageRef.current.getBoundingClientRect();
      const sx = clientX - stageRect.left;
      const sy = clientY - stageRect.top;
      const cam = cameraRef.current;
      const effScale = getBaseScale() * cam.zoom;
      const wx = (sx - cam.tx) / effScale;
      const wy = (sy - cam.ty) / effScale;

      // 1. Check all visible uncollected hidden items
      let bestItem: HiddenItemDef | null = null;
      let bestItemDist = Infinity;

      const minTouchPx = diffConfig.camoMode ? 22 : 26;
      for (const item of activeItems) {
        if (activeCollectedIds.has(item.id)) continue;
        if (item.coverPropId && !openedCovers.has(item.coverPropId)) continue;

        const distPx = Math.hypot((item.x - wx) * effScale, (item.y - wy) * effScale);
        const minHitPx = Math.max(item.hitRadius * effScale, minTouchPx);
        if (distPx <= minHitPx && distPx < bestItemDist) {
          bestItem = item;
          bestItemDist = distPx;
        }
      }

      if (bestItem) {
        lastEmptyTapRef.current = null;
        collectItem(bestItem, clientX, clientY);
        return;
      }

      // 2. On Explorer (Medium) & Master (Hard), check interactive unopened cover props
      if (diffConfig.usesCovers) {
        for (const cover of activeScene.coverProps) {
          if (openedCovers.has(cover.id)) continue;
          const distPx = Math.hypot((cover.x - wx) * effScale, (cover.y - wy) * effScale);
          const minHitPx = Math.max(cover.hitRadius * effScale, 32);
          if (distPx <= minHitPx) {
            lastEmptyTapRef.current = null;
            setProgressByKey((prev) => {
              const nextCovers = new Set(prev[activeKey].openedCovers);
              nextCovers.add(cover.id);
              return {
                ...prev,
                [activeKey]: {
                  ...prev[activeKey],
                  openedCovers: nextCovers,
                },
              };
            });
            soundEngine.playCoverReveal(cover.soundType);
            spawnSparkle(clientX, clientY, 'collect');
            return;
          }
        }
      }

      // 3. Empty scenery tap: double-tap zoom or gentle brush/rustle (zero penalty!)
      const now = performance.now();
      const prevTap = lastEmptyTapRef.current;
      if (
        prevTap &&
        now - prevTap.time < 300 &&
        Math.hypot(clientX - prevTap.x, clientY - prevTap.y) < 30
      ) {
        lastEmptyTapRef.current = null;
        const targetZoom = cam.zoom < 1.55 ? 2.0 : 1.0;
        const targetCam = getCenteredCamera(wx, wy, targetZoom);
        animateCameraTo(targetCam, 360);
        soundEngine.playUiClick();
        return;
      }

      lastEmptyTapRef.current = { time: now, x: clientX, y: clientY };
      soundEngine.playLeafRustle();
      spawnSparkle(clientX, clientY, 'rustle');
    },
    [
      activeCollectedIds,
      activeItems,
      activeKey,
      activeScene.coverProps,
      animateCameraTo,
      collectItem,
      diffConfig.camoMode,
      diffConfig.usesCovers,
      gameState,
      getBaseScale,
      getCenteredCamera,
      openedCovers,
      spawnSparkle,
    ]
  );

  // Keyboard-accessible collection & cover reveal helpers for DioramaStage
  const worldToScreen = useCallback(
    (wx: number, wy: number) => {
      const stageRect = stageRef.current?.getBoundingClientRect();
      const cam = cameraRef.current;
      const effScale = getBaseScale() * cam.zoom;
      return {
        x: (stageRect?.left ?? 0) + cam.tx + wx * effScale,
        y: (stageRect?.top ?? 0) + cam.ty + wy * effScale,
      };
    },
    [getBaseScale]
  );

  const handleKeyboardSelectItem = useCallback(
    (item: HiddenItemDef) => {
      if (gameState !== 'PLAYING') return;
      const pt = worldToScreen(item.x, item.y);
      collectItem(item, pt.x, pt.y);
    },
    [collectItem, gameState, worldToScreen]
  );

  const handleKeyboardOpenCover = useCallback(
    (coverId: CoverPropId) => {
      if (gameState !== 'PLAYING' || openedCovers.has(coverId)) return;
      const cover = activeScene.coverProps.find((cp) => cp.id === coverId);
      if (!cover) return;
      setProgressByKey((prev) => {
        const nextCovers = new Set(prev[activeKey].openedCovers);
        nextCovers.add(cover.id);
        return {
          ...prev,
          [activeKey]: {
            ...prev[activeKey],
            openedCovers: nextCovers,
          },
        };
      });
      const pt = worldToScreen(cover.x, cover.y);
      soundEngine.playCoverReveal(cover.soundType);
      spawnSparkle(pt.x, pt.y, 'collect');
    },
    [activeKey, activeScene.coverProps, gameState, openedCovers, spawnSparkle, worldToScreen]
  );

  // Pointer Events on the Diorama Stage (8px Pan vs Tap + Two-Finger Pinch + Inertia)
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (gameState !== 'PLAYING') return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    e.currentTarget.setPointerCapture(e.pointerId);
    tweenRef.current = null;
    velocityRef.current = { vx: 0, vy: 0 };

    activePointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (activePointersRef.current.size === 2 && stageRef.current) {
      const pts = Array.from(activePointersRef.current.values());
      const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      const midX = (pts[0].x + pts[1].x) / 2;
      const midY = (pts[0].y + pts[1].y) / 2;
      const rect = stageRef.current.getBoundingClientRect();
      const cam = cameraRef.current;
      const effScale = getBaseScale() * cam.zoom;

      pinchRef.current = {
        initialDist: Math.max(dist, 10),
        initialZoom: cam.zoom,
        worldMidX: (midX - rect.left - cam.tx) / effScale,
        worldMidY: (midY - rect.top - cam.ty) / effScale,
      };
      if (dragRef.current) {
        dragRef.current.wasPinch = true;
        dragRef.current.moved = true;
      }
      return;
    }

    if (activePointersRef.current.size === 1) {
      dragRef.current = {
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        lastX: e.clientX,
        lastY: e.clientY,
        lastTime: performance.now(),
        moved: false,
        wasPinch: false,
      };
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (gameState !== 'PLAYING') return;
    if (!activePointersRef.current.has(e.pointerId)) return;

    activePointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (activePointersRef.current.size === 2 && pinchRef.current && stageRef.current) {
      const pts = Array.from(activePointersRef.current.values());
      const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      const midX = (pts[0].x + pts[1].x) / 2;
      const midY = (pts[0].y + pts[1].y) / 2;
      const rect = stageRef.current.getBoundingClientRect();

      const nextZoom = clamp(
        pinchRef.current.initialZoom * (dist / pinchRef.current.initialDist),
        MIN_ZOOM,
        MAX_ZOOM
      );
      const nextEffScale = getBaseScale() * nextZoom;
      const rawTx = midX - rect.left - pinchRef.current.worldMidX * nextEffScale;
      const rawTy = midY - rect.top - pinchRef.current.worldMidY * nextEffScale;
      applyCameraTransform(clampCamera(rawTx, rawTy, nextZoom), true);
      return;
    }

    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;

    const totalDist = Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY);
    if (!drag.moved && totalDist > PAN_THRESHOLD_PX) {
      drag.moved = true;
    }

    if (drag.moved) {
      const dx = e.clientX - drag.lastX;
      const dy = e.clientY - drag.lastY;
      const now = performance.now();
      const dtMs = Math.max(now - drag.lastTime, 4);

      const cur = cameraRef.current;
      applyCameraTransform(clampCamera(cur.tx + dx, cur.ty + dy, cur.zoom), false);

      velocityRef.current.vx = velocityRef.current.vx * 0.45 + (dx / dtMs) * 0.55;
      velocityRef.current.vy = velocityRef.current.vy * 0.45 + (dy / dtMs) * 0.55;

      drag.lastX = e.clientX;
      drag.lastY = e.clientY;
      drag.lastTime = now;
    }
  };

  const handlePointerUpOrCancel = (e: React.PointerEvent<HTMLDivElement>) => {
    activePointersRef.current.delete(e.pointerId);

    if (activePointersRef.current.size < 2) {
      pinchRef.current = null;
    }

    const drag = dragRef.current;
    if (drag && drag.pointerId === e.pointerId) {
      const shouldTap = !drag.moved && !drag.wasPinch && e.type === 'pointerup';
      dragRef.current = null;
      if (shouldTap) {
        velocityRef.current = { vx: 0, vy: 0 };
        handleStageTap(e.clientX, e.clientY);
      }
    }
  };

  // Non-passive mouse-wheel zoom anchored cleanly under the cursor
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (gameState !== 'PLAYING') return;
      e.preventDefault();
      tweenRef.current = null;
      velocityRef.current = { vx: 0, vy: 0 };

      const rect = el.getBoundingClientRect();
      const sx = e.clientX - rect.left;
      const sy = e.clientY - rect.top;

      const cur = cameraRef.current;
      const curEffScale = getBaseScale() * cur.zoom;
      const wx = (sx - cur.tx) / curEffScale;
      const wy = (sy - cur.ty) / curEffScale;

      const zoomFactor = Math.exp(-e.deltaY * 0.0016);
      const nextZoom = clamp(cur.zoom * zoomFactor, MIN_ZOOM, MAX_ZOOM);
      const nextEffScale = getBaseScale() * nextZoom;

      const rawTx = sx - wx * nextEffScale;
      const rawTy = sy - wy * nextEffScale;
      applyCameraTransform(clampCamera(rawTx, rawTy, nextZoom), true);
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [applyCameraTransform, clampCamera, gameState, getBaseScale]);

  // Tiered Hint Action: Pinpoint whisper on Cozy/Explorer; Warm Search-Zone Halo on Master
  const triggerHint = useCallback(() => {
    if (gameState !== 'PLAYING' || !stageRef.current) return;
    const nextUncollected = activeItems.find((item) => !activeCollectedIds.has(item.id));
    if (!nextUncollected) return;

    soundEngine.playHintWhisper();

    const isWideZone = diffConfig.hintStyle === 'wide-zone';
    const isZoneHint = diffConfig.hintStyle === 'zone' || isWideZone;
    // Deterministic gentle offset for zone/wide-zone hints so the item stays inside the halo without spoiling its exact pixel
    let targetX = nextUncollected.x;
    let targetY = nextUncollected.y;
    if (isZoneHint) {
      const seed = nextUncollected.id
        .split('')
        .reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
      const angle = ((seed % 12) / 12) * Math.PI * 2;
      const offsetRadius = isWideZone ? 105 : 62;
      targetX = clamp(nextUncollected.x + Math.cos(angle) * offsetRadius, 180, worldW - 180);
      targetY = clamp(nextUncollected.y + Math.sin(angle) * offsetRadius, 180, worldH - 180);
    }

    const targetZoom = Math.max(
      cameraRef.current.zoom,
      isWideZone ? 1.32 : isZoneHint ? 1.4 : 1.62
    );
    const destCam = getCenteredCamera(targetX, targetY, targetZoom);
    animateCameraTo(destCam, 540);

    const tileEl = document.querySelector<HTMLElement>(
      `[data-tile-id="${nextUncollected.id}"]`
    );
    const tileRect = tileEl?.getBoundingClientRect();
    const fromX = tileRect ? tileRect.left + tileRect.width / 2 : window.innerWidth * 0.5;
    const fromY = tileRect ? tileRect.top + tileRect.height / 2 : 76;

    const stageRect = stageRef.current.getBoundingClientRect();
    const destEffScale = getBaseScale() * destCam.zoom;
    const toX = stageRect.left + destCam.tx + targetX * destEffScale;
    const toY = stageRect.top + destCam.ty + targetY * destEffScale;

    const arcId = effectIdRef.current++;
    setHintArc({ id: arcId, fromX, fromY, toX, toY });
    scheduleTimeout(() => {
      setHintArc((cur) => (cur?.id === arcId ? null : cur));
    }, 900);

    const rippleKey = effectIdRef.current++;
    setHintTarget({
      x: targetX,
      y: targetY,
      mode: diffConfig.hintStyle,
      key: rippleKey,
    });
    if (hintTimeoutRef.current !== null) {
      window.clearTimeout(hintTimeoutRef.current);
    }
    hintTimeoutRef.current = window.setTimeout(() => {
      hintTimeoutRef.current = null;
      setHintTarget(null);
    }, isWideZone ? 6000 : isZoneHint ? 5600 : 4800);

    // Cancel any previous in-flight AI hint request before starting a new one
    if (hintAbortRef.current) {
      hintAbortRef.current.abort();
    }
    const controller = new AbortController();
    hintAbortRef.current = controller;

    // Fetch a non-blocking AI whisper hint from the optional server proxy
    void (async () => {
      try {
        const res = await fetch('/api/hint', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            sceneId: activeScene.id,
            itemName: nextUncollected.name,
          }),
        });
        if (!res.ok) return;
        const data = (await res.json()) as { hint?: string };
        if (controller.signal.aborted) return;
        if (data.hint) {
          setAiHintText(data.hint);
          if (aiHintTimeoutRef.current !== null) {
            window.clearTimeout(aiHintTimeoutRef.current);
          }
          aiHintTimeoutRef.current = window.setTimeout(() => {
            aiHintTimeoutRef.current = null;
            setAiHintText(null);
          }, 6500);
        }
      } catch {
        // Silently ignore aborted requests or when the optional AI hint service is offline
      } finally {
        if (hintAbortRef.current === controller) {
          hintAbortRef.current = null;
        }
      }
    })();
  }, [
    activeCollectedIds,
    activeItems,
    activeScene.id,
    animateCameraTo,
    diffConfig.hintStyle,
    gameState,
    getBaseScale,
    getCenteredCamera,
    scheduleTimeout,
    worldH,
    worldW,
  ]);

  const handleResetZoom = useCallback(() => {
    soundEngine.playUiClick();
    const focus = SCENES_MANIFEST[sceneId].defaultFocus;
    const overview = getCenteredCamera(focus.x, focus.y, 1.0);
    animateCameraTo(overview, 400);
  }, [animateCameraTo, getCenteredCamera, sceneId]);

  const handleToggleAudio = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      soundEngine.setMuted(next);
      if (!next) {
        soundEngine.playUiClick();
      }
      return next;
    });
  }, []);

  // Deal a brand-new shuffled mix of items & roaming hiding spots for any (scene, difficulty)
  const dealFreshRound = useCallback(
    (targetSceneId?: SceneId, targetDifficulty?: DifficultyLevel) => {
      const nextScene = targetSceneId ?? sceneId;
      const nextDiff = targetDifficulty ?? difficulty;
      const key = getProgressKey(nextScene, nextDiff);
      setSceneId(nextScene);
      setDifficulty(nextDiff);
      setProgressByKey((prev) => {
        const cur = prev[key];
        const nextRound = cur.roundNumber + 1;
        const previousIds = new Set(cur.items.map((it) => it.id));
        const freshItems = generateHuntRound(nextScene, nextDiff, nextRound, previousIds);
        return {
          ...prev,
          [key]: {
            roundNumber: nextRound,
            items: freshItems,
            collectedIds: new Set(),
            openedCovers: new Set(),
            completedEver: cur.completedEver,
          },
        };
      });
      clearTransientEffects();
      setInspectedItem(null);
      setSettingsOpen(false);
      setGameState('PLAYING');
      const focus = SCENES_MANIFEST[nextScene].defaultFocus;
      animateCameraTo(getCenteredCamera(focus.x, focus.y, 1.0), 450);
    },
    [animateCameraTo, clearTransientEffects, difficulty, getCenteredCamera, sceneId]
  );

  const openLevelOrDealFreshIfComplete = useCallback(
    (nextScene: SceneId, nextDiff: DifficultyLevel) => {
      const key = getProgressKey(nextScene, nextDiff);
      const prog = progressByKey[key];
      const isRoundFinished =
        prog.items.length > 0 && prog.items.every((it) => prog.collectedIds.has(it.id));
      if (isRoundFinished) {
        dealFreshRound(nextScene, nextDiff);
      } else {
        setSceneId(nextScene);
        setDifficulty(nextDiff);
        clearTransientEffects();
        setInspectedItem(null);
        setSettingsOpen(false);
        setGameState('PLAYING');
        const focus = SCENES_MANIFEST[nextScene].defaultFocus;
        animateCameraTo(getCenteredCamera(focus.x, focus.y, 1.0), 450);
      }
    },
    [animateCameraTo, clearTransientEffects, dealFreshRound, getCenteredCamera, progressByKey]
  );

  // Seamless diorama switch from Settings (preserves each level's progress!)
  const handleSwitchSceneInSettings = useCallback(
    (nextSceneId: SceneId) => {
      soundEngine.playUiClick();
      if (nextSceneId === sceneId) return;
      setSceneId(nextSceneId);
      clearTransientEffects();
      setInspectedItem(null);
      const focus = SCENES_MANIFEST[nextSceneId].defaultFocus;
      animateCameraTo(getCenteredCamera(focus.x, focus.y, 1.0), 420);
    },
    [animateCameraTo, clearTransientEffects, getCenteredCamera, sceneId]
  );

  // Seamless difficulty switch from Settings
  const handleChangeDifficultyInSettings = useCallback(
    (nextDiff: DifficultyLevel) => {
      soundEngine.playUiClick();
      if (nextDiff === difficulty) return;
      const key = getProgressKey(sceneId, nextDiff);
      const prog = progressByKey[key];
      const isRoundFinished =
        prog.items.length > 0 && prog.items.every((it) => prog.collectedIds.has(it.id));
      if (isRoundFinished) {
        dealFreshRound(sceneId, nextDiff);
      } else {
        setDifficulty(nextDiff);
        clearTransientEffects();
        setInspectedItem(null);
      }
    },
    [clearTransientEffects, dealFreshRound, difficulty, progressByKey, sceneId]
  );

  const handleVisitOtherDiorama = useCallback(() => {
    soundEngine.playUiClick();
    const nextSceneId = getOtherSceneId(sceneId);
    openLevelOrDealFreshIfComplete(nextSceneId, difficulty);
  }, [difficulty, openLevelOrDealFreshIfComplete, sceneId]);

  const handleAdvanceDifficulty = useCallback(() => {
    soundEngine.playUiClick();
    const nextDiff = getNextDifficulty(difficulty) ?? 'easy';
    openLevelOrDealFreshIfComplete(sceneId, nextDiff);
  }, [difficulty, openLevelOrDealFreshIfComplete, sceneId]);

  const handleStartGame = useCallback(() => {
    soundEngine.playUiClick();
    openLevelOrDealFreshIfComplete(sceneId, difficulty);
  }, [difficulty, openLevelOrDealFreshIfComplete, sceneId]);

  // Keyboard shortcuts during active play
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (gameState !== 'PLAYING') return;
      if (e.key === 'Escape') {
        if (inspectedItem) {
          setInspectedItem(null);
        } else {
          setSettingsOpen((o) => !o);
        }
      } else if (!settingsOpen && !inspectedItem) {
        const target = e.target as HTMLElement | null;
        if (target?.closest?.('input, textarea, select')) return;
        if (e.key === 'h' || e.key === 'H') {
          triggerHint();
        } else if (e.key === 'r' || e.key === 'R') {
          handleResetZoom();
        } else if (e.key === 'm' || e.key === 'M') {
          handleToggleAudio();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    gameState,
    handleResetZoom,
    handleToggleAudio,
    inspectedItem,
    settingsOpen,
    triggerHint,
  ]);

  return (
    <div
      className={`relative flex h-[100dvh] w-full flex-col overflow-hidden bg-[#FDF6EC] text-[#2B1D14] select-none ${
        reducedMotion ? 'reduced-motion' : ''
      }`}
    >
      {/* Top Sticky Stitched Checklist Tray (visible during active play & completion) */}
      {gameState !== 'TITLE' && (
        <ChecklistTray
          sceneId={sceneId}
          difficulty={difficulty}
          items={activeItems}
          collectedIds={activeCollectedIds}
          reducedMotion={reducedMotion}
          onInspectItem={(item) => {
            soundEngine.playUiClick();
            setInspectedItem(item);
          }}
        />
      )}

      {/* Central Full-Bleed Pannable & Pinch-Zoomable 1792x2400 High-Res Diorama Stage */}
      <main
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUpOrCancel}
        onPointerCancel={handlePointerUpOrCancel}
        className="relative z-[1] flex-1 overflow-hidden cursor-grab active:cursor-grabbing"
        style={{ touchAction: 'none', backgroundColor: activeScene.stageBg }}
        aria-label={`${activeScene.title} — Level ${diffConfig.roman} ${diffConfig.label} diorama`}
      >
        <div
          ref={worldLayerRef}
          className="absolute left-0 top-0 will-change-transform"
          style={{
            width: worldW,
            height: worldH,
            transformOrigin: '0 0',
            backfaceVisibility: 'hidden',
            contain: 'layout style paint',
          }}
        >
          <DioramaStage
            sceneId={sceneId}
            difficulty={difficulty}
            roundNumber={activeRoundNumber}
            activeItems={activeItems}
            collectedIds={activeCollectedIds}
            openedCovers={openedCovers}
            highContrastAssist={highContrastAssist}
            hintTarget={hintTarget}
            isCompleted={gameState === 'COMPLETED'}
            isPlaying={gameState === 'PLAYING' && !settingsOpen && !inspectedItem}
            onKeyboardSelectItem={handleKeyboardSelectItem}
            onKeyboardOpenCover={handleKeyboardOpenCover}
          />
        </div>
      </main>

      {/* Bottom Floating Thumb Control Bar (active during gameplay) */}
      {gameState === 'PLAYING' && (
        <ControlDock
          zoom={zoomDisplay}
          isMuted={isMuted}
          canHint={activeCollectedIds.size < activeItems.length}
          onHint={triggerHint}
          onResetZoom={handleResetZoom}
          onToggleAudio={handleToggleAudio}
          onOpenSettings={() => {
            soundEngine.playUiClick();
            setSettingsOpen(true);
          }}
        />
      )}

      {/* Title Screen Shell (over live atmospheric diorama pan) */}
      {gameState === 'TITLE' && (
        <TitleScreen
          sceneId={sceneId}
          difficulty={difficulty}
          completedKeys={completedKeys}
          onSelectScene={(nextScene) => {
            soundEngine.playUiClick();
            setSceneId(nextScene);
            const focus = SCENES_MANIFEST[nextScene].defaultFocus;
            applyCameraTransform(getCenteredCamera(focus.x, focus.y, 1.15), false);
          }}
          onSelectDifficulty={(nextDiff) => {
            soundEngine.playUiClick();
            setDifficulty(nextDiff);
          }}
          onStart={handleStartGame}
        />
      )}

      {/* Floating Loupe Inspection Card (Long-press >= 500ms on checklist tile) */}
      <LoupeModal
        sceneId={sceneId}
        difficulty={difficulty}
        item={inspectedItem}
        isCollected={inspectedItem ? activeCollectedIds.has(inspectedItem.id) : false}
        onClose={() => {
          soundEngine.playUiClick();
          setInspectedItem(null);
        }}
      />

      {/* Scene, Difficulty & Accessibility Settings Modal */}
      <SettingsModal
        isOpen={settingsOpen}
        sceneId={sceneId}
        difficulty={difficulty}
        roundNumber={activeRoundNumber}
        completedKeys={completedKeys}
        highContrastAssist={highContrastAssist}
        reducedMotion={reducedMotion}
        onClose={() => {
          soundEngine.playUiClick();
          setSettingsOpen(false);
        }}
        onChangeScene={handleSwitchSceneInSettings}
        onChangeDifficulty={handleChangeDifficultyInSettings}
        onToggleHighContrast={() => {
          soundEngine.playUiClick();
          setHighContrastAssist((v) => !v);
        }}
        onToggleReducedMotion={() => {
          soundEngine.playUiClick();
          setReducedMotion((v) => !v);
        }}
        onShuffleNewMix={() => {
          soundEngine.playUiClick();
          dealFreshRound(sceneId, difficulty);
        }}
        onReturnTitle={() => {
          soundEngine.playUiClick();
          clearTransientEffects();
          setSettingsOpen(false);
          setGameState('TITLE');
        }}
      />

      {/* Scene Completion Celebration Card */}
      {gameState === 'COMPLETED' && (
        <CompletionPostcard
          sceneId={sceneId}
          difficulty={difficulty}
          roundNumber={activeRoundNumber}
          totalFound={activeItems.length}
          reducedMotion={reducedMotion}
          onReplay={() => {
            soundEngine.playUiClick();
            dealFreshRound(sceneId, difficulty);
          }}
          onNextDifficulty={handleAdvanceDifficulty}
          onTryOtherScene={handleVisitOtherDiorama}
        />
      )}

      {/* AI Hint Whisper Pill */}
      {aiHintText && gameState === 'PLAYING' && (
        <div
          role="status"
          aria-live="polite"
          className="pointer-events-none fixed inset-x-0 z-20 flex justify-center px-4"
          style={{
            bottom: 'calc(max(env(safe-area-inset-bottom, 0px), 14px) + 76px)',
          }}
        >
          <div className="max-w-md rounded-2xl border-[1.5px] border-[#2B1D14] bg-[#FDF6EC]/95 px-4 py-2.5 text-center text-sm font-medium text-[#2B1D14] shadow-[0_6px_20px_rgba(43,29,20,0.18),0_2px_0_#2B1D14] backdrop-blur-md">
            {aiHintText}
          </div>
        </div>
      )}

      {/* Screen-Space Sparkle Bursts, Flying Clones, and Golden Hint Arc */}
      <EffectsLayer
        sceneId={sceneId}
        sparkles={sparkles}
        flyingClones={flyingClones}
        hintArc={hintArc}
        reducedMotion={reducedMotion}
      />
    </div>
  );
}
