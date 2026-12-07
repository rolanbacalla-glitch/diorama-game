import React from 'react';
import {
  CoverPropId,
  GameMode,
  HiddenItemDef,
  ItemId,
  SCENES_MANIFEST,
} from '../data/sceneManifest';
import { CoverPropArtwork, ItemArtwork } from './ItemArtwork';

const CREAM = '#FDF6EC';
const AMBER = '#D96B27';
const OCHRE = '#E8A838';

interface WizardingDioramaProps {
  mode: GameMode;
  collectedIds: Set<ItemId>;
  openedCovers: Set<CoverPropId>;
  highContrastAssist: boolean;
  hintTarget: { x: number; y: number; key: number } | null;
  isCompleted: boolean;
}

export const WizardingDiorama: React.FC<WizardingDioramaProps> = ({
  mode,
  collectedIds,
  openedCovers,
  highContrastAssist,
  hintTarget,
  isCompleted,
}) => {
  const scene = SCENES_MANIFEST.wizarding_room;
  const activeItems =
    mode === 'phase2'
      ? scene.items
      : scene.items.filter((it) => it.phase === 1);

  const renderHiddenItem = (item: HiddenItemDef) => {
    const isCollected = collectedIds.has(item.id);
    if (isCollected) return null;
    if (item.coverPropId && !openedCovers.has(item.coverPropId)) {
      return null;
    }

    const haloRadius = Math.max(46, Math.min(78, item.hitRadius * 0.92));

    return (
      <g
        key={item.id}
        transform={`translate(${item.x}, ${item.y})`}
        data-item-id={item.id}
        className="cursor-pointer"
      >
        {highContrastAssist && (
          <g className="anim-assist-halo" pointerEvents="none">
            <circle cx="0" cy="0" r={haloRadius} fill={CREAM} opacity="0.5" />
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

        {/* Embedded landmarks (curled cat, staircase lantern) use the high-res painting directly; collectible trinkets render cleanly on surfaces */}
        {!item.embeddedInArtwork && (
          <g
            transform={`rotate(${item.rotation}) scale(${item.scale})`}
            style={{ filter: 'drop-shadow(0 3px 3px rgba(43,29,20,0.28))' }}
          >
            <ItemArtwork id={item.id} />
          </g>
        )}
      </g>
    );
  };

  return (
    <svg
      viewBox={`0 0 ${scene.worldWidth} ${scene.worldHeight}`}
      width={scene.worldWidth}
      height={scene.worldHeight}
      className="block select-none"
      shapeRendering="geometricPrecision"
    >
      <defs>
        {/* Warm flickering firelight glow layered softly over the painted fireplace */}
        <radialGradient id="hearthLiveGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE69A" stopOpacity="0.34" />
          <stop offset="50%" stopColor={OCHRE} stopOpacity="0.14" />
          <stop offset="100%" stopColor={AMBER} stopOpacity="0" />
        </radialGradient>

        {/* Completion warm golden wash */}
        <radialGradient id="wizGoldenWash" cx="50%" cy="45%" r="72%">
          <stop offset="0%" stopColor="#FFE8A3" stopOpacity="0.42" />
          <stop offset="55%" stopColor={OCHRE} stopOpacity="0.2" />
          <stop offset="100%" stopColor={AMBER} stopOpacity="0.06" />
        </radialGradient>
      </defs>

      {/* ==================== 1. HIGH-RESOLUTION HAND-ILLUSTRATED WIZARDING COMMON ROOM ==================== */}
      <image
        href={scene.imageUrl}
        x="0"
        y="0"
        width={scene.worldWidth}
        height={scene.worldHeight}
        preserveAspectRatio="none"
      />

      {/* ==================== 2. LIVE AMBIENT HEARTHLIGHT PULSE OVER PAINTED FIREPLACE ==================== */}
      <circle
        cx="290"
        cy="1495"
        r="270"
        fill="url(#hearthLiveGlow)"
        className="anim-flicker"
        pointerEvents="none"
      />

      {/* ==================== 3. HIDDEN ITEMS & PHASE 2 INTERACTIVE COVER PROPS ==================== */}
      <g id="wizarding-hidden-items-layer">
        {activeItems
          .filter((item) => item.layer !== 'under-cover')
          .map(renderHiddenItem)}
      </g>

      {mode === 'phase2' && (
        <g id="wizarding-phase2-cover-props-layer">
          {scene.coverProps.map((cover) => {
            const isOpened = openedCovers.has(cover.id);
            const revealedItem = scene.items.find((it) => it.id === cover.revealsItemId);
            const isItemCollected = collectedIds.has(cover.revealsItemId);

            return (
              <g key={cover.id}>
                <g transform={`translate(${cover.x}, ${cover.y})`} className="cursor-pointer">
                  {highContrastAssist && !isOpened && !isItemCollected && (
                    <g className="anim-assist-halo" pointerEvents="none">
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

      {/* ==================== 4. FLOATING WARM HEARTHLIGHT & STARLIGHT MOTES ==================== */}
      <g pointerEvents="none">
        {[
          { x: 260, y: 1380, r: 5.5, color: OCHRE, delay: '0s' },
          { x: 640, y: 1180, r: 4.5, color: '#FFF6D1', delay: '1.8s' },
          { x: 1120, y: 760, r: 5, color: OCHRE, delay: '3.1s' },
          { x: 1520, y: 1080, r: 4.5, color: '#9BD0DD', delay: '2.4s' },
          { x: 460, y: 1680, r: 4.5, color: OCHRE, delay: '4.6s' },
          { x: 1340, y: 1740, r: 5, color: '#FFF6D1', delay: '1.1s' },
        ].map((mote, i) => (
          <g key={i} transform={`translate(${mote.x}, ${mote.y})`}>
            <circle
              cx="0"
              cy="0"
              r={mote.r}
              fill={mote.color}
              className="anim-smoke"
              style={{ animationDelay: mote.delay }}
            />
          </g>
        ))}
      </g>

      {/* ==================== 5. HINT WHISPER RIPPLES (3 CONCENTRIC #E8A838 RINGS) ==================== */}
      {hintTarget && (
        <g
          key={hintTarget.key}
          transform={`translate(${hintTarget.x}, ${hintTarget.y})`}
          pointerEvents="none"
        >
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
        </g>
      )}

      {/* ==================== 6. GOLDEN COMPLETION LIGHT WASH ==================== */}
      {isCompleted && (
        <rect
          x="0"
          y="0"
          width={scene.worldWidth}
          height={scene.worldHeight}
          fill="url(#wizGoldenWash)"
          pointerEvents="none"
        />
      )}
    </svg>
  );
};
