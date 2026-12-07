import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CoverPropId,
  GameMode,
  getItemsForScene,
  getOtherSceneId,
  HiddenItemDef,
  ItemId,
  SceneId,
  SCENES_MANIFEST,
} from './data/sceneManifest';
import { soundEngine } from './audio/soundEngine';
import { VillageDiorama } from './components/VillageDiorama';
import { WizardingDiorama } from './components/WizardingDiorama';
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

interface SceneProgress {
  collectedIds: Set<ItemId>;
  openedCovers: Set<CoverPropId>;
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

function clamp(val: number, min: number, max: number) {
  return Math.max(min, Math.min(max, val));
}

function createInitialProgress(): Record<SceneId, SceneProgress> {
  return {
    riverside: { collectedIds: new Set(), openedCovers: new Set() },
    wizarding_room: { collectedIds: new Set(), openedCovers: new Set() },
  };
}

export default function App() {
  const [gameState, setGameState] = useState<GameState>('TITLE');
  const [sceneId, setSceneId] = useState<SceneId>('riverside');
  const [mode, setMode] = useState<GameMode>('phase1');
  const [progressByScene, setProgressByScene] =
    useState<Record<SceneId, SceneProgress>>(createInitialProgress);

  // Settings & accessibility state
  const [isMuted, setIsMuted] = useState(false);
  const [highContrastAssist, setHighContrastAssist] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [inspectedItem, setInspectedItem] = useState<HiddenItemDef | null>(null);

  // Visual feedback & hint state
  const [zoomDisplay, setZoomDisplay] = useState(1.0);
  const [hintTarget, setHintTarget] = useState<{ x: number; y: number; key: number } | null>(null);
  const [hintArc, setHintArc] = useState<HintLeafArcEffect | null>(null);
  const [sparkles, setSparkles] = useState<SparkleEffect[]>([]);
  const [flyingClones, setFlyingClones] = useState<FlyingCloneEffect[]>([]);

  const activeScene = SCENES_MANIFEST[sceneId];
  const activeItems = useMemo(() => getItemsForScene(sceneId, mode), [sceneId, mode]);
  const currentProgress = progressByScene[sceneId];

  // Collected IDs scoped strictly to activeItems (keeps Phase 1 count exact even if Phase 2 items were collected)
  const activeCollectedIds = useMemo(() => {
    const allowed = new Set(activeItems.map((i) => i.id));
    const scoped = new Set<ItemId>();
    currentProgress.collectedIds.forEach((id) => {
      if (allowed.has(id)) scoped.add(id);
    });
    return scoped;
  }, [activeItems, currentProgress.collectedIds]);

  const openedCovers = currentProgress.openedCovers;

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
      const minX = Math.min(0, width - worldW * effScale);
      const minY = Math.min(0, height - worldH * effScale);
      return {
        tx: clamp(tx, minX, 0),
        ty: clamp(ty, minY, 0),
        zoom: clampedZoom,
      };
    },
    [getBaseScale, worldH, worldW]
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

