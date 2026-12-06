import React from 'react';
import {
  CoverPropId,
  GameMode,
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
const SLATE = '#3E7B8C';

interface WizardingDioramaProps {
  mode: GameMode;
  collectedIds: Set<ItemId>;
  openedCovers: Set<CoverPropId>;
  highContrastAssist: boolean;
  hintTarget: { x: number; y: number; key: number } | null;
  isCompleted: boolean;
}

/** Reusable row of hand-inked leather-bound books */
const BookRow: React.FC<{
  x: number;
  y: number;
  books: Array<{ w: number; h: number; fill: string; tilt?: number }>;
}> = ({ x, y, books }) => {
  let cursor = 0;
  return (
    <g transform={`translate(${x}, ${y})`} stroke={INK} strokeWidth="1.6" strokeLinejoin="round">
      {books.map((b, idx) => {
        const bx = cursor;
        cursor += b.w + 2;
        return (
          <g key={idx} transform={`translate(${bx}, 0) rotate(${b.tilt || 0} 0 0)`}>
            <rect x={0} y={-b.h} width={b.w} height={b.h} rx="2" fill={b.fill} />
            <line x1={2} y1={-b.h + 9} x2={b.w - 2} y2={-b.h + 9} stroke={OCHRE} strokeWidth="1.3" opacity="0.82" />
            <line x1={2} y1={-9} x2={b.w - 2} y2={-9} stroke={OCHRE} strokeWidth="1.3" opacity="0.82" />
          </g>
        );
      })}
    </g>
  );
};

/** Cozy seated robed wizarding student with house scarf writing at the study table */
const StudyStudent: React.FC<{
  x: number;
  y: number;
  hair: string;
  hairStyle: 'bob' | 'short' | 'curly' | 'bun';
  glasses?: boolean;
  scarfMain?: string;
  scarfStripe?: string;
  facing?: 1 | -1;
  backView?: boolean;
}> = ({
  x,
  y,
  hair,
  hairStyle,
  glasses = false,
  scarfMain = RUST,
  scarfStripe = OCHRE,
  facing = 1,
  backView = false,
}) => (
  <g
    transform={`translate(${x}, ${y}) scale(${facing}, 1)`}
    stroke={INK}
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {/* Dark wizard robe torso */}
    <path d="M-26,4 C-32,26 -28,52 0,52 C28,52 32,26 26,4 Z" fill="#4E4A47" />
    {/* Striped house scarf */}
    <path d="M-21,2 Q0,11 21,2 L19,12 Q0,19 -19,12 Z" fill={scarfMain} />
    <path d="M-14,6 L-12,13 M-2,9 L0,16 M10,7 L12,14" stroke={scarfStripe} strokeWidth="3.2" />
    {!backView && <path d="M8,10 L13,28 L5,30 L2,12 Z" fill={scarfMain} />}

    {/* Head */}
    <circle cx="0" cy="-16" r="17" fill="#F8DEC3" />

    {/* Hair silhouette */}
    {backView ? (
      <path d="M-19,-18 C-21,-38 21,-38 19,-18 C20,-4 16,4 0,4 C-16,4 -20,-4 -19,-18 Z" fill={hair} />
    ) : hairStyle === 'bob' ? (
      <path
        d="M-19,-16 C-21,-38 21,-38 19,-16 L22,4 C16,6 13,2 13,-12 C4,-18 -6,-18 -13,-12 C-13,2 -16,6 -22,4 Z"
        fill={hair}
      />
    ) : hairStyle === 'curly' ? (
      <path
        d="M-20,-16 C-25,-26 -16,-37 -6,-35 C0,-41 12,-39 16,-31 C24,-28 24,-16 18,-10 C12,-20 -10,-22 -20,-16 Z"
        fill={hair}
      />
    ) : (
      <path d="M-18,-18 C-19,-37 19,-37 18,-18 C11,-24 -9,-24 -18,-18 Z" fill={hair} />
    )}

    {/* Face & spectacles */}
    {!backView && (
      <g>
        {glasses && (
          <g>
            <circle cx="-6" cy="-13" r="5" fill={CREAM} fillOpacity="0.35" strokeWidth="1.4" />
            <circle cx="6" cy="-13" r="5" fill={CREAM} fillOpacity="0.35" strokeWidth="1.4" />
            <line x1="-1" y1="-13" x2="1" y2="-13" strokeWidth="1.4" />
          </g>
        )}
        <circle cx="-6" cy="-13" r="1.4" fill={INK} stroke="none" />
        <circle cx="6" cy="-13" r="1.4" fill={INK} stroke="none" />
        <path d="M-2.5,-6.5 Q0,-4.5 2.5,-6.5" fill="none" strokeWidth="1.4" />
      </g>
    )}
  </g>
);

/** Hanging dried herb/flower bundle from upper timber rafters */
const HangingBundle: React.FC<{
  x: number;
  y: number;
  kind: 'herbs' | 'garlic' | 'lavender' | 'ivy';
  scale?: number;
}> = ({ x, y, kind, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`} stroke={INK} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <line x1="0" y1="-58" x2="0" y2="-16" stroke="#B68A55" strokeWidth="2.4" />
    {kind === 'herbs' && (
      <g>
        <path d="M-6,-18 C-20,-2 -20,24 -8,36 C-2,24 2,24 8,36 C20,24 20,-2 6,-18 Z" fill="#6D7F52" />
        <path d="M0,-16 C-8,4 -8,24 0,38 C8,24 8,4 0,-16 Z" fill="#8A995E" />
        <circle cx="-8" cy="18" r="3.2" fill={OCHRE} />
        <circle cx="7" cy="14" r="3" fill={AMBER} />
        <rect x="-8" y="-20" width="16" height="5" rx="2" fill={RUST} />
      </g>
    )}
    {kind === 'garlic' && (
      <g>
        <path d="M-4,-18 L4,-18 L6,26 L-6,26 Z" fill="#D5B98C" />
        {[0, 14, 28].map((gy) => (
          <g key={gy} transform={`translate(0, ${gy})`}>
            <ellipse cx="-8" cy="4" rx="7" ry="8" fill="#F2E4CC" />
            <ellipse cx="8" cy="4" rx="7" ry="8" fill="#E8D6B9" />
            <ellipse cx="0" cy="8" rx="7.5" ry="8.5" fill={CREAM} />
          </g>
        ))}
        <rect x="-7" y="-20" width="14" height="5" rx="2" fill={RUST} />
      </g>
    )}
    {kind === 'lavender' && (
      <g>
        <path d="M-6,-18 C-14,-2 -18,16 -12,32 C-4,24 0,34 0,38 C4,34 8,24 14,32 C18,16 14,-2 6,-18 Z" fill="#5D704A" />
        {[
          [-10, 14], [-6, 24], [-2, 16], [2, 28], [6, 18], [10, 24], [0, 34], [-9, 28], [8, 10],
        ].map(([lx, ly], idx) => (
          <ellipse key={idx} cx={lx} cy={ly} rx="4" ry="6" fill="#8B75A6" />
        ))}
        <rect x="-8" y="-20" width="16" height="5" rx="2" fill={OCHRE} />
      </g>
    )}
    {kind === 'ivy' && (
      <g>
        <line x1="-14" y1="-54" x2="-18" y2="8" stroke="#A67848" strokeWidth="1.6" />
        <line x1="14" y1="-54" x2="18" y2="8" stroke="#A67848" strokeWidth="1.6" />
        <path d="M-20,6 L20,6 L14,28 L-14,28 Z" fill={AMBER} />
        <path d="M-24,6 C-26,-10 -8,-18 0,-12 C8,-18 26,-10 24,6 C12,12 -12,12 -24,6 Z" fill="#5E7B4F" />
        {/* Trailing ivy vines */}
        <path d="M-16,12 Q-24,28 -18,46 M-4,14 Q-10,36 -2,54 M14,12 Q22,30 16,44" fill="none" stroke="#4D6641" strokeWidth="2.2" />
        {[-18, -20, -4, -3, 18, 16].map((vx, i) => (
          <circle key={i} cx={vx} cy={22 + (i % 3) * 12} r="4.2" fill="#6F8F5A" />
        ))}
      </g>
    )}
  </g>
);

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
    if (isCollected && !item.keepInSceneWhenFound) return null;
    if (item.coverPropId && !openedCovers.has(item.coverPropId)) {
      return null;
    }

    const haloRadius = Math.max(34, Math.min(48, item.hitRadius * 0.92));

    return (
      <g
        key={item.id}
        transform={`translate(${item.x}, ${item.y})`}
        data-item-id={item.id}
        className={isCollected ? 'pointer-events-none' : 'cursor-pointer'}
      >
        {highContrastAssist && !isCollected && (
          <g className="anim-assist-halo" pointerEvents="none">
            <circle cx="0" cy="0" r={haloRadius} fill={CREAM} opacity="0.62" />
            <circle
              cx="0"
              cy="0"
              r={haloRadius}
              fill="none"
              stroke={OCHRE}
              strokeWidth="2.8"
              strokeDasharray="6 4"
            />
          </g>
        )}
        <g transform={`rotate(${item.rotation}) scale(${item.scale})`}>
          <ItemArtwork id={item.id} />
        </g>
      </g>
    );
  };

  return (
    <svg
      viewBox="0 0 1600 1200"
      width="1600"
      height="1200"
      className="block select-none"
      shapeRendering="geometricPrecision"
    >
      <defs>
        {/* Warm sunlit cottage plaster wall */}
        <linearGradient id="wizWallGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#DFC6A6" />
          <stop offset="55%" stopColor="#EAD4B4" />
          <stop offset="100%" stopColor="#D6B58B" />
        </linearGradient>

        {/* Warm honey-oak floorboards */}
        <linearGradient id="wizFloorGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C28D58" />
          <stop offset="50%" stopColor="#AF7948" />
          <stop offset="100%" stopColor="#946036" />
        </linearGradient>

        {/* Golden autumn sky outside the tall paned window */}
        <linearGradient id="autumnWindowSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FDF6EC" />
          <stop offset="55%" stopColor="#FCE4B6" />
          <stop offset="100%" stopColor="#F4C274" />
        </linearGradient>

        {/* Hand-inked stone masonry pattern for towering far-left fireplace */}
        <pattern id="stoneMasonry" width="68" height="36" patternUnits="userSpaceOnUse">
          <rect width="68" height="36" fill="#C9BCAB" />
          <rect x="0" y="0" width="38" height="18" rx="2" fill="#D4C7B7" stroke={INK} strokeWidth="1.4" opacity="0.85" />
          <rect x="38" y="0" width="30" height="18" rx="2" fill="#BFB1A0" stroke={INK} strokeWidth="1.4" opacity="0.85" />
          <rect x="18" y="18" width="34" height="18" rx="2" fill="#CBBDA9" stroke={INK} strokeWidth="1.4" opacity="0.85" />
          <rect x="-16" y="18" width="34" height="18" rx="2" fill="#B8AA98" stroke={INK} strokeWidth="1.4" opacity="0.85" />
          <rect x="52" y="18" width="34" height="18" rx="2" fill="#B8AA98" stroke={INK} strokeWidth="1.4" opacity="0.85" />
        </pattern>

        {/* Warm hearth radial light spill */}
        <radialGradient id="hearthGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE69A" stopOpacity="0.65" />
          <stop offset="45%" stopColor={OCHRE} stopOpacity="0.28" />
          <stop offset="100%" stopColor={AMBER} stopOpacity="0" />
        </radialGradient>

        {/* Completion warm golden wash */}
        <radialGradient id="wizGoldenWash" cx="50%" cy="45%" r="72%">
          <stop offset="0%" stopColor="#FFE8A3" stopOpacity="0.45" />
          <stop offset="55%" stopColor={OCHRE} stopOpacity="0.22" />
          <stop offset="100%" stopColor={AMBER} stopOpacity="0.06" />
        </radialGradient>
      </defs>

      {/* ==================== 1. ROOM ARCHITECTURE (SLOPED TIMBER ROOF, WALLS, FLOORBOARDS) ==================== */}
      {/* Sloped dark oak roof ceiling background */}
      <rect x="0" y="0" width="1600" height="230" fill="#7D5437" />
      <g stroke={INK} strokeWidth="1.5" opacity="0.5">
        {[110, 220, 330, 440, 550, 660, 770, 880, 990, 1100, 1210, 1320, 1430, 1540].map((rx) => (
          <line key={rx} x1={rx} y1="0" x2={rx - 140} y2="220" />
        ))}
      </g>

      {/* Warm plaster interior walls */}
      <rect x="0" y="165" width="1600" height="580" fill="url(#wizWallGrad)" />
      {/* Subtle stone/plaster hand-inked wall hatching */}
      <g stroke={INK} strokeWidth="1.1" opacity="0.18" fill="none">
        <rect x="640" y="210" width="46" height="20" rx="2" />
        <rect x="692" y="232" width="52" height="20" rx="2" />
        <rect x="1225" y="212" width="48" height="22" rx="2" />
        <rect x="1265" y="255" width="42" height="18" rx="2" />
      </g>

      {/* Honey-oak perspective floorboards */}
      <polygon points="0,720 1600,720 1600,1200 0,1200" fill="url(#wizFloorGrad)" stroke={INK} strokeWidth="2.2" />
      <g stroke={INK} strokeWidth="1.4" opacity="0.34">
        {[760, 808, 860, 916, 976, 1042, 1114, 1182].map((fy) => (
          <line key={fy} x1="0" y1={fy} x2="1600" y2={fy} />
        ))}
        {[160, 380, 620, 860, 1120, 1380].map((fx) => (
          <line key={fx} x1={fx} y1="720" x2={fx - 260} y2="1200" />
        ))}
      </g>

      {/* ==================== 2. TALL PANED AUTUMN WINDOW (CENTER-RIGHT) ==================== */}
      <g transform="translate(865, 195)" stroke={INK} strokeWidth="2.2" strokeLinejoin="round">
        {/* Outer timber casing */}
        <rect x="-12" y="-12" width="348" height="428" rx="4" fill="#8C5935" />
        {/* Warm golden autumn sky */}
        <rect x="0" y="0" width="324" height="404" fill="url(#autumnWindowSky)" />
        {/* Soft sunlit storybook clouds */}
        <path d="M34,82 Q68,52 114,66 Q148,46 184,74 Q224,62 262,88 L262,102 L34,102 Z" fill="#FFFDF8" stroke="none" opacity="0.72" />
        {/* Lush golden & burnt-amber autumn tree canopies outside window */}
        <path
          d="M0,404 L0,185 C34,158 76,168 96,204 C132,162 194,156 226,198 C258,150 298,144 324,174 L324,404 Z"
          fill={OCHRE}
          stroke={INK}
          strokeWidth="1.6"
        />
        <path
          d="M0,404 L0,256 C48,220 106,238 144,274 C188,232 254,228 324,264 L324,404 Z"
          fill={AMBER}
          stroke={INK}
          strokeWidth="1.6"
        />
        <path
          d="M0,404 L0,334 C66,306 132,326 196,316 C252,308 292,324 324,344 L324,404 Z"
          fill={RUST}
          stroke={INK}
          strokeWidth="1.6"
        />
        {/* Crisp multi-pane wooden window mullions */}
        {[81, 162, 243].map((mx) => (
          <rect key={mx} x={mx - 4} y="0" width="8" height="404" fill="#9A643B" />
        ))}
        {[101, 202, 303].map((my) => (
          <rect key={my} x="0" y={my - 4} width="324" height="8" fill="#9A643B" />
        ))}
        <rect x="0" y="0" width="324" height="404" fill="none" strokeWidth="2.6" />
        {/* Window sill */}
        <rect x="-18" y="404" width="360" height="18" rx="3" fill="#A66F42" />
      </g>

      {/* ==================== 3. TALL OAK BOOKSHELF, ROLLING LADDER & CORNER APOTHECARY CABINET ==================== */}
      {/* Tall Oak Bookshelf (left-of-center; leaves clear shelf alcove at 468, 416 for V3 item: golden-hourglass) */}
      <g transform="translate(318, 178)" stroke={INK} strokeWidth="2" strokeLinejoin="round">
        {/* Main oak bookcase frame */}
        <rect x="0" y="0" width="298" height="552" rx="4" fill="#8C5935" />
        <rect x="-8" y="-10" width="314" height="18" rx="3" fill="#A36B40" />
        {/* Leather suitcase & trailing ivy perched on top of bookcase */}
        <rect x="182" y="-36" width="82" height="26" rx="4" fill="#B57A46" />
        <line x1="202" y1="-36" x2="202" y2="-10" stroke={RUST} strokeWidth="3.5" />
        <line x1="244" y1="-36" x2="244" y2="-10" stroke={RUST} strokeWidth="3.5" />
        <path d="M-4,-8 C-14,-28 10,-46 32,-38 C52,-46 72,-28 66,-6 C46,4 16,4 -4,-8 Z" fill="#638052" />
        <path d="M6,-2 Q-6,28 2,58 M24,0 Q18,22 26,42" fill="none" stroke="#4D6641" strokeWidth="2.4" />

        {/* 5 recessed bookcase bays */}
        {[20, 122, 224, 326, 428].map((sy) => (
          <rect key={sy} x="16" y={sy} width="266" height="90" fill="#5A3620" />
        ))}

        {/* Row 1 */}
        <BookRow
          x={22}
          y={110}
          books={[
            { w: 18, h: 66, fill: RUST },
            { w: 16, h: 58, fill: SLATE },
            { w: 22, h: 72, fill: AMBER },
            { w: 16, h: 62, fill: '#5F7752' },
            { w: 20, h: 68, fill: OCHRE },
            { w: 18, h: 60, fill: RUST },
            { w: 22, h: 74, fill: '#7B4E30' },
            { w: 18, h: 64, fill: SLATE },
            { w: 20, h: 66, fill: AMBER },
            { w: 18, h: 62, fill: '#5F7752' },
            { w: 20, h: 70, fill: OCHRE },
          ]}
        />
        {/* Row 2 */}
        <BookRow
          x={22}
          y={212}
          books={[
            { w: 20, h: 68, fill: '#5F7752' },
            { w: 18, h: 62, fill: OCHRE },
            { w: 22, h: 72, fill: RUST },
            { w: 16, h: 56, fill: SLATE },
            { w: 24, h: 74, fill: AMBER },
            { w: 18, h: 64, fill: '#7B4E30' },
            { w: 20, h: 66, fill: RUST },
            { w: 22, h: 70, fill: SLATE },
            { w: 18, h: 60, fill: OCHRE },
          ]}
        />
        {/* Row 3 — leaves bright clear alcove around x = 150 (world 468, 416) for golden-hourglass */}
        <BookRow
          x={22}
          y={314}
          books={[
            { w: 20, h: 68, fill: AMBER },
            { w: 18, h: 62, fill: RUST },
            { w: 22, h: 70, fill: SLATE },
            { w: 18, h: 58, fill: OCHRE },
          ]}
        />
        <BookRow
          x={198}
          y={314}
          books={[
            { w: 20, h: 66, fill: '#5F7752' },
            { w: 22, h: 72, fill: RUST },
            { w: 18, h: 60, fill: AMBER },
            { w: 18, h: 64, fill: SLATE },
          ]}
        />
        {/* Row 4 */}
        <BookRow
          x={22}
          y={416}
          books={[
            { w: 22, h: 70, fill: RUST },
            { w: 18, h: 60, fill: OCHRE },
            { w: 20, h: 68, fill: SLATE },
            { w: 18, h: 62, fill: AMBER },
            { w: 22, h: 72, fill: '#5F7752' },
            { w: 18, h: 64, fill: RUST },
            { w: 22, h: 68, fill: SLATE },
            { w: 20, h: 62, fill: OCHRE },
          ]}
        />
        {/* Row 5 */}
        <BookRow
          x={22}
          y={518}
          books={[
            { w: 24, h: 74, fill: '#6E4427' },
            { w: 20, h: 66, fill: RUST },
            { w: 22, h: 70, fill: SLATE },
            { w: 20, h: 64, fill: AMBER },
            { w: 24, h: 72, fill: OCHRE },
            { w: 20, h: 62, fill: '#5F7752' },
          ]}
        />
      </g>

      {/* Angled Wooden Rolling Library Ladder leaning across bookcase */}
      <g stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="518" y1="364" x2="578" y2="742" stroke="#A66D40" strokeWidth="9" />
        <line x1="518" y1="364" x2="578" y2="742" stroke={INK} strokeWidth="1.9" />
        <line x1="564" y1="364" x2="624" y2="742" stroke="#A66D40" strokeWidth="9" />
        <line x1="564" y1="364" x2="624" y2="742" stroke={INK} strokeWidth="1.9" />
        {[405, 458, 512, 566, 620, 674, 718].map((ry, i) => {
          const dx = i * 9;
          return (
            <line
              key={ry}
              x1={524 + dx}
              y1={ry}
              x2={570 + dx}
              y2={ry}
              stroke="#BA804E"
              strokeWidth="6.5"
            />
          );
        })}
      </g>

      {/* Adjacent Apothecary Corner Cabinet with Glass Jars, Brass Balance Scales & Snowy Owl */}
      <g transform="translate(622, 268)" stroke={INK} strokeWidth="1.9" strokeLinejoin="round">
        {/* Upper potion shelves */}
        <rect x="0" y="0" width="212" height="332" rx="4" fill="#8A5834" />
        {[16, 118, 220].map((sy) => (
          <rect key={sy} x="14" y={sy} width="184" height="88" fill="#5B3721" />
        ))}
        {/* Labeled apothecary specimen jars */}
        {[38, 82, 128, 170].map((jx, i) => (
          <g key={jx} transform={`translate(${jx}, 98)`}>
            <rect x="-12" y="-34" width="24" height="34" rx="5" fill={i % 2 === 0 ? '#E8DEC9' : SLATE} />
            <rect x="-8" y="-42" width="16" height="8" rx="2" fill="#B57B4C" />
            <rect x="-8" y="-20" width="16" height="9" rx="1.5" fill={CREAM} strokeWidth="1.1" />
          </g>
        ))}
        {[44, 96, 152].map((jx, i) => (
          <g key={jx} transform={`translate(${jx}, 200)`}>
            <path d="M-14,0 L-14,-20 C-14,-30 -5,-34 -5,-44 L5,-44 C5,-34 14,-30 14,-20 L14,0 Z" fill={i === 1 ? OCHRE : '#738F6D'} />
            <rect x="-5" y="-50" width="10" height="7" rx="1.5" fill="#B57B4C" />
          </g>
        ))}
        {[42, 92, 146].map((jx, i) => (
          <g key={jx} transform={`translate(${jx}, 302)`}>
            <rect x="-13" y="-32" width="26" height="32" rx="6" fill={i === 0 ? AMBER : '#E8DFCF'} />
            <rect x="-8" y="-39" width="16" height="7" rx="2" fill="#7D4F2E" />
          </g>
        ))}

        {/* Small tawny owl perched on top of apothecary cabinet */}
        <g transform="translate(36, -24)">
          <ellipse cx="0" cy="4" rx="16" ry="20" fill="#B88352" />
          <ellipse cx="0" cy="10" rx="10" ry="12" fill={CREAM} stroke="none" />
          <polygon points="-12,-12 -14,-22 -5,-14" fill="#9A683B" />
          <polygon points="12,-12 14,-22 5,-14" fill="#9A683B" />
          <circle cx="-5.5" cy="-4" r="4.5" fill={OCHRE} />
          <circle cx="5.5" cy="-4" r="4.5" fill={OCHRE} />
          <circle cx="-5.5" cy="-4" r="2" fill={INK} stroke="none" />
          <circle cx="5.5" cy="-4" r="2" fill={INK} stroke="none" />
          <polygon points="-2,1 2,1 0,6" fill={AMBER} />
        </g>

        {/* Lower apothecary cupboard base */}
        <rect x="-6" y="330" width="232" height="122" rx="3" fill="#9B663D" />
        <rect x="-10" y="324" width="240" height="14" rx="3" fill="#BA8250" />
        <rect x="14" y="352" width="90" height="36" rx="2" fill="#7F4F2E" />
        <circle cx="59" cy="370" r="4" fill={OCHRE} />
        <rect x="118" y="352" width="90" height="36" rx="2" fill="#7F4F2E" />
        <circle cx="163" cy="370" r="4" fill={OCHRE} />

        {/* Brass Balance Scales on cabinet counter */}
        <g transform="translate(106, 322)">
          <line x1="0" y1="0" x2="0" y2="-44" stroke={OCHRE} strokeWidth="3.5" />
          <line x1="-26" y1="-38" x2="26" y2="-38" stroke={OCHRE} strokeWidth="2.8" />
          <path d="M-26,-38 L-34,-18 L-18,-18 Z M26,-38 L18,-18 L34,-18 Z" fill="none" stroke={INK} strokeWidth="1.2" />
          <path d="M-36,-18 Q-26,-10 -16,-18 Z M16,-18 Q26,-10 36,-18 Z" fill={OCHRE} />
          <ellipse cx="0" cy="0" rx="14" ry="4" fill={OCHRE} />
        </g>

        {/* Plump Snowy Owl perched beside the scales */}
        <g transform="translate(182, 294)">
          <ellipse cx="0" cy="8" rx="20" ry="24" fill={CREAM} />
          <path d="M-19,2 C-24,14 -18,24 -10,24 M19,2 C24,14 18,24 10,24" fill="#EADBC4" />
          <circle cx="-7" cy="-2" r="4.5" fill={OCHRE} />
          <circle cx="7" cy="-2" r="4.5" fill={OCHRE} />
          <circle cx="-7" cy="-2" r="2" fill={INK} stroke="none" />
          <circle cx="7" cy="-2" r="2" fill={INK} stroke="none" />
          <polygon points="-2.5,3 2.5,3 0,8" fill={AMBER} />
        </g>
      </g>

      {/* ==================== 4. CURVED WOODEN STAIRCASE & UPPER MEZZANINE LOFT (RIGHT) ==================== */}
      {/* Upper Mezzanine Loft Balcony (x = 1190..1600, y = 185..430) */}
      <g stroke={INK} strokeWidth="2" strokeLinejoin="round">
        {/* Framed botanical & wizard portraits on upper loft wall */}
        <rect x="1245" y="218" width="54" height="62" rx="3" fill="#8C5935" />
        <rect x="1253" y="226" width="38" height="46" fill="#EFE0C6" strokeWidth="1.3" />
        <path d="M1272,262 L1272,240 M1264,250 Q1272,240 1280,250" fill="none" stroke="#5E7A4F" strokeWidth="2" />
        <ellipse cx="1332" cy="278" rx="20" ry="26" fill="#8C5935" />
        <ellipse cx="1332" cy="278" rx="13" ry="18" fill="#EFE0C6" strokeWidth="1.3" />

        {/* Upper Mezzanine Bookshelf (far right) */}
        <rect x="1396" y="184" width="194" height="236" rx="3" fill="#8A5834" />
        {[202, 274, 346].map((sy) => (
          <rect key={sy} x="1410" y={sy} width="166" height="60" fill="#5A3620" />
        ))}
        <BookRow
          x={1416}
          y={260}
          books={[
            { w: 18, h: 48, fill: RUST },
            { w: 16, h: 42, fill: SLATE },
            { w: 20, h: 52, fill: OCHRE },
            { w: 16, h: 46, fill: AMBER },
            { w: 20, h: 50, fill: '#5F7752' },
            { w: 18, h: 44, fill: RUST },
          ]}
        />
        <BookRow
          x={1416}
          y={332}
          books={[
            { w: 20, h: 50, fill: SLATE },
            { w: 18, h: 44, fill: AMBER },
            { w: 16, h: 48, fill: OCHRE },
            { w: 20, h: 52, fill: RUST },
            { w: 18, h: 46, fill: '#5F7752' },
          ]}
        />
        {/* Cozy orange armchair peeking on mezzanine balcony */}
        <path d="M1505,342 C1505,316 1585,316 1585,342 L1585,418 L1505,418 Z" fill={AMBER} />
        <rect x="1495" y="366" width="22" height="52" rx="8" fill={RUST} />

        {/* Potted mezzanine plants */}
        <g transform="translate(1285, 396)">
          <path d="M-16,-6 L16,-6 L12,22 L-12,22 Z" fill={AMBER} />
          <path d="M0,-6 C-12,-28 -22,-42 -8,-52 C2,-42 0,-22 0,-6 Z M0,-6 C12,-28 22,-42 10,-52 C0,-42 2,-22 0,-6 Z" fill="#5D7B4E" />
        </g>

        {/* Mezzanine floor beam & vertical timber balustrade */}
        <rect x="1182" y="408" width="418" height="28" fill="#8C5935" />
        <rect x="1182" y="324" width="418" height="14" rx="2" fill="#A66D40" />
        {[1196, 1236, 1276, 1316, 1356, 1396, 1436, 1476, 1516, 1556].map((bx) => (
          <rect key={bx} x={bx} y="338" width="10" height="70" fill="#9A643B" />
        ))}
        {/* Sturdy loft support pillar (holds V3 item: mini-lantern hook at 1188, 576) */}
        <rect x="1184" y="436" width="28" height="275" fill="#7D4E2E" />
        <path d="M1184,548 L1200,548 Q1190,548 1188,556" fill="none" stroke={INK} strokeWidth="2.6" />
      </g>

      {/* Curved Wooden Staircase sweeping from center floor up to mezzanine */}
      <g stroke={INK} strokeWidth="2" strokeLinejoin="round">
        {/* Staircase steps */}
        {[
          { x: 924, y: 696, w: 186, h: 24 },
          { x: 938, y: 672, w: 180, h: 24 },
          { x: 954, y: 648, w: 174, h: 24 },
          { x: 974, y: 624, w: 164, h: 24 },
          { x: 998, y: 598, w: 152, h: 26 },
          { x: 1026, y: 572, w: 138, h: 26 },
          { x: 1056, y: 544, w: 122, h: 28 },
          { x: 1088, y: 516, w: 102, h: 28 },
          { x: 1122, y: 488, w: 80, h: 28 },
          { x: 1152, y: 458, w: 58, h: 30 },
        ].map((st, idx) => (
          <g key={idx}>
            <rect x={st.x} y={st.y} width={st.w} height={st.h} fill={idx % 2 === 0 ? '#AD7647' : '#9E683C'} />
            <rect x={st.x} y={st.y} width={st.w} height="7" fill="#C58E5B" />
          </g>
        ))}

        {/* Graceful sweeping stair handrail & spindles */}
        <path d="M936,626 Q1040,540 1186,336" fill="none" stroke="#8C5935" strokeWidth="10" strokeLinecap="round" />
        <path d="M936,626 Q1040,540 1186,336" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        {[964, 996, 1028, 1060, 1094, 1126, 1158].map((sx, idx) => {
          const topY = 602 - idx * 37;
          return <line key={sx} x1={sx} y1={topY} x2={sx} y2={topY + 78} stroke="#8C5935" strokeWidth="5.5" />;
        })}
        {/* Newel post at bottom of stairs (near V3 item: star-scroll at 924, 654) */}
        <rect x="920" y="618" width="22" height="106" rx="4" fill="#8A5632" />
        <circle cx="931" cy="614" r="12" fill="#A66D40" />

        {/* Cozy autumn pumpkin sitting on the floorboards by the staircase */}
        <g transform="translate(888, 696)">
          <ellipse cx="0" cy="4" rx="22" ry="16" fill={AMBER} />
          <ellipse cx="0" cy="4" rx="10" ry="16" fill="#EB842E" />
          <path d="M0,-12 L2,-18" stroke="#536340" strokeWidth="3.2" strokeLinecap="round" />
        </g>
      </g>

      {/* ==================== 5. LOWER-RIGHT APOTHECARY COUNTER, ELDER WIZARD & POINTED-HAT STUDENT ==================== */}
      <g stroke={INK} strokeWidth="2" strokeLinejoin="round">
        {/* Back apothecary shelves beneath mezzanine (leaves clear focal spot at 1474, 604 for teal-potion-vial) */}
        <rect x="1296" y="454" width="296" height="258" rx="4" fill="#7D4F2E" />
        {[470, 552, 634].map((sy) => (
          <rect key={sy} x="1310" y={sy} width="268" height="72" fill="#53321D" />
        ))}
        {/* Top shelf potion jars */}
        {[1344, 1396, 1456, 1516, 1558].map((px, i) => (
          <g key={px} transform={`translate(${px}, 538)`}>
            <rect x="-14" y="-38" width="28" height="38" rx="6" fill={i % 2 === 0 ? '#E8DEC9' : i === 1 ? '#8B75A6' : '#738F6D'} />
            <rect x="-9" y="-46" width="18" height="8" rx="2" fill="#B57B4C" />
            <rect x="-9" y="-22" width="18" height="9" rx="1.5" fill={CREAM} strokeWidth="1.1" />
          </g>
        ))}
        {/* Middle shelf — leaves clean bright space at (1474, 604) for teal-potion-vial */}
        {[1346, 1404, 1546].map((px, i) => (
          <g key={px} transform={`translate(${px}, 620)`}>
            <path d="M-14,0 L-14,-20 C-14,-30 -5,-34 -5,-44 L5,-44 C5,-34 14,-30 14,-20 L14,0 Z" fill={i === 1 ? AMBER : '#E8DFCF'} />
            <rect x="-5" y="-50" width="10" height="7" rx="1.5" fill="#B57B4C" />
          </g>
        ))}

        {/* Friendly White-Bearded Elder Apothecary Wizard behind counter */}
        <g transform="translate(1412, 628)">
          {/* Wizard robes */}
          <path d="M-42,68 C-46,24 -36,4 0,4 C36,4 46,24 42,68 Z" fill="#635F58" />
          <path d="M-12,6 L0,32 L12,6" fill="#C49A68" />
          {/* Raised arm holding oak wand */}
          <path d="M-38,44 Q-58,36 -62,18" fill="none" stroke="#635F58" strokeWidth="16" strokeLinecap="round" />
          <path d="M-38,44 Q-58,36 -62,18" fill="none" stroke={INK} strokeWidth="2" />
          <circle cx="-64" cy="14" r="6" fill="#F8DEC3" />
          <line x1="-66" y1="10" x2="-82" y2="-28" stroke="#7A4C2E" strokeWidth="3.5" strokeLinecap="round" />
          {/* Head & kind spectacles */}
          <circle cx="0" cy="-22" r="24" fill="#F8DEC3" />
          {/* Fluffy white hair & long beard */}
          <path d="M-24,-26 C-30,-10 -26,10 -14,22 C-4,34 8,34 16,22 C28,10 28,-10 22,-26 C18,-14 14,-6 0,-6 C-14,-6 -18,-14 -24,-26 Z" fill={CREAM} />
          <circle cx="-8" cy="-22" r="5" fill="none" strokeWidth="1.4" />
          <circle cx="7" cy="-22" r="5" fill="none" strokeWidth="1.4" />
          <line x1="-3" y1="-22" x2="2" y2="-22" strokeWidth="1.4" />
          <circle cx="-8" cy="-22" r="1.4" fill={INK} stroke="none" />
          <circle cx="7" cy="-22" r="1.4" fill={INK} stroke="none" />
          <path d="M-12,-14 Q0,-18 12,-14" fill="none" stroke={CREAM} strokeWidth="5" strokeLinecap="round" />
        </g>

        {/* Oak Apothecary Counter (holds parchment notes & V3 item: mortar-pestle at 1336, 726) */}
        <polygon points="1116,698 1600,746 1600,876 1116,818" fill="#9A643B" />
        <polygon points="1104,686 1600,736 1600,758 1104,706" fill="#C48C56" />
        {/* Under-counter potion cubbies */}
        <polygon points="1136,736 1344,760 1344,812 1136,788" fill="#5D3A21" />
        <polygon points="1364,762 1574,786 1574,840 1364,816" fill="#5D3A21" />
        {[1166, 1214, 1264, 1310, 1404, 1462, 1522].map((bx, i) => (
          <rect key={bx} x={bx} y={760 + i * 4} width="18" height="28" rx="4" fill={i % 2 === 0 ? SLATE : OCHRE} />
        ))}
        {/* Counter parchment sheet */}
        <polygon points="1368,722 1438,728 1424,752 1354,744" fill={CREAM} strokeWidth="1.4" />
        <line x1="1374" y1="732" x2="1420" y2="737" strokeWidth="1.1" opacity="0.55" />
        <line x1="1370" y1="739" x2="1410" y2="743" strokeWidth="1.1" opacity="0.55" />

        {/* Student in Pointed Wizard Hat standing in front of counter reading parchment list */}
        <g transform="translate(1192, 682)">
          {/* Boots */}
          <ellipse cx="-10" cy="118" rx="10" ry="6" fill="#4A3528" />
          <ellipse cx="14" cy="118" rx="10" ry="6" fill="#4A3528" />
          {/* Flowing dark hooded cloak */}
          <path d="M-28,6 C-38,44 -42,88 -34,114 C-12,120 20,120 40,110 C42,76 34,34 26,6 Z" fill="#5E5B57" />
          <path d="M-22,2 Q0,14 22,2 L26,22 Q0,30 -26,22 Z" fill={RUST} />
          {/* Head & pointed wizard hat */}
          <circle cx="2" cy="-14" r="16" fill="#F8DEC3" />
          <ellipse cx="0" cy="-24" rx="34" ry="9" fill="#524E4A" />
          <path d="M-22,-25 C-16,-48 -4,-68 6,-74 C12,-54 20,-38 22,-25 Z" fill="#5E5A55" />
          <path d="M-18,-26 Q0,-21 18,-26" fill="none" stroke={RUST} strokeWidth="4" />
          {/* Parchment shopping list held out */}
          <polygon points="24,14 66,8 74,40 32,46" fill={CREAM} strokeWidth="1.6" />
          <line x1="34" y1="22" x2="58" y2="19" strokeWidth="1.2" opacity="0.6" />
          <line x1="36" y1="30" x2="62" y2="27" strokeWidth="1.2" opacity="0.6" />
          <line x1="38" y1="38" x2="56" y2="36" strokeWidth="1.2" opacity="0.6" />
        </g>
      </g>

      {/* ==================== 6. FAR-LEFT TOWERING STONE FIREPLACE, CAULDRONS & HEARTH ==================== */}
      <g stroke={INK} strokeWidth="2.1" strokeLinejoin="round">
        {/* Warm firelight glow radiating across the left hearth rug */}
        <circle cx="265" cy="765" r="340" fill="url(#hearthGlow)" stroke="none" />

        {/* Tall stone chimney breast rising all the way to rafters */}
        <polygon points="0,0 264,0 264,340 318,520 318,835 0,890" fill="url(#stoneMasonry)" />
        {/* Lower stone fireplace jambs */}
        <polygon points="0,545 338,500 338,795 0,895" fill="url(#stoneMasonry)" />

        {/* Mounted wooden antler crest on upper chimney */}
        <g transform="translate(182, 265)">
          <path d="M-16,-14 C-32,-26 -40,-44 -26,-52 M-28,-32 L-42,-36 M16,-14 C32,-26 40,-44 26,-52 M28,-32 L42,-36" fill="none" stroke="#8C5B38" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M-18,-18 L18,-18 L24,14 C14,28 -14,28 -24,14 Z" fill="#B57B4C" />
          <ellipse cx="0" cy="4" rx="10" ry="14" fill="#9A623A" />
        </g>

        {/* Carved wooden shield crest above mantle */}
        <g transform="translate(198, 434)">
          <path d="M-28,-28 L28,-28 L26,8 C22,26 0,38 0,38 C0,38 -22,26 -26,8 Z" fill="#C48952" />
          <path d="M-18,-18 L18,-18 L16,4 C13,16 0,24 0,24 C0,24 -13,16 -16,4 Z" fill={OCHRE} strokeWidth="1.4" />
          <circle cx="0" cy="2" r="7" fill={RUST} strokeWidth="1.4" />
        </g>

        {/* Heavy Carved Timber Mantle Shelf */}
        <polygon points="0,564 366,512 366,546 0,602" fill="#8C5935" />
        <polygon points="0,564 366,512 346,496 0,542" fill="#B57B4C" />
        {/* Little potion bottles & jars along stone mantle */}
        {[58, 114, 178, 236, 294].map((mx, i) => (
          <g key={mx} transform={`translate(${mx}, ${546 - i * 8})`}>
            <rect x="-10" y="-26" width="20" height="26" rx="6" fill={i === 2 ? SLATE : i % 2 === 0 ? '#E8DEC9' : OCHRE} />
            <rect x="-5" y="-33" width="10" height="7" rx="1.5" fill="#B57B4C" />
          </g>
        ))}

        {/* Arched glowing firebox opening */}
        <path
          d="M52,852 L52,692 C52,610 156,576 232,592 C292,606 312,648 312,718 L312,786 Z"
          fill="#2D1B12"
        />
        {/* Warm sunlit inner hearth backglow */}
        <path
          d="M72,838 L72,704 C72,634 156,604 222,616 C272,626 294,662 294,724 L294,778 Z"
          fill="#7D3E1C"
          stroke="none"
        />

        {/* Roaring Animated Hearth Flames (#E8A838 / #D96B27) */}
        <g className="anim-flicker">
          <path
            d="M96,812 C82,746 116,694 148,718 C154,662 194,634 214,686 C244,664 274,712 256,784 Z"
            fill={AMBER}
            stroke={RUST}
            strokeWidth="1.8"
          />
          <path
            d="M120,806 C114,756 144,714 176,688 C206,710 238,744 232,784 Z"
            fill={OCHRE}
            stroke="none"
          />
          <path
            d="M148,798 C146,766 164,742 182,724 C198,742 212,764 206,788 Z"
            fill="#FFF4C8"
            stroke="none"
          />
        </g>

        {/* Wrought-iron fire grate & TWO simmering black cauldrons over the flames */}
        <path d="M98,818 L296,766 M114,828 L114,798 M174,812 L174,782 M234,796 L234,766 M282,782 L282,754" stroke="#2B1D14" strokeWidth="4" strokeLinecap="round" />
        {/* Left cauldron */}
        <g transform="translate(154, 774)">
          <ellipse cx="0" cy="4" rx="28" ry="20" fill="#3B3532" />
          <ellipse cx="0" cy="-10" rx="23" ry="7" fill="#4D4541" />
          <ellipse cx="0" cy="-10" rx="17" ry="4.5" fill="#8AB262" stroke="none" />
          <circle cx="-4" cy="-11" r="2.2" fill="#D5EBAD" stroke="none" />
          <circle cx="5" cy="-9" r="1.8" fill="#D5EBAD" stroke="none" />
        </g>
        {/* Right cauldron */}
        <g transform="translate(238, 742)">
          <ellipse cx="0" cy="4" rx="34" ry="24" fill="#3B3532" />
          <ellipse cx="0" cy="-12" rx="28" ry="8" fill="#4D4541" />
          <ellipse cx="0" cy="-12" rx="21" ry="5" fill="#92B862" stroke="none" />
          <circle cx="-6" cy="-13" r="2.5" fill="#DFF2BE" stroke="none" />
          <circle cx="7" cy="-11" r="2.2" fill="#DFF2BE" stroke="none" />
        </g>

        {/* Raised stone hearth apron & third little cauldron */}
        <polygon points="0,874 344,772 396,804 42,918" fill="#D4C7B7" />
        <polygon points="42,918 396,804 396,826 42,942" fill="#B3A492" />
        <g transform="translate(96, 846)">
          <ellipse cx="0" cy="6" rx="26" ry="18" fill="#3B3532" />
          <ellipse cx="0" cy="-6" rx="21" ry="6" fill="#4D4541" />
        </g>

        {/* Wooden bucket of rolled scrolls beside hearth */}
        <g transform="translate(418, 742)">
          <path d="M-28,-12 L28,-12 L22,34 C10,40 -10,40 -22,34 Z" fill="#A36B40" />
          <path d="M-26,4 Q0,10 26,4 M-24,20 Q0,26 24,20" fill="none" stroke="#5A3922" strokeWidth="3" />
          {[-14, -4, 6, 16].map((sx, i) => (
            <rect key={sx} x={sx - 5} y={-36 + (i % 2) * 5} width="10" height="28" rx="3" transform={`rotate(${(i - 1.5) * 9} ${sx} -12)`} fill={CREAM} />
          ))}
        </g>
      </g>

      {/* ==================== 7. HEAVY EXPOSED TIMBER RAFTERS & HANGING HERBS ==================== */}
      <g stroke={INK} strokeWidth="2.2" strokeLinejoin="round">
        {/* Main horizontal & sloped ceiling rafters */}
        <polygon points="244,86 1600,12 1600,56 244,132" fill="#7D4E2D" />
        <polygon points="244,196 1600,122 1600,152 244,224" fill="#6E4427" />
        {/* Small pumpkin & owl sitting far-left on upper beam */}
        <g transform="translate(306, 66)">
          <ellipse cx="0" cy="2" rx="18" ry="14" fill={AMBER} />
          <path d="M0,-12 L2,-18" stroke="#536340" strokeWidth="2.8" />
        </g>
        <g transform="translate(364, 52)">
          <ellipse cx="0" cy="4" rx="14" ry="18" fill="#C9A37C" />
          <circle cx="-4.5" cy="-2" r="3.5" fill={OCHRE} />
          <circle cx="4.5" cy="-2" r="3.5" fill={OCHRE} />
          <circle cx="-4.5" cy="-2" r="1.5" fill={INK} stroke="none" />
          <circle cx="4.5" cy="-2" r="1.5" fill={INK} stroke="none" />
        </g>
        {/* Curious little grey cat perched on upper-right rafter */}
        <g transform="translate(1248, 120)">
          <ellipse cx="0" cy="6" rx="16" ry="12" fill="#8C8682" />
          <circle cx="-8" cy="-4" r="10" fill="#9B9590" />
          <polygon points="-15,-10 -14,-20 -7,-12" fill="#8C8682" />
          <polygon points="-4,-12 1,-20 2,-9" fill="#8C8682" />
          <circle cx="-11" cy="-4" r="1.3" fill={INK} stroke="none" />
          <circle cx="-5" cy="-4" r="1.3" fill={INK} stroke="none" />
          <path d="M14,6 C24,2 24,-10 18,-14" fill="none" stroke="#8C8682" strokeWidth="4.5" strokeLinecap="round" />
        </g>
      </g>

      {/* Hanging herbs, garlic braids, lavender, ivy & warm lantern along rafters (spot at 744, 190 reserved for Phase 2 cover-herb-bundle) */}
      <HangingBundle x={464} y={170} kind="herbs" scale={0.95} />
      <HangingBundle x={560} y={164} kind="lavender" scale={0.9} />
      {/* Hanging brass rafter lantern */}
      <g transform="translate(652, 162)" stroke={INK} strokeWidth="1.9" strokeLinejoin="round">
        <line x1="0" y1="-64" x2="0" y2="-28" stroke="#473A32" strokeWidth="2.8" />
        <path d="M-18,-18 L0,-30 L18,-18 Z" fill="#6E4427" />
        <rect x="-16" y="-18" width="32" height="38" rx="3" fill="#FFF3CE" />
        <rect x="-4" y="4" width="8" height="14" fill={CREAM} strokeWidth="1.3" />
        <path className="anim-flicker" d="M0,-8 C4,-2 4,3 0,5 C-4,3 -4,-2 0,-8 Z" fill={AMBER} stroke="none" />
        <rect x="-18" y="20" width="36" height="6" rx="2" fill="#6E4427" />
      </g>
      {/* In Phase 1 draw a calm static dried herb bundle at 744, 190; in Phase 2 cover-herb-bundle renders interactively here */}
      {mode === 'phase1' && <HangingBundle x={744} y={182} kind="herbs" scale={1.02} />}
      <HangingBundle x={928} y={154} kind="ivy" scale={1.05} />
      <HangingBundle x={1064} y={158} kind="garlic" scale={1.02} />
      <HangingBundle x={1172} y={152} kind="lavender" scale={1.05} />
      <HangingBundle x={1326} y={144} kind="ivy" scale={1.02} />
      <HangingBundle x={1444} y={142} kind="herbs" scale={1.05} />

      {/* Hanging herbs tucked under the mezzanine beam */}
      <HangingBundle x={1312} y={482} kind="herbs" scale={0.78} />
      <HangingBundle x={1398} y={478} kind="garlic" scale={0.76} />
      <HangingBundle x={1482} y={480} kind="herbs" scale={0.78} />
      <HangingBundle x={1554} y={482} kind="lavender" scale={0.78} />

      {/* ==================== 8. LEFT HEARTH RUG, STORYBOOK BEAR READERS & STEAMER TRUNK ==================== */}
      {/* Diagonal Golden-Ochre Patterned Hearth Rug (holds V3 item: cat-figurine at 472, 896) */}
      <g stroke={INK} strokeWidth="2" strokeLinejoin="round">
        <polygon points="154,938 456,772 802,894 504,1076" fill={OCHRE} />
        <polygon points="184,936 456,788 770,896 502,1056" fill="#E39D34" stroke={RUST} strokeWidth="2.2" strokeDasharray="8 5" />
        {/* Rug fringe tassels */}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
          const x = 166 + i * 44;
          const y = 944 + i * 17;
          return <line key={i} x1={x} y1={y} x2={x - 10} y2={y + 12} stroke={CREAM} strokeWidth="2.2" />;
        })}
      </g>

      {/* Reading Bear in Plush Terracotta Wingback Armchair (shoulder at 682, 716 drapes V3 item: pointed-beanie) */}
      <g transform="translate(612, 764)" stroke={INK} strokeWidth="2.1" strokeLinejoin="round">
        <ellipse cx="0" cy="68" rx="68" ry="16" fill="rgba(43,29,20,0.22)" stroke="none" />
        <rect x="-46" y="42" width="11" height="26" rx="3" fill="#5D3720" />
        <rect x="35" y="42" width="11" height="26" rx="3" fill="#5D3720" />
        {/* Wingback silhouette */}
        <path d="M-64,-54 C-64,-84 64,-84 64,-54 L58,48 L-58,48 Z" fill={RUST} />
        <path d="M-48,-46 C-48,-68 48,-68 48,-46 L44,36 L-44,36 Z" fill="#C95932" strokeWidth="1.5" />
        {/* Cozy Bear Reader */}
        <g transform="translate(0, -14)">
          <circle cx="-13" cy="-34" r="6" fill="#F5E4CF" />
          <circle cx="13" cy="-34" r="6" fill="#F5E4CF" />
          <circle cx="0" cy="-22" r="17" fill="#F5E4CF" />
          <ellipse cx="0" cy="-18" rx="6" ry="4" fill={CREAM} stroke="none" />
          <ellipse cx="0" cy="-19.5" rx="2.5" ry="1.6" fill={INK} stroke="none" />
          <circle cx="-6" cy="-23" r="1.5" fill={INK} stroke="none" />
          <circle cx="6" cy="-23" r="1.5" fill={INK} stroke="none" />
          {/* Scarf & cozy cloak */}
          <path d="M-24,2 C-28,24 -24,48 0,48 C24,48 28,24 24,2 Z" fill="#5E5B57" />
          <path d="M-18,-4 Q0,4 18,-4 L16,5 Q0,11 -16,5 Z" fill={OCHRE} />
          {/* Open storybook held in paws */}
          <path d="M-26,6 L-2,12 L22,4 L20,30 L-2,36 L-24,30 Z" fill={CREAM} />
          <path d="M-28,8 L-2,14 L24,6 L22,32 L-2,38 L-26,32 Z" fill="none" stroke={RUST} strokeWidth="2.4" />
          <line x1="-2" y1="14" x2="-2" y2="38" strokeWidth="1.6" />
        </g>
        {/* Armrests & seat */}
        <rect x="-72" y="-6" width="24" height="58" rx="10" fill={AMBER} />
        <rect x="48" y="-6" width="24" height="58" rx="10" fill={AMBER} />
        <rect x="-48" y="30" width="96" height="22" rx="7" fill="#D57335" />
      </g>

      {/* Wooden Side Table beside Hearth Armchair (holds V3 item: wiz-compass at 786, 806) */}
      <g transform="translate(786, 842)" stroke={INK} strokeWidth="2" strokeLinejoin="round">
        <ellipse cx="0" cy="36" rx="44" ry="10" fill="rgba(43,29,20,0.2)" stroke="none" />
        <rect x="-32" y="-12" width="10" height="46" rx="2" fill="#784B2E" />
        <rect x="22" y="-12" width="10" height="46" rx="2" fill="#784B2E" />
        <rect x="-42" y="-26" width="84" height="20" rx="4" fill="#A66D40" />
        <polygon points="-42,-26 42,-26 36,-38 -36,-38" fill="#C48C56" />
      </g>

      {/* Plush Floor Cushions along edge of Hearth Rug */}
      <g stroke={INK} strokeWidth="1.9" strokeLinejoin="round">
        <g transform="translate(658, 976)">
          <path d="M-46,4 Q0,-22 46,4 Q40,26 0,28 Q-40,26 -46,4 Z" fill="#6F8459" />
          <path d="M-42,-12 Q0,-34 42,-12 Q36,10 0,12 Q-36,10 -42,-12 Z" fill={RUST} />
          <circle cx="-44" cy="-12" r="4" fill={OCHRE} />
          <circle cx="44" cy="-12" r="4" fill={OCHRE} />
        </g>
        <g transform="translate(566, 1022)">
          <path d="M-46,0 Q0,-24 46,0 Q40,24 0,26 Q-40,24 -46,0 Z" fill={AMBER} />
          <circle cx="-46" cy="2" r="4" fill={OCHRE} />
          <circle cx="46" cy="2" r="4" fill={OCHRE} />
        </g>
      </g>

      {/* Foreground-Left Cozy Bear Sipping Tea in Terracotta Armchair */}
      <g transform="translate(214, 982)" stroke={INK} strokeWidth="2.1" strokeLinejoin="round">
        <ellipse cx="0" cy="96" rx="88" ry="20" fill="rgba(43,29,20,0.22)" stroke="none" />
        <rect x="-64" y="64" width="12" height="34" rx="3" fill="#5D3720" />
        <rect x="46" y="64" width="12" height="34" rx="3" fill="#5D3720" />
        {/* Bear seen from three-quarter back holding steaming tea mug */}
        <g transform="translate(14, -42)">
          <circle cx="-12" cy="-34" r="7" fill="#D5A678" />
          <circle cx="12" cy="-34" r="7" fill="#D5A678" />
          <circle cx="0" cy="-20" r="20" fill="#D5A678" />
          <path d="M-24,2 C-28,26 -24,52 0,52 C24,52 28,26 24,2 Z" fill="#5E6358" />
          {/* Steaming tea mug held right */}
          <rect x="26" y="-2" width="16" height="18" rx="3" fill={CREAM} />
          <path d="M32,-8 Q36,-16 32,-22 M39,-6 Q43,-14 39,-20" fill="none" stroke={CREAM} strokeWidth="2" opacity="0.85" />
        </g>
        {/* Armchair backrest & woven autumn throw blanket */}
        <path d="M-84,-52 L-16,-78 L46,48 L-58,76 Z" fill={RUST} />
        <path d="M-74,-54 L-20,-74 L2,-18 L-50,4 Z" fill={OCHRE} />
        <path d="M-64,-42 L-24,-56 M-56,-26 L-16,-40 M-48,-10 L-8,-24" stroke={RUST} strokeWidth="3.2" strokeDasharray="6 4" />
        {/* Side arms & plush cushion */}
        <path d="M-54,28 L66,-8 L78,52 L-38,88 Z" fill="#C95932" />
      </g>

      {/* Foreground-Left Wooden Crate & Steamer Trunk (Phase 2 cover-trunk-lid at 332, 1102; V3 item: brass-key at 432, 1084) */}
      <g stroke={INK} strokeWidth="2" strokeLinejoin="round">
        {/* Stacked wooden crate on far bottom-left */}
        <g transform="translate(76, 1110)">
          <rect x="-56" y="-52" width="112" height="90" rx="3" fill="#A66D40" />
          <line x1="-56" y1="-22" x2="56" y2="-22" />
          <line x1="-56" y1="8" x2="56" y2="8" />
          <rect x="-56" y="-52" width="12" height="90" fill="#8C5935" />
          <rect x="44" y="-52" width="12" height="90" fill="#8C5935" />
        </g>

        {/* In Phase 1 render a closed static steamer trunk at (332, 1102); in Phase 2 cover-trunk-lid handles it interactively */}
        {mode === 'phase1' && (
          <g transform="translate(332, 1102)">
            <ellipse cx="0" cy="26" rx="46" ry="10" fill="rgba(43,29,20,0.24)" stroke="none" />
            <rect x="-42" y="-14" width="84" height="40" rx="5" fill="#8C5632" />
            <path d="M-43,-12 C-43,-24 43,-24 43,-12 L43,-2 L-43,-2 Z" fill="#734526" />
            <rect x="-24" y="-20" width="8" height="46" fill={RUST} />
            <rect x="16" y="-20" width="8" height="46" fill={RUST} />
            <rect x="-6" y="-6" width="12" height="11" rx="2" fill={OCHRE} />
          </g>
        )}

        {/* Plump foreground autumn pumpkin next to trunk */}
        <g transform="translate(508, 1152)">
          <ellipse cx="0" cy="0" rx="32" ry="24" fill={AMBER} />
          <ellipse cx="0" cy="0" rx="16" ry="24" fill="#EB842E" />
          <path d="M0,-24 L3,-33" stroke="#536340" strokeWidth="4" strokeLinecap="round" />
        </g>
      </g>

      {/* ==================== 9. RIGHT-FOREGROUND STUDY TABLE, RUG & FIVE ROBED STUDENTS ==================== */}
      {/* Terracotta-Rust Patterned Study Rug */}
      <g stroke={INK} strokeWidth="2" strokeLinejoin="round">
        <polygon points="738,1046 1112,786 1564,894 1284,1194" fill={RUST} />
        <polygon points="774,1042 1114,804 1528,900 1272,1168" fill="#C45831" stroke={OCHRE} strokeWidth="2.4" strokeDasharray="10 6" />
      </g>

      {/* Back-side Robed Students seated behind study table */}
      <StudyStudent x={968} y={856} hair="#5A3924" hairStyle="bob" scarfMain={RUST} scarfStripe={OCHRE} facing={1} />
      <StudyStudent x={1064} y={818} hair="#6B442A" hairStyle="short" glasses scarfMain={RUST} scarfStripe={OCHRE} facing={1} />
      <StudyStudent x={1272} y={812} hair="#4F3321" hairStyle="short" scarfMain={RUST} scarfStripe={OCHRE} facing={-1} />
      <StudyStudent x={1398} y={856} hair="#C4783A" hairStyle="bob" scarfMain={RUST} scarfStripe={OCHRE} facing={-1} />

      {/* Large Wooden Study Table (holds monocle-eyeglass at 1026,862; feather-quill at 1126,912; crescent-charm at 1266,954) */}
      <g stroke={INK} strokeWidth="2.2" strokeLinejoin="round">
        {/* Table cast shadow */}
        <polygon points="886,1050 1168,874 1482,956 1226,1154" fill="rgba(43,29,20,0.22)" stroke="none" />
        {/* Oak table legs */}
        <rect x="896" y="960" width="18" height="106" fill="#784B2E" />
        <rect x="1208" y="1038" width="20" height="122" fill="#784B2E" />
        <rect x="1428" y="902" width="18" height="102" fill="#784B2E" />
        {/* Table apron & thick oak tabletop */}
        <polygon points="878,948 1184,812 1468,882 1222,1048" fill="#A66D40" />
        <polygon points="878,948 1222,1048 1222,1066 878,966" fill="#825331" />
        <polygon points="1222,1048 1468,882 1468,900 1222,1066" fill="#6E4427" />

        {/* Open illuminated spellbooks & parchment sheets on tabletop */}
        {/* Open book beneath monocle-eyeglass at (1026, 862) */}
        <polygon points="974,856 1044,832 1086,854 1018,880" fill={CREAM} strokeWidth="1.6" />
        <line x1="1010" y1="844" x2="1052" y2="866" strokeWidth="1.5" />
        {/* Parchment sheets around feather-quill at (1126, 912) */}
        <polygon points="1076,904 1146,882 1186,904 1118,930" fill={CREAM} strokeWidth="1.5" />
        <polygon points="962,934 1036,912 1084,936 1010,960" fill={CREAM} strokeWidth="1.5" />
        {/* Open book near right students & crescent-charm at (1266, 954) */}
        <polygon points="1210,874 1284,854 1332,876 1258,898" fill={CREAM} strokeWidth="1.6" />
        <polygon points="1224,948 1296,924 1344,948 1272,974" fill={CREAM} strokeWidth="1.5" />

        {/* Flickering brass candles in center of study table */}
        <g transform="translate(1196, 898)">
          <ellipse cx="0" cy="14" rx="14" ry="5" fill={OCHRE} />
          <rect x="-6" y="-22" width="12" height="36" rx="2" fill={CREAM} />
          <path className="anim-flicker" d="M0,-36 C5,-28 5,-23 0,-21 C-5,-23 -5,-28 0,-36 Z" fill={OCHRE} stroke={AMBER} strokeWidth="1" />
        </g>
        <g transform="translate(1224, 914)">
          <ellipse cx="0" cy="12" rx="12" ry="4" fill={OCHRE} />
          <rect x="-5" y="-14" width="10" height="26" rx="2" fill={CREAM} />
          <path className="anim-flicker" d="M0,-26 C4,-20 4,-16 0,-14 C-4,-16 -4,-20 0,-26 Z" fill={OCHRE} stroke={AMBER} strokeWidth="1" />
        </g>
      </g>

      {/* Foreground Seated Students & Wooden Chairs */}
      {/* Front-left student */}
      <g stroke={INK} strokeWidth="2" strokeLinejoin="round">
        <StudyStudent x={998} y={992} hair="#C4733B" hairStyle="bob" scarfMain={RUST} scarfStripe={OCHRE} backView />
        {/* Wooden chair back */}
        <polygon points="942,1022 1054,1046 1044,1138 952,1112" fill="#9A643B" />
        <line x1="974" y1="1030" x2="976" y2="1118" strokeWidth="4" stroke="#7D4F2E" />
        <line x1="1018" y1="1038" x2="1016" y2="1130" strokeWidth="4" stroke="#7D4F2E" />
        <line x1="952" y1="1112" x2="948" y2="1178" stroke="#7D4F2E" strokeWidth="8" />
        <line x1="1044" y1="1138" x2="1046" y2="1192" stroke="#7D4F2E" strokeWidth="8" />
      </g>

      {/* Front-right curly-haired student */}
      <g stroke={INK} strokeWidth="2" strokeLinejoin="round">
        <StudyStudent x={1354} y={962} hair="#4F3220" hairStyle="curly" scarfMain={RUST} scarfStripe={OCHRE} facing={-1} />
        <polygon points="1344,988 1446,954 1438,1048 1348,1084" fill="#9A643B" />
        <line x1="1352" y1="1082" x2="1352" y2="1142" stroke="#7D4F2E" strokeWidth="8" />
        <line x1="1436" y1="1048" x2="1442" y2="1110" stroke="#7D4F2E" strokeWidth="8" />
      </g>

      {/* In Phase 1 render a static neat book stack at (1138, 1084); in Phase 2 cover-spellbook-stack handles it interactively */}
      {mode === 'phase1' && (
        <g transform="translate(1138, 1084)" stroke={INK} strokeWidth="1.9" strokeLinejoin="round">
          <ellipse cx="0" cy="24" rx="40" ry="9" fill="rgba(43,29,20,0.22)" stroke="none" />
          <rect x="-34" y="6" width="68" height="18" rx="3" fill="#6E4427" />
          <rect x="-30" y="9" width="60" height="12" fill={CREAM} strokeWidth="1.2" />
          <rect x="-31" y="-10" width="62" height="17" rx="3" fill={SLATE} />
          <rect x="-27" y="-7" width="54" height="11" fill={CREAM} strokeWidth="1.2" />
          <rect x="-26" y="-26" width="52" height="16" rx="3" fill={RUST} />
        </g>
      )}

      {/* Peaceful Dark Grey Cat sleeping on the floorboards bottom-center */}
      <g transform="translate(888, 1142)" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="0" cy="18" rx="48" ry="12" fill="rgba(43,29,20,0.2)" stroke="none" />
        <path
          d="M-42,10 C-44,-14 -22,-28 6,-24 C32,-20 46,-2 42,14 C36,24 12,26 -8,26 C-28,26 -40,20 -42,10 Z"
          fill="#767270"
        />
        <circle cx="16" cy="8" r="15" fill="#85817E" />
        <polygon points="6,-4 10,-16 18,-6" fill="#767270" />
        <polygon points="20,-6 28,-16 28,-2" fill="#767270" />
        <path d="M10,8 Q13,11 16,8 M20,8 Q23,11 26,8" fill="none" strokeWidth="1.6" />
        <path d="M-36,14 C-24,26 0,26 10,20" fill="none" stroke="#625E5C" strokeWidth="6.5" />
        <path d="M-36,14 C-24,26 0,26 10,20" fill="none" stroke={INK} strokeWidth="1.6" />
      </g>

      {/* Bottom-right cozy autumn pumpkin & apothecary bottles on foreground crate */}
      <g stroke={INK} strokeWidth="2" strokeLinejoin="round">
        <g transform="translate(1418, 1164)">
          <ellipse cx="0" cy="0" rx="30" ry="22" fill={AMBER} />
          <ellipse cx="0" cy="0" rx="14" ry="22" fill="#EB842E" />
          <path d="M0,-22 L2,-30" stroke="#536340" strokeWidth="3.8" strokeLinecap="round" />
        </g>
        <g transform="translate(1542, 1118)">
          <rect x="-56" y="-22" width="112" height="104" rx="3" fill="#A66D40" />
          <rect x="-46" y="-58" width="24" height="36" rx="5" fill="#8B75A6" />
          <rect x="-8" y="-66" width="28" height="44" rx="7" fill="#738F6D" />
          <rect x="26" y="-52" width="20" height="30" rx="4" fill={OCHRE} />
        </g>
      </g>

      {/* ==================== 10. HIDDEN ITEMS & PHASE 2 INTERACTIVE COVER PROPS ==================== */}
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
                      <circle cx="0" cy="0" r="46" fill={CREAM} opacity="0.52" />
                      <circle
                        cx="0"
                        cy="0"
                        r="46"
                        fill="none"
                        stroke={OCHRE}
                        strokeWidth="2.8"
                        strokeDasharray="7 5"
                      />
                    </g>
                  )}
                  <CoverPropArtwork id={cover.id} isOpened={isOpened} />
                </g>

                {isOpened && revealedItem && renderHiddenItem(revealedItem)}
              </g>
            );
          })}
        </g>
      )}

      {/* ==================== 11. FLOATING WARM HEARTHLIGHT & STARLIGHT MOTES ==================== */}
      <g pointerEvents="none">
        {[
          { x: 240, y: 640, r: 4, color: OCHRE, delay: '0s' },
          { x: 520, y: 580, r: 3.5, color: '#FFF6D1', delay: '1.8s' },
          { x: 960, y: 380, r: 4, color: OCHRE, delay: '3.1s' },
          { x: 1380, y: 520, r: 3.5, color: '#9BD0DD', delay: '2.4s' },
          { x: 420, y: 840, r: 3.5, color: OCHRE, delay: '4.6s' },
          { x: 1180, y: 840, r: 4, color: '#FFF6D1', delay: '1.1s' },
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

      {/* ==================== 12. HINT WHISPER RIPPLES (3 CONCENTRIC #E8A838 RINGS) ==================== */}
      {hintTarget && (
        <g
          key={hintTarget.key}
          transform={`translate(${hintTarget.x}, ${hintTarget.y})`}
          pointerEvents="none"
        >
          <circle
            cx="0"
            cy="0"
            r="36"
            fill="none"
            stroke={OCHRE}
            strokeWidth="4.5"
            className="anim-hint-ripple"
            style={{ animationDelay: '0s' }}
          />
          <circle
            cx="0"
            cy="0"
            r="36"
            fill="none"
            stroke={CREAM}
            strokeWidth="3.5"
            className="anim-hint-ripple"
            style={{ animationDelay: '0.45s' }}
          />
          <circle
            cx="0"
            cy="0"
            r="36"
            fill="none"
            stroke={OCHRE}
            strokeWidth="4"
            className="anim-hint-ripple"
            style={{ animationDelay: '0.9s' }}
          />
        </g>
      )}

      {/* ==================== 13. GOLDEN COMPLETION LIGHT WASH ==================== */}
      {isCompleted && (
        <rect
          x="0"
          y="0"
          width="1600"
          height="1200"
          fill="url(#wizGoldenWash)"
          pointerEvents="none"
        />
      )}
    </svg>
  );
};
