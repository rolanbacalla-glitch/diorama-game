import React from 'react';
import {
  CoverPropId,
  DIFFICULTY_META,
  DifficultyLevel,
  getItemsForScene,
  HiddenItemDef,
  ItemId,
  SCENES_MANIFEST,
} from '../data/sceneManifest';
import { CoverPropArtwork, ItemArtwork } from './ItemArtwork';

const INK = '#2B1D14';
const CREAM = '#FDF6EC';
const AMBER = '#D96B27';
const OCHRE = '#E8A838';
const RUST = '#B84A27';

export interface HintTarget {
  x: number;
  y: number;
  mode: 'pinpoint' | 'zone';
  key: number;
}

interface VillageDioramaProps {
  difficulty: DifficultyLevel;
  collectedIds: Set<ItemId>;
  openedCovers: Set<CoverPropId>;
  highContrastAssist: boolean;
  hintTarget: HintTarget | null;
  isCompleted: boolean;
}

export const VillageDiorama: React.FC<VillageDioramaProps> = ({
  difficulty,
  collectedIds,
  openedCovers,
  highContrastAssist,
  hintTarget,
  isCompleted,
}) => {
  const scene = SCENES_MANIFEST.riverside;
  const diffConfig = DIFFICULTY_META[difficulty];
  const activeItems = getItemsForScene('riverside', difficulty);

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
      {/* 1. Supersampled 2688x3600 Sharp-YUV WebP Diorama Layer */}
      <img
        src={scene.imageUrl}
        alt={scene.title}
        width={scene.worldWidth}
        height={scene.worldHeight}
        decoding="async"
        fetchPriority="high"
        draggable={false}
        className="pointer-events-none block h-full w-full select-none"
      />

      {/* 2. Pure Crisp Vector SVG Interactive & Ambient Overlay */}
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

        {/* Subtle Ambient Water Shimmer Glints */}
        <g
          stroke={CREAM}
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          opacity="0.42"
        >
          <path className="anim-ripple" d="M260,1275 Q305,1267 350,1275" style={{ animationDelay: '0s' }} />
          <path className="anim-ripple" d="M160,1585 Q215,1577 270,1585" style={{ animationDelay: '1.1s' }} />
          <path className="anim-ripple" d="M310,1750 Q365,1742 420,1750" style={{ animationDelay: '2.2s' }} />
          <path className="anim-ripple" d="M775,2130 Q835,2122 895,2130" style={{ animationDelay: '0.7s' }} />
          <path className="anim-ripple" d="M1260,2190 Q1320,2182 1380,2190" style={{ animationDelay: '1.8s' }} />
        </g>

        {/* Hidden Item Assist Overlays & Interactive Covers */}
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

        {/* Ambient Drifting Autumn Leaves */}
        <g>
          {[
            { x: 260, y: 460, color: AMBER, delay: '0s' },
            { x: 690, y: 380, color: OCHRE, delay: '2.4s' },
            { x: 1180, y: 520, color: RUST, delay: '4.1s' },
            { x: 1520, y: 860, color: OCHRE, delay: '1.5s' },
            { x: 460, y: 1460, color: AMBER, delay: '5.8s' },
            { x: 1240, y: 1540, color: RUST, delay: '3.2s' },
            { x: 240, y: 1880, color: OCHRE, delay: '6.5s' },
          ].map((leaf, i) => (
            <g key={i} transform={`translate(${leaf.x}, ${leaf.y})`}>
              <g className="anim-leaf" style={{ animationDelay: leaf.delay }}>
                <path
                  d="M-11,0 Q0,-10 11,0 Q0,9 -11,0 Z"
                  fill={leaf.color}
                  stroke={INK}
                  strokeWidth="1.5"
                />
              </g>
            </g>
          ))}
        </g>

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
    </div>
  );
};
