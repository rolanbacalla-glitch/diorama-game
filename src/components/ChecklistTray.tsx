import React, { useMemo, useRef } from 'react';
import { motion } from 'motion/react';
import {
  DIFFICULTY_META,
  DifficultyLevel,
  HiddenItemDef,
  ItemId,
  SceneId,
} from '../data/sceneManifest';
import { ItemArtwork } from './ItemArtwork';

interface ChecklistTrayProps {
  sceneId: SceneId;
  difficulty: DifficultyLevel;
  items: HiddenItemDef[];
  collectedIds: Set<ItemId>;
  reducedMotion: boolean;
  onInspectItem: (item: HiddenItemDef) => void;
}

export const ChecklistTray: React.FC<ChecklistTrayProps> = ({
  sceneId,
  difficulty,
  items,
  collectedIds,
  reducedMotion,
  onInspectItem,
}) => {
  const holdTimerRef = useRef<number | null>(null);
  const holdStartPosRef = useRef<{ x: number; y: number } | null>(null);
  const diffConfig = DIFFICULTY_META[difficulty];

  // Smoothly re-sort collected tiles to the trailing end while preserving natural order
  const sortedItems = useMemo(() => {
    const remaining = items.filter((item) => !collectedIds.has(item.id));
    const collected = items.filter((item) => collectedIds.has(item.id));
    return [...remaining, ...collected];
  }, [items, collectedIds]);

  const foundCount = collectedIds.size;
  const totalCount = items.length;

  const clearHold = () => {
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    holdStartPosRef.current = null;
  };

  const handleTilePointerDown = (
    e: React.PointerEvent<HTMLButtonElement>,
    item: HiddenItemDef
  ) => {
    clearHold();
    holdStartPosRef.current = { x: e.clientX, y: e.clientY };
    holdTimerRef.current = window.setTimeout(() => {
      onInspectItem(item);
      clearHold();
    }, 500);
  };

  const handleTilePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!holdStartPosRef.current) return;
    const dx = e.clientX - holdStartPosRef.current.x;
    const dy = e.clientY - holdStartPosRef.current.y;
    if (Math.hypot(dx, dy) > 8) {
      clearHold();
    }
  };

  return (
    <header
      className="relative z-20 shrink-0 w-full border-b-2 border-[#2B1D14] bg-[#FDF6EC]/96 backdrop-blur-md shadow-[0_4px_14px_rgba(43,29,20,0.1)]"
      style={{
        paddingTop: 'max(env(safe-area-inset-top, 0px), 8px)',
        paddingBottom: '8px',
      }}
      aria-label="Hidden items checklist"
    >
      {/* Shared Ink Walnut (#2B1D14) silhouette filter for Master difficulty tiles & Loupe */}
      <svg aria-hidden="true" width="0" height="0" className="absolute pointer-events-none">
        <defs>
          <filter id="ink-silhouette" colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0.169
                      0 0 0 0 0.114
                      0 0 0 0 0.078
                      0 0 0 1 0"
            />
            <feComponentTransfer>
              <feFuncA type="linear" slope="5" intercept="-1.8" />
            </feComponentTransfer>
          </filter>
        </defs>
      </svg>

      <div className="mx-auto flex max-w-5xl items-center gap-2.5 px-2.5 sm:gap-3 sm:px-4">
        {/* Progress Pill (#E8A838 fill, #2B1D14 bold text, compact on mobile, vertical on tall desktop) */}
        <div
          className="tray-pill-shell flex shrink-0 items-center justify-center rounded-[12px] border-2 border-[#2B1D14] bg-[#E8A838] text-[#2B1D14] shadow-[0_2px_0_#2B1D14]"
          aria-live="polite"
          aria-label={`Level ${diffConfig.levelNumber} ${diffConfig.label}: Found ${foundCount} of ${totalCount} items`}
        >
          {/* Scene emblem crest */}
          <svg
            viewBox="0 0 28 28"
            className="h-5 w-5 shrink-0 sm:mb-0.5"
            aria-hidden="true"
          >
            {sceneId === 'riverside' ? (
              <>
                <path
                  d="M14,3 C17,8 22,9 23,14 C23,19 18,22 14,22 C10,22 5,19 5,14 C6,9 11,8 14,3 Z"
                  fill="#FDF6EC"
                  stroke="#2B1D14"
                  strokeWidth="1.9"
                  strokeLinejoin="round"
                />
                <path
                  d="M14,8 L14,25 M14,14 L18,11 M14,17 L10,14"
                  stroke="#2B1D14"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </>
            ) : sceneId === 'fun_fair' ? (
              <>
                <circle
                  cx="14"
                  cy="12.5"
                  r="8"
                  fill="#FDF6EC"
                  stroke="#2B1D14"
                  strokeWidth="1.9"
                />
                <path
                  d="M14,4.5 L14,20.5 M6,12.5 L22,12.5 M8.5,7 L19.5,18 M19.5,7 L8.5,18 M10,24 L14,14 L18,24"
                  stroke="#2B1D14"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="14" cy="12.5" r="2.2" fill="#E8A838" stroke="#2B1D14" strokeWidth="1.4" />
              </>
            ) : sceneId === 'street_market' ? (
              <>
                <path
                  d="M4,12 L7,5 L21,5 L24,12 Z"
                  fill="#FDF6EC"
                  stroke="#2B1D14"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <path
                  d="M4,12 C4,15 8,15 9,12 C10,15 13,15 14,12 C15,15 18,15 19,12 C20,15 24,15 24,12"
                  fill="#FDF6EC"
                  stroke="#2B1D14"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <path
                  d="M7,14 L7,23 L21,23 L21,14 M5,23 L23,23"
                  fill="none"
                  stroke="#2B1D14"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </>
            ) : (
              <path
                d="M14,3 L17,11 L25,14 L17,17 L14,25 L11,17 L3,14 L11,11 Z"
                fill="#FDF6EC"
                stroke="#2B1D14"
                strokeWidth="1.9"
                strokeLinejoin="round"
              />
            )}
          </svg>

          <div className="tray-pill-counts">
            <span className="tabular-nums text-[17px] font-extrabold leading-none sm:text-[19px]">
              {foundCount}
            </span>
            <span
              className="tray-pill-slash mx-0.5 text-[12px] font-bold opacity-60"
              aria-hidden="true"
            >
              /
            </span>
            <span
              className="tray-pill-divider my-1 h-[1.5px] w-7 bg-[#2B1D14]/45"
              aria-hidden="true"
            />
            <span className="tabular-nums text-[13px] font-bold leading-none opacity-85 sm:text-[13.5px]">
              {totalCount}
            </span>
          </div>

          {/* Difficulty Tier Dots (shown in vertical pill on tall screens) */}
          <div
            className="tray-pill-dots mt-1.5 items-center gap-[3px]"
            aria-hidden="true"
            title={`Level ${diffConfig.levelNumber}: ${diffConfig.label}`}
          >
            {[1, 2, 3].map((dot) => (
              <span
                key={dot}
                className={`block h-[5px] w-[5px] rounded-full border border-[#2B1D14] ${
                  dot <= diffConfig.levelNumber ? 'bg-[#2B1D14]' : 'bg-[#FDF6EC]/70'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Horizontally Scrollable Stitched Linen Icon Tiles (1-row on mobile, 2-row on tall screens) */}
        <div
          className="no-scrollbar tray-tiles-grid grid flex-1 grid-flow-col gap-2 overflow-x-auto py-0.5 pr-2"
          style={{ touchAction: 'pan-x' }}
        >
          {sortedItems.map((item) => {
            const isCollected = collectedIds.has(item.id);
            const showSilhouette = diffConfig.silhouetteTiles && !isCollected;

            return (
              <motion.button
                key={item.id}
                type="button"
                layout={!reducedMotion}
                transition={{
                  layout: { type: 'spring', stiffness: 420, damping: 32 },
                }}
                data-tile-id={item.id}
                onPointerDown={(e) => handleTilePointerDown(e, item)}
                onPointerMove={handleTilePointerMove}
                onPointerUp={clearHold}
                onPointerCancel={clearHold}
                onPointerLeave={clearHold}
                onContextMenu={(e) => {
                  e.preventDefault();
                  onInspectItem(item);
                }}
                aria-label={
                  isCollected
                    ? `${item.name} — found`
                    : `${item.name} — hold to inspect`
                }
                title="Hold to inspect"
                className={`group relative flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[11px] border-[1.5px] border-[#2B1D14] transition-transform duration-150 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B27] sm:h-[56px] sm:w-[56px] ${
                  isCollected
                    ? 'linen-patch-collected opacity-55'
                    : 'linen-patch shadow-[0_2px_0_rgba(43,29,20,0.16)]'
                }`}
              >
                {/* Inset dashed terracotta stitched border (#B84A27) */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[3.5px] rounded-[7px] border-[1.5px] border-dashed border-[#B84A27]"
                />

                {/* Crisp language-independent SVG pictogram (Ink Walnut silhouette on Master until found) */}
                <svg
                  viewBox="-31 -31 62 62"
                  className="relative z-10 h-[38px] w-[38px] overflow-visible sm:h-[42px] sm:w-[42px]"
                  style={
                    showSilhouette ? { filter: 'url(#ink-silhouette)' } : undefined
                  }
                  aria-hidden="true"
                >
                  <ItemArtwork id={item.id} inTray />
                </svg>

                {/* Cover-hidden secret indicator badge */}
                {item.coverPropId && !isCollected && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-[5px] top-[5px] z-20 flex h-[13px] w-[13px] items-center justify-center rounded-full border border-[#2B1D14] bg-[#E8A838]"
                    title="Hidden beneath an interactive cover"
                  >
                    <svg viewBox="0 0 12 12" className="h-2.5 w-2.5">
                      <path
                        d="M6,2 L7.2,4.8 L10,6 L7.2,7.2 L6,10 L4.8,7.2 L2,6 L4.8,4.8 Z"
                        fill="#2B1D14"
                      />
                    </svg>
                  </span>
                )}

                {/* Embroidered #3E7B8C checkmark stamp when collected */}
                {isCollected && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-1 -right-1 z-20 flex h-[22px] w-[22px] items-center justify-center rounded-full border-[1.5px] border-[#2B1D14] bg-[#3E7B8C] shadow-xs"
                  >
                    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5">
                      <path
                        d="M3.5,8.4 L6.6,11.5 L12.6,4.8"
                        fill="none"
                        stroke="#FDF6EC"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
