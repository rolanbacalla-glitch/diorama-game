import React, { useMemo, useState } from 'react';
import {
  CoverPropId,
  DIFFICULTY_META,
  DifficultyLevel,
  HiddenItemDef,
  ItemId,
  SceneId,
  SCENES_MANIFEST,
} from '../data/sceneManifest';
import { generateExpertDecoys } from '../data/huntEngine';
import { ExpertDecoyArtwork } from './ExtendedItemArtwork';
import { CoverPropArtwork, ItemArtwork } from './ItemArtwork';

const CREAM = '#FDF6EC';
const AMBER = '#D96B27';
const OCHRE = '#E8A838';

export interface HintTarget {
  x: number;
  y: number;
  mode: 'pinpoint' | 'zone' | 'wide-zone';
  key: number;
}

interface DioramaStageProps {
  sceneId: SceneId;
  difficulty: DifficultyLevel;
  roundNumber: number;
  activeItems: HiddenItemDef[];
  collectedIds: Set<ItemId>;
  openedCovers: Set<CoverPropId>;
  highContrastAssist: boolean;
  hintTarget: HintTarget | null;
  isCompleted: boolean;
  isPlaying: boolean;
  onKeyboardSelectItem?: (item: HiddenItemDef) => void;
  onKeyboardOpenCover?: (coverId: CoverPropId) => void;
}

/**
 * Unified, lag-free static diorama renderer for all 15 scenes.
 * Supports Tier 1-3 classic discoveries + Level IV (Eagle Eye) camouflage & clutter decoys.
 */