  // Main 60fps animation loop for inertia panning, camera tweens, and Title Screen gentle drift
  useEffect(() => {
    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;

      if (gameState === 'TITLE' && !reducedMotion) {
        const t = now * 0.00022;
        const base = SCENES_MANIFEST[sceneId].defaultFocus;
        const focusX = base.x + Math.sin(t) * 200;
        const focusY = base.y + Math.cos(t * 0.8) * 105;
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

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [applyCameraTransform, clampCamera, gameState, getCenteredCamera, reducedMotion, sceneId]);

  const spawnSparkle = useCallback((x: number, y: number, kind: 'collect' | 'rustle') => {
    const id = effectIdRef.current++;
    setSparkles((prev) => [...prev, { id, x, y, kind }]);
    window.setTimeout(() => {
      setSparkles((prev) => prev.filter((sp) => sp.id !== id));
    }, 700);
  }, []);

  // Collect a discovered item with full audiovisual juice
  const collectItem = useCallback(
    (item: HiddenItemDef, screenX: number, screenY: number) => {
      if (currentProgress.collectedIds.has(item.id)) return;

      const nextCollected = new Set(currentProgress.collectedIds);
      nextCollected.add(item.id);

      setProgressByScene((prev) => ({
        ...prev,
        [sceneId]: {
          ...prev[sceneId],
          collectedIds: nextCollected,
        },
      }));

      const activeIdSet = new Set(activeItems.map((i) => i.id));
      let activeFoundCount = 0;
      nextCollected.forEach((id) => {
        if (activeIdSet.has(id)) activeFoundCount++;
      });

      const total = activeItems.length;
      soundEngine.playCollectChime(activeFoundCount / total);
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
      window.setTimeout(() => {
        setFlyingClones((clones) => clones.filter((c) => c.id !== cloneId));
      }, 720);

      // Scene Completion Celebration!
      if (activeFoundCount >= total) {
        const focus = SCENES_MANIFEST[sceneId].defaultFocus;
        window.setTimeout(() => {
          setGameState('COMPLETED');
          soundEngine.playVictoryFanfare();
          const overview = getCenteredCamera(focus.x, focus.y, 1.0);
          animateCameraTo(overview, 650);
        }, 680);
      }
    },
    [
      activeItems,
      animateCameraTo,
      currentProgress.collectedIds,
      getCenteredCamera,
      sceneId,
      spawnSparkle,
    ]
  );

  // Accessible Screen-Space Hit Testing (guarantees >= 24px radius / 48x48px touch target)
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

      for (const item of activeItems) {
        if (activeCollectedIds.has(item.id)) continue;
        if (item.coverPropId && !openedCovers.has(item.coverPropId)) continue;

        const distPx = Math.hypot((item.x - wx) * effScale, (item.y - wy) * effScale);
        const minHitPx = Math.max(item.hitRadius * effScale, 26);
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

      // 2. In Phase 2, check interactive unopened cover props
      if (mode === 'phase2') {
        for (const cover of activeScene.coverProps) {
          if (openedCovers.has(cover.id)) continue;
          const distPx = Math.hypot((cover.x - wx) * effScale, (cover.y - wy) * effScale);
          const minHitPx = Math.max(cover.hitRadius * effScale, 32);
          if (distPx <= minHitPx) {
            lastEmptyTapRef.current = null;
            setProgressByScene((prev) => {
              const nextCovers = new Set(prev[sceneId].openedCovers);
              nextCovers.add(cover.id);
              return {
                ...prev,
                [sceneId]: {
                  ...prev[sceneId],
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
        const targetZoom = cam.zoom < 1.5 ? 1.9 : 1.0;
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
      activeScene.coverProps,
      animateCameraTo,
      collectItem,
      gameState,
      getBaseScale,
      getCenteredCamera,
      mode,
      openedCovers,
      sceneId,
      spawnSparkle,
    ]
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

  // Hint Action: Pan camera to uncollected item + golden leaf/spark arc + 3 whisper ripples
  const triggerHint = useCallback(() => {
    if (gameState !== 'PLAYING' || !stageRef.current) return;
    const nextUncollected = activeItems.find((item) => !activeCollectedIds.has(item.id));
    if (!nextUncollected) return;

    soundEngine.playHintWhisper();

    const targetZoom = Math.max(cameraRef.current.zoom, 1.55);
    const destCam = getCenteredCamera(nextUncollected.x, nextUncollected.y, targetZoom);
    animateCameraTo(destCam, 540);

    const tileEl = document.querySelector<HTMLElement>(
      `[data-tile-id="${nextUncollected.id}"]`
    );
    const tileRect = tileEl?.getBoundingClientRect();
    const fromX = tileRect ? tileRect.left + tileRect.width / 2 : window.innerWidth * 0.5;
    const fromY = tileRect ? tileRect.top + tileRect.height / 2 : 76;

    const stageRect = stageRef.current.getBoundingClientRect();
    const destEffScale = getBaseScale() * destCam.zoom;
    const toX = stageRect.left + destCam.tx + nextUncollected.x * destEffScale;
    const toY = stageRect.top + destCam.ty + nextUncollected.y * destEffScale;

    const arcId = effectIdRef.current++;
    setHintArc({ id: arcId, fromX, fromY, toX, toY });
    window.setTimeout(() => {
      setHintArc((cur) => (cur?.id === arcId ? null : cur));
    }, 900);

    const rippleKey = effectIdRef.current++;
    setHintTarget({ x: nextUncollected.x, y: nextUncollected.y, key: rippleKey });
    if (hintTimeoutRef.current !== null) {
      window.clearTimeout(hintTimeoutRef.current);
    }
    hintTimeoutRef.current = window.setTimeout(() => {
      setHintTarget(null);
    }, 4800);
  }, [
    activeCollectedIds,
    activeItems,
    animateCameraTo,
    gameState,
    getBaseScale,
    getCenteredCamera,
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

  const resetCurrentScene = useCallback(
    (targetSceneId?: SceneId, targetMode?: GameMode) => {
      const nextScene = targetSceneId ?? sceneId;
      const nextMode = targetMode ?? mode;
      setSceneId(nextScene);
      setMode(nextMode);
      setProgressByScene((prev) => ({
        ...prev,
        [nextScene]: { collectedIds: new Set(), openedCovers: new Set() },
      }));
      setHintTarget(null);
      setHintArc(null);
      setInspectedItem(null);
      setSettingsOpen(false);
      setGameState('PLAYING');
      const focus = SCENES_MANIFEST[nextScene].defaultFocus;
      animateCameraTo(getCenteredCamera(focus.x, focus.y, 1.0), 450);
    },
    [animateCameraTo, getCenteredCamera, mode, sceneId]
  );

  // Seamless diorama switch from Settings (preserves each diorama's found progress!)
  const handleSwitchSceneInSettings = useCallback(
    (nextSceneId: SceneId) => {
      soundEngine.playUiClick();
      if (nextSceneId === sceneId) return;
      setSceneId(nextSceneId);
      setHintTarget(null);
      setHintArc(null);
      setInspectedItem(null);
      const focus = SCENES_MANIFEST[nextSceneId].defaultFocus;
      animateCameraTo(getCenteredCamera(focus.x, focus.y, 1.0), 420);
    },
    [animateCameraTo, getCenteredCamera, sceneId]
  );

  // Seamless switch to the other diorama from Completion Postcard
  const handleVisitOtherDiorama = useCallback(() => {
    soundEngine.playUiClick();
    const nextSceneId = getOtherSceneId(sceneId);
    const nextItems = getItemsForScene(nextSceneId, mode);
    const nextProgress = progressByScene[nextSceneId];
    const alreadyComplete = nextItems.every((it) => nextProgress.collectedIds.has(it.id));

    if (alreadyComplete) {
      resetCurrentScene(nextSceneId, mode);
    } else {
      setSceneId(nextSceneId);
      setHintTarget(null);
      setHintArc(null);
      setInspectedItem(null);
      setGameState('PLAYING');
      const focus = SCENES_MANIFEST[nextSceneId].defaultFocus;
      animateCameraTo(getCenteredCamera(focus.x, focus.y, 1.0), 450);
    }
  }, [animateCameraTo, getCenteredCamera, mode, progressByScene, resetCurrentScene, sceneId]);

  const handleChangeModeInSettings = useCallback(
    (nextMode: GameMode) => {
      soundEngine.playUiClick();
      if (nextMode === mode) return;
      setMode(nextMode);
      setHintTarget(null);
    },
    [mode]
  );

  const handleStartGame = useCallback(() => {
    soundEngine.playUiClick();
    const items = getItemsForScene(sceneId, mode);
    const alreadyComplete = items.every((it) => progressByScene[sceneId].collectedIds.has(it.id));
    if (alreadyComplete) {
      resetCurrentScene(sceneId, mode);
    } else {
      setGameState('PLAYING');
      const focus = SCENES_MANIFEST[sceneId].defaultFocus;
      animateCameraTo(getCenteredCamera(focus.x, focus.y, 1.0), 450);
    }
  }, [animateCameraTo, getCenteredCamera, mode, progressByScene, resetCurrentScene, sceneId]);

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
          items={activeItems}
          collectedIds={activeCollectedIds}
          reducedMotion={reducedMotion}
          onInspectItem={(item) => {
            soundEngine.playUiClick();
            setInspectedItem(item);
          }}
        />
      )}

      {/* Central Full-Bleed Pannable & Pinch-Zoomable 1600x1200 Diorama Stage */}
      <main
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUpOrCancel}
        onPointerCancel={handlePointerUpOrCancel}
        className={`relative z-[1] flex-1 overflow-hidden cursor-grab active:cursor-grabbing ${
          sceneId === 'riverside' ? 'bg-[#E9C78A]' : 'bg-[#774829]'
        }`}
        style={{ touchAction: 'none' }}
        aria-label={`${activeScene.title} interactive diorama`}
      >
        <div
          ref={worldLayerRef}
          className="absolute left-0 top-0 will-change-transform"
          style={{
            width: worldW,
            height: worldH,
            transformOrigin: '0 0',
          }}
        >
          {sceneId === 'riverside' ? (
            <VillageDiorama
              mode={mode}
              collectedIds={activeCollectedIds}
              openedCovers={openedCovers}
              highContrastAssist={highContrastAssist}
              hintTarget={hintTarget}
              isCompleted={gameState === 'COMPLETED'}
            />
          ) : (
            <WizardingDiorama
              mode={mode}
              collectedIds={activeCollectedIds}
              openedCovers={openedCovers}
              highContrastAssist={highContrastAssist}
              hintTarget={hintTarget}
              isCompleted={gameState === 'COMPLETED'}
            />
          )}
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
          mode={mode}
          onSelectScene={(nextScene) => {
            soundEngine.playUiClick();
            setSceneId(nextScene);
            const focus = SCENES_MANIFEST[nextScene].defaultFocus;
            applyCameraTransform(getCenteredCamera(focus.x, focus.y, 1.15), false);
          }}
          onSelectMode={(m) => {
            soundEngine.playUiClick();
            setMode(m);
          }}
          onStart={handleStartGame}
        />
      )}

      {/* Floating Loupe Inspection Card (Long-press >= 500ms on checklist tile) */}
      <LoupeModal
        sceneId={sceneId}
        item={inspectedItem}
        isCollected={inspectedItem ? activeCollectedIds.has(inspectedItem.id) : false}
        onClose={() => {
          soundEngine.playUiClick();
          setInspectedItem(null);
        }}
      />

      {/* Scene, Mode & Accessibility Settings Modal */}
      <SettingsModal
        isOpen={settingsOpen}
        sceneId={sceneId}
        mode={mode}
        highContrastAssist={highContrastAssist}
        reducedMotion={reducedMotion}
        onClose={() => {
          soundEngine.playUiClick();
          setSettingsOpen(false);
        }}
        onChangeScene={handleSwitchSceneInSettings}
        onChangeMode={handleChangeModeInSettings}
        onToggleHighContrast={() => {
          soundEngine.playUiClick();
          setHighContrastAssist((v) => !v);
        }}
        onToggleReducedMotion={() => {
          soundEngine.playUiClick();
          setReducedMotion((v) => !v);
        }}
        onRestart={() => {
          soundEngine.playUiClick();
          resetCurrentScene(sceneId, mode);
        }}
        onReturnTitle={() => {
          soundEngine.playUiClick();
          setSettingsOpen(false);
          setGameState('TITLE');
        }}
      />

      {/* Scene Completion Celebration Card */}
      {gameState === 'COMPLETED' && (
        <CompletionPostcard
          sceneId={sceneId}
          mode={mode}
          totalFound={activeItems.length}
          reducedMotion={reducedMotion}
          onReplay={() => {
            soundEngine.playUiClick();
            resetCurrentScene(sceneId, mode);
          }}
          onTryOtherMode={() => {
            soundEngine.playUiClick();
            const nextMode: GameMode = mode === 'phase1' ? 'phase2' : 'phase1';
            if (nextMode === 'phase2') {
              // Seamless upgrade from completed Phase 1 -> keep Phase 1 found items & hunt the +3 secrets!
              setMode('phase2');
              setGameState('PLAYING');
            } else {
              resetCurrentScene(sceneId, 'phase1');
            }
          }}
          onTryOtherScene={handleVisitOtherDiorama}
        />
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
