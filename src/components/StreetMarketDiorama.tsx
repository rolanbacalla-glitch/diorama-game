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
import { HintTarget } from './VillageDiorama';

const INK = '#2B1D14';
const CREAM = '#FDF6EC';
const AMBER = '#D96B27';
const OCHRE = '#E8A838';
const RUST = '#B84A27';

interface StreetMarketDioramaProps {
  difficulty: DifficultyLevel;
  collectedIds: Set<ItemId>;
  openedCovers: Set<CoverPropId>;
  highContrastAssist: boolean;
  hintTarget: HintTarget | null;
  isCompleted: boolean;
}

export const StreetMarketDiorama: React.FC<StreetMarketDioramaProps> = ({
  difficulty,
  collectedIds,
  openedCovers,
  highContrastAssist,
  hintTarget,
  isCompleted,
}) => {
  const scene = SCENES_MANIFEST.street_market;
  const diffConfig = DIFFICULTY_META[difficulty];
  const activeItems = getItemsForScene('street_market', difficulty);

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
            <circle cx="0" cy="0" r={haloRadius} fill={CREAM} opacity="0.48" />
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
        className="pointer-events-none block h-full w-full max-w-none shrink-0 select-none"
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
          <radialGradient id="marketGoldenWash" cx="50%" cy="32%" r="72%">
            <stop offset="0%" stopColor="#FFE69A" stopOpacity="0.4" />
            <stop offset="55%" stopColor={OCHRE} stopOpacity="0.2" />
            <stop offset="100%" stopColor={AMBER} stopOpacity="0.06" />
          </radialGradient>
          <radialGradient id="marketZoneHintGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFE8A3" stopOpacity="0.36" />
            <stop offset="70%" stopColor={OCHRE} stopOpacity="0.18" />
            <stop offset="100%" stopColor={OCHRE} stopOpacity="0" />
          </radialGradient>
          <radialGradient id="marketLanternGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF7CC" stopOpacity="0.58" />
            <stop offset="100%" stopColor={OCHRE} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Warm Twinkling Market String Lights & Lantern Glows */}
        <g>
          {[
            { x: 825, y: 535, r: 22, delay: '0s' },
            { x: 875, y: 548, r: 22, delay: '0.8s' },
            { x: 935, y: 558, r: 22, delay: '1.6s' },
            { x: 1000, y: 560, r: 22, delay: '0.4s' },
            { x: 1065, y: 554, r: 22, delay: '1.2s' },
            { x: 1125, y: 540, r: 22, delay: '2.0s' },
            { x: 780, y: 742, r: 44, delay: '0.5s' },
            { x: 562, y: 1858, r: 42, delay: '1.4s' },
          ].map((light, i) => (
            <circle
              key={i}
              cx={light.x}
              cy={light.y}
              r={light.r}
              fill="url(#marketLanternGlow)"
              className="anim-flicker"
              style={{ animationDelay: light.delay }}
            />
          ))}
        </g>

        {/* Hidden Items & Interactive Cover Props */}
        <g id="market-hidden-items-layer">
          {activeItems
            .filter((item) => item.layer !== 'under-cover')
            .map(renderHiddenItem)}
        </g>

        {diffConfig.usesCovers && (
          <g id="market-interactive-cover-props-layer">
            {scene.coverProps.map((cover) => {
              const isOpened = openedCovers.has(cover.id);
              const revealedItem = activeItems.find((it) => it.id === cover.revealsItemId);
              const isItemCollected = collectedIds.has(cover.revealsItemId);

              return (
                <g key={cover.id}>
                  <g transform={`translate(${cover.x}, ${cover.y})`} className="cursor-pointer">
                    {highContrastAssist && !isOpened && !isItemCollected && (
                      <g className="anim-assist-halo">
                        <circle cx="0" cy="0" r="68" fill={CREAM} opacity="0.5" />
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
            { x: 240, y: 420, color: AMBER, delay: '0.3s' },
            { x: 960, y: 440, color: OCHRE, delay: '1.9s' },
            { x: 1480, y: 580, color: RUST, delay: '3.5s' },
            { x: 640, y: 1480, color: OCHRE, delay: '1.1s' },
            { x: 1180, y: 1780, color: AMBER, delay: '4.4s' },
            { x: 880, y: 2140, color: RUST, delay: '2.6s' },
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
                <circle cx="0" cy="0" r="175" fill="url(#marketZoneHintGlow)" />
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

        {/* Golden Completion Light Wash */}
        {isCompleted && (
          <rect
            x="0"
            y="0"
            width={scene.worldWidth}
            height={scene.worldHeight}
            fill="url(#marketGoldenWash)"
          />
        )}
      </svg>
    </div>
  );
};