export const DioramaStage: React.FC<DioramaStageProps> = ({
  sceneId,
  difficulty,
  roundNumber,
  activeItems,
  collectedIds,
  openedCovers,
  highContrastAssist,
  hintTarget,
  isCompleted,
  isPlaying,
  onKeyboardSelectItem,
  onKeyboardOpenCover,
}) => {
  const scene = SCENES_MANIFEST[sceneId];
  const diffConfig = DIFFICULTY_META[difficulty];
  const isCamoMode = Boolean(diffConfig.camoMode);
  const [focusedKey, setFocusedKey] = useState<string | null>(null);

  const expertDecoys = useMemo(() => {
    if (!isCamoMode) return [];
    return generateExpertDecoys(sceneId, roundNumber, activeItems);
  }, [activeItems, isCamoMode, roundNumber, sceneId]);

  const renderHiddenItem = (item: HiddenItemDef) => {
    const isCollected = collectedIds.has(item.id);
    if (isCollected) return null;
    if (item.coverPropId && !openedCovers.has(item.coverPropId)) {
      return null;
    }

    const haloRadius = Math.max(46, Math.min(82, item.hitRadius * 0.92));
    const itemOpacity = isCamoMode && !item.coverPropId ? 0.85 : 1;

    return (
      <g
        key={item.id}
        transform={`translate(${item.x}, ${item.y})`}
        data-item-id={item.id}
        role={isPlaying ? 'button' : undefined}
        tabIndex={isPlaying ? 0 : undefined}
        aria-label={isPlaying ? `Collect ${item.name}` : undefined}
        onFocus={() => setFocusedKey(item.id)}
        onBlur={() => setFocusedKey((prev) => (prev === item.id ? null : prev))}
        onKeyDown={
          isPlaying && onKeyboardSelectItem
            ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onKeyboardSelectItem(item);
                }
              }
            : undefined
        }
        className="cursor-pointer focus:outline-none"
      >
        {(highContrastAssist || focusedKey === item.id) && (
          <g className={highContrastAssist ? 'anim-assist-halo' : undefined} pointerEvents="none">
            <circle cx="0" cy="0" r={haloRadius} fill={CREAM} opacity={focusedKey === item.id ? '0.62' : '0.46'} />
            <circle
              cx="0"
              cy="0"
              r={haloRadius}
              fill="none"
              stroke={focusedKey === item.id ? AMBER : OCHRE}
              strokeWidth={focusedKey === item.id ? '5' : '4'}
              strokeDasharray="10 7"
            />
          </g>
        )}

        {!item.embeddedInArtwork && (
          <g
            transform={`rotate(${item.rotation}) scale(${item.scale})`}
            opacity={itemOpacity}
          >
            <ItemArtwork id={item.id} />
          </g>
        )}
      </g>
    );
  };

  return (
    <div
      className="relative select-none"
      style={{ width: scene.worldWidth, height: scene.worldHeight }}
    >
      {/* 1. Static Supersampled 2688x3600 Sharp-YUV WebP Diorama Layer */}
      <img
        src={scene.imageUrl}
        alt={scene.title}
        width={scene.worldWidth}
        height={scene.worldHeight}
        decoding="async"
        fetchPriority="high"
        draggable={false}
        className="pointer-events-none block h-full w-full max-w-none shrink-0 select-none"
      />

      {/* 2. Pure Crisp Vector SVG Interactive Layer */}
      <svg
        viewBox={`0 0 ${scene.worldWidth} ${scene.worldHeight}`}
        width={scene.worldWidth}
        height={scene.worldHeight}
        className="pointer-events-none absolute inset-0 block select-none"
        shapeRendering="geometricPrecision"
      >
        <defs>
          <radialGradient id="goldenHourWash" cx="50%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#FFE69A" stopOpacity="0.42" />
            <stop offset="55%" stopColor={OCHRE} stopOpacity="0.2" />
            <stop offset="100%" stopColor={AMBER} stopOpacity="0.06" />
          </radialGradient>
          <radialGradient id="zoneHintGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFE8A3" stopOpacity="0.34" />
            <stop offset="70%" stopColor={OCHRE} stopOpacity="0.16" />
            <stop offset="100%" stopColor={OCHRE} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Level IV (Eagle Eye) Static Scenic Clutter Decoys */}
        {isCamoMode && expertDecoys.length > 0 && (
          <g id="expert-clutter-decoys" opacity="0.82">
            {expertDecoys.map((decoy) => (
              <g
                key={decoy.id}
                transform={`translate(${decoy.x}, ${decoy.y}) rotate(${decoy.rotation}) scale(${decoy.scale})`}
              >
                <ExpertDecoyArtwork kind={decoy.kind} />
              </g>
            ))}
          </g>
        )}

        {/* Hidden Item Assist Overlays & Dynamic Roaming Keepsakes */}
        <g id="hidden-items-layer">
          {activeItems
            .filter((item) => item.layer !== 'under-cover')
            .map(renderHiddenItem)}
        </g>

        {diffConfig.usesCovers && (
          <g id="interactive-cover-props-layer">
            {scene.coverProps.map((cover) => {
              const isOpened = openedCovers.has(cover.id);
              const revealedItem = activeItems.find((it) => it.id === cover.revealsItemId);
              const isItemCollected = collectedIds.has(cover.revealsItemId);

              return (
                <g key={cover.id}>
                  <g
                    transform={`translate(${cover.x}, ${cover.y})`}
                    role={isPlaying && !isOpened ? 'button' : undefined}
                    tabIndex={isPlaying && !isOpened ? 0 : undefined}
                    aria-label={isPlaying && !isOpened ? `${cover.name}: ${cover.actionHint}` : undefined}
                    onFocus={() => setFocusedKey(cover.id)}
                    onBlur={() => setFocusedKey((prev) => (prev === cover.id ? null : prev))}
                    onKeyDown={
                      isPlaying && !isOpened && onKeyboardOpenCover
                        ? (e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              onKeyboardOpenCover(cover.id);
                            }
                          }
                        : undefined
                    }
                    className="cursor-pointer focus:outline-none"
                  >
                    {(highContrastAssist || focusedKey === cover.id) && !isOpened && !isItemCollected && (
                      <g className={highContrastAssist ? 'anim-assist-halo' : undefined}>
                        <circle cx="0" cy="0" r="68" fill={CREAM} opacity={focusedKey === cover.id ? '0.62' : '0.48'} />
                        <circle
                          cx="0"
                          cy="0"
                          r="68"
                          fill="none"
                          stroke={focusedKey === cover.id ? AMBER : OCHRE}
                          strokeWidth={focusedKey === cover.id ? '5' : '4'}
                          strokeDasharray="10 7"
                        />
                      </g>
                    )}
                    <g transform={`scale(${cover.scale})`}>
                      <CoverPropArtwork id={cover.id} isOpened={isOpened} />
                    </g>
                  </g>

                  {isOpened && revealedItem && renderHiddenItem(revealedItem)}
                </g>
              );
            })}
          </g>
        )}

        {/* Tiered Hint Whisper */}
        {hintTarget && (
          <g key={hintTarget.key} transform={`translate(${hintTarget.x}, ${hintTarget.y})`}>
            {hintTarget.mode === 'wide-zone' ? (
              <>
                <circle cx="0" cy="0" r="245" fill="url(#zoneHintGlow)" />
                <circle
                  cx="0"
                  cy="0"
                  r="245"
                  fill="none"
                  stroke={OCHRE}
                  strokeWidth="5"
                  strokeDasharray="20 14"
                  opacity="0.82"
                  className="anim-assist-halo"
                />
              </>
            ) : hintTarget.mode === 'zone' ? (
              <>
                <circle cx="0" cy="0" r="175" fill="url(#zoneHintGlow)" />
                <circle
                  cx="0"
                  cy="0"
                  r="175"
                  fill="none"
                  stroke={OCHRE}
                  strokeWidth="5.5"
                  strokeDasharray="18 12"
                  className="anim-assist-halo"
                />
                <circle
                  cx="0"
                  cy="0"
                  r="130"
                  fill="none"
                  stroke={CREAM}
                  strokeWidth="4.5"
                  className="anim-hint-ripple"
                  style={{ animationDelay: '0s' }}
                />
              </>
            ) : (
              <>
                <circle
                  cx="0"
                  cy="0"
                  r="52"
                  fill="none"
                  stroke={OCHRE}
                  strokeWidth="6"
                  className="anim-hint-ripple"
                  style={{ animationDelay: '0s' }}
                />
                <circle
                  cx="0"
                  cy="0"
                  r="52"
                  fill="none"
                  stroke={CREAM}
                  strokeWidth="4.8"
                  className="anim-hint-ripple"
                  style={{ animationDelay: '0.45s' }}
                />
                <circle
                  cx="0"
                  cy="0"
                  r="52"
                  fill="none"
                  stroke={OCHRE}
                  strokeWidth="5.4"
                  className="anim-hint-ripple"
                  style={{ animationDelay: '0.9s' }}
                />
              </>
            )}
          </g>
        )}

        {/* Golden Afternoon Completion Wash */}
        {isCompleted && (
          <rect
            x="0"
            y="0"
            width={scene.worldWidth}
            height={scene.worldHeight}
            fill="url(#goldenHourWash)"
          />
        )}
      </svg>
    </div>
  );
};
