import React from 'react';
import {
  CoverPropId,
  DIFFICULTY_META,
  DifficultyLevel,
  HiddenItemDef,
  ItemId,
  SCENES_MANIFEST,
} from '../data/sceneManifest';
import { CoverPropArtwork, ItemArtwork } from './ItemArtwork';
import { LivingDioramaLayer } from './LivingDioramaLayer';

const CREAM = '#FDF6EC';
const AMBER = '#D96B27';
const OCHRE = '#E8A838';

export interface HintTarget {
  x: number;
  y: number;
  mode: 'pinpoint' | 'zone';
  key: number;
}

interface VillageDioramaProps {
  difficulty: DifficultyLevel;
  activeItems: HiddenItemDef[];
  collectedIds: Set<ItemId>;
  openedCovers: Set<CoverPropId>;
  highContrastAssist: boolean;
  livingAnimations: boolean;
  hintTarget: HintTarget | null;
  isCompleted: boolean;
}

export const VillageDiorama: React.FC<VillageDioramaProps> = ({
  difficulty,
  activeItems,
  collectedIds,
  openedCovers,
  highContrastAssist,
  livingAnimations,
  hintTarget,
  isCompleted,
}) => {
  const scene = SCENES_MANIFEST.riverside;
  const diffConfig = DIFFICULTY_META[difficulty];

  const renderHiddenItem = (item: HiddenItemDef) => {
    const isCollected = collectedIds.has(item.id);
    if (isCollected) return null;
    if (item.coverPropId && !openedCovers.has(item.coverPropId)) {
      return null;
    }

    const haloRadius = Math.max(46, Math.min(82, item.hitRadius * 0.92));

    return (
      <g
        key={item.id}
        transform={`translate(${item.x}, ${item.y})`}
        data-item-id={item.id}
        className="cursor-pointer"
      >
        {highContrastAssist && (
          <g className="anim-assist-halo" pointerEvents="none">
            <circle cx="0" cy="0" r={haloRadius} fill={CREAM} opacity="0.46" />
            <circle
              cx="0"
              cy="0"
              r={haloRadius}
              fill="none"
              stroke={OCHRE}
              strokeWidth="4"
              strokeDasharray="10 7"
            />
          </g>
        )}

        {!item.embeddedInArtwork && (
          <g transform={`rotate(${item.rotation}) scale(${item.scale})`}>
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

      {/* 2. Pure Crisp Vector SVG Interactive Layer (Zero continuous SVG repaints) */}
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
                  <g transform={`translate(${cover.x}, ${cover.y})`} className="cursor-pointer">
                    {highContrastAssist && !isOpened && !isItemCollected && (
                      <g className="anim-assist-halo">
                        <circle cx="0" cy="0" r="68" fill={CREAM} opacity="0.48" />
                        <circle
                          cx="0"
                          cy="0"
                          r="68"
                          fill="none"
                          stroke={OCHRE}
                          strokeWidth="4"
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
            {hintTarget.mode === 'zone' ? (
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

      {/* 3. Toggleable Zero-Lag GPU-Composited Living Diorama Layer */}
      <LivingDioramaLayer sceneId="riverside" enabled={livingAnimations} />
    </div>
  );
};
