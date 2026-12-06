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

/** Friendly rounded wizarding student character in cozy knitwear & scarf */
const StudentCharacter: React.FC<{
  x: number;
  y: number;
  sweater: string;
  scarf: string;
  stripe: string;
  hair: string;
  facing?: 1 | -1;
  prop?: 'book' | 'mug';
}> = ({ x, y, sweater, scarf, stripe, hair, facing = 1, prop = 'book' }) => (
  <g
    transform={`translate(${x}, ${y}) scale(${facing}, 1)`}
    stroke={INK}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {/* Knit sweater body */}
    <path d="M-24,4 C-28,24 -24,44 0,44 C24,44 28,24 24,4 Z" fill={sweater} />
    <path d="M-23,18 L23,18 M-23,29 L23,29" stroke={stripe} strokeWidth="3.5" />
    <path d="M-24,4 C-28,24 -24,44 0,44 C24,44 28,24 24,4 Z" fill="none" />
    {/* Cozy house scarf */}
    <path d="M-20,2 Q0,11 20,2 L18,12 Q0,19 -18,12 Z" fill={scarf} />
    <path d="M8,10 L14,32 L5,34 L2,12 Z" fill={scarf} />
    {/* Head & hair */}
    <circle cx="0" cy="-16" r="18" fill="#F9DFC4" />
    <path d="M-19,-18 C-20,-38 18,-40 19,-18 C12,-24 -8,-24 -19,-18 Z" fill={hair} />
    {/* Round wire spectacles & warm smile */}
    <circle cx="-6.5" cy="-14" r="5" fill="#FDF6EC" fillOpacity="0.4" strokeWidth="1.5" />
    <circle cx="6.5" cy="-14" r="5" fill="#FDF6EC" fillOpacity="0.4" strokeWidth="1.5" />
    <line x1="-1.5" y1="-14" x2="1.5" y2="-14" strokeWidth="1.5" />
    <circle cx="-6.5" cy="-14" r="1.4" fill={INK} stroke="none" />
    <circle cx="6.5" cy="-14" r="1.4" fill={INK} stroke="none" />
    <path d="M-3,-6.5 Q0,-4 3,-6.5" fill="none" strokeWidth="1.5" />

    {prop === 'book' && (
      <g transform="translate(18, 22) rotate(-10)">
        <path d="M-16,-6 L0,-10 L16,-6 L16,12 L0,8 L-16,12 Z" fill={CREAM} />
        <path d="M-18,-5 L0,-9 L18,-5 L18,13 L0,9 L-18,13 Z" fill="none" stroke={RUST} strokeWidth="2.4" />
        <line x1="0" y1="-9" x2="0" y2="9" strokeWidth="1.6" />
      </g>
    )}
    {prop === 'mug' && (
      <g transform="translate(-24, 18)">
        <rect x="-7" y="-6" width="14" height="14" rx="3" fill={CREAM} />
        <path d="M-7,-2 C-12,-2 -12,4 -7,4" fill="none" strokeWidth="1.8" />
        <path d="M-2,-10 Q1,-15 -2,-20 M3,-9 Q6,-14 3,-18" fill="none" stroke={CREAM} strokeWidth="1.6" opacity="0.8" />
      </g>
    )}
  </g>
);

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
            <line x1={2} y1={-b.h + 10} x2={b.w - 2} y2={-b.h + 10} stroke={OCHRE} strokeWidth="1.4" opacity="0.85" />
            <line x1={2} y1={-10} x2={b.w - 2} y2={-10} stroke={OCHRE} strokeWidth="1.4" opacity="0.85" />
          </g>
        );
      })}
    </g>
  );
};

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
    if (collectedIds.has(item.id)) return null;
    if (item.coverPropId && !openedCovers.has(item.coverPropId)) {
      return null;
    }

    return (
      <g
        key={item.id}
        transform={`translate(${item.x}, ${item.y})`}
        data-item-id={item.id}
        className="cursor-pointer"
      >
        {highContrastAssist && (
          <g className="anim-assist-halo" pointerEvents="none">
            <circle cx="0" cy="0" r="34" fill={CREAM} opacity="0.62" />
            <circle
              cx="0"
              cy="0"
              r="34"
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
        {/* Warm candlelit plaster wall */}
        <linearGradient id="wizWallGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#DFC098" />
          <stop offset="55%" stopColor="#EBD2AE" />
          <stop offset="100%" stopColor="#D7B284" />
        </linearGradient>

        {/* Warm hardwood oak floor */}
        <linearGradient id="wizFloorGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#A66D40" />
          <stop offset="50%" stopColor="#925C35" />
          <stop offset="100%" stopColor="#774829" />
        </linearGradient>

        {/* Twilight sky outside the arched window */}
        <linearGradient id="twilightSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#264E5C" />
          <stop offset="65%" stopColor={SLATE} />
          <stop offset="100%" stopColor="#759FA9" />
        </linearGradient>

        {/* Terracotta fireplace brick pattern */}
        <pattern id="hearthBrick" width="38" height="20" patternUnits="userSpaceOnUse">
          <rect width="38" height="20" fill="#B84A27" />
          <rect x="0" y="0" width="19" height="10" fill="#C45630" stroke={INK} strokeWidth="1.2" opacity="0.72" />
          <rect x="19" y="0" width="19" height="10" fill="#AF4422" stroke={INK} strokeWidth="1.2" opacity="0.72" />
          <rect x="9" y="10" width="19" height="10" fill="#BD4F2A" stroke={INK} strokeWidth="1.2" opacity="0.72" />
          <rect x="-10" y="10" width="19" height="10" fill="#A63F1F" stroke={INK} strokeWidth="1.2" opacity="0.72" />
          <rect x="28" y="10" width="19" height="10" fill="#A63F1F" stroke={INK} strokeWidth="1.2" opacity="0.72" />
        </pattern>

        {/* Hearth radial warm glow */}
        <radialGradient id="hearthGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE494" stopOpacity="0.6" />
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

      {/* ==================== 1. ROOM ARCHITECTURE (WALLS, CEILING BEAMS, FLOOR) ==================== */}
      <rect x="0" y="0" width="1600" height="825" fill="url(#wizWallGrad)" />
      {/* Wainscoting wooden dado rail */}
      <rect x="0" y="640" width="1600" height="185" fill="#9E6A42" stroke={INK} strokeWidth="2" />
      <rect x="0" y="632" width="1600" height="16" fill="#7D4F2E" stroke={INK} strokeWidth="2" />

      {/* Warm Hardwood Oak Floor */}
      <rect x="0" y="820" width="1600" height="380" fill="url(#wizFloorGrad)" stroke={INK} strokeWidth="2.2" />
      {/* Floorboard perspective plank lines */}
      <g stroke={INK} strokeWidth="1.4" opacity="0.35">
        {[860, 910, 965, 1025, 1090, 1155].map((fy) => (
          <line key={fy} x1="0" y1={fy} x2="1600" y2={fy} />
        ))}
        {[240, 560, 920, 1280].map((fx) => (
          <line key={fx} x1={fx} y1="820" x2={fx - 120} y2="1200" />
        ))}
      </g>

      {/* Exposed Heavy Walnut Ceiling Timber Beams */}
      <g stroke={INK} strokeWidth="2.2" strokeLinejoin="round">
        <rect x="0" y="0" width="1600" height="92" fill="#683F24" />
        <rect x="0" y="88" width="1600" height="24" fill="#52301A" />
        {/* Timber corbel brackets */}
        {[190, 540, 845, 1160, 1460].map((bx) => (
          <path
            key={bx}
            d={`M${bx},112 L${bx + 36},112 L${bx + 26},152 L${bx + 10},152 Z`}
            fill="#6E4427"
          />
        ))}
      </g>

      {/* Decorative hanging herbs along ceiling beam (complementing Phase 2 interactive bundle) */}
      <g stroke={INK} strokeWidth="1.6" strokeLinecap="round">
        {[
          { x: 1185, y: 158, c: '#5B7351' },
          { x: 1365, y: 162, c: '#6C845D' },
          { x: 1445, y: 156, c: '#5B7351' },
        ].map((h, i) => (
          <g key={i} transform={`translate(${h.x}, ${h.y})`}>
            <line x1="0" y1="-46" x2="0" y2="-14" stroke="#B68A55" strokeWidth="2" />
            <path d="M-5,-14 C-14,0 -14,18 -4,26 C0,18 4,18 6,26 C15,16 14,-2 5,-14 Z" fill={h.c} />
            <circle cx="-4" cy="14" r="2.8" fill={OCHRE} />
            <circle cx="5" cy="10" r="2.5" fill={RUST} />
            <rect x="-7" y="-16" width="14" height="4.5" rx="1.5" fill={RUST} />
          </g>
        ))}
      </g>

      {/* ==================== 2. ARCHED TWILIGHT STORYBOOK WINDOW (UPPER-CENTER RIGHT) ==================== */}
      <g transform="translate(990, 365)" stroke={INK} strokeWidth="2.2" strokeLinejoin="round">
        {/* Outer stone arch frame */}
        <path
          d="M-135,175 L-135,-65 A135,135 0 0,1 135,-65 L135,175 Z"
          fill="#CBB59B"
        />
        {/* Twilight lakeside-slate sky view */}
        <path
          d="M-116,162 L-116,-62 A116,116 0 0,1 116,-62 L116,162 Z"
          fill="url(#twilightSky)"
        />
        {/* Crescent moon & twinkling stars outside */}
        <path
          d="M36,-116 C18,-112 12,-90 22,-76 C30,-66 48,-66 56,-76 C42,-74 32,-82 32,-94 C32,-104 38,-112 46,-116 Z"
          fill="#FCE59B"
          stroke="none"
        />
        <circle cx="-55" cy="-98" r="3" fill={CREAM} stroke="none" />
        <circle cx="-18" cy="-126" r="2.5" fill={OCHRE} stroke="none" />
        <circle cx="72" cy="-54" r="2.5" fill={CREAM} stroke="none" />
        <circle cx="-72" cy="-42" r="2" fill={CREAM} stroke="none" />

        {/* Silhouetted autumn oak canopies outside the window */}
        <path
          d="M-116,162 L-116,65 C-84,48 -54,68 -36,96 C-12,72 28,64 56,92 C82,66 104,76 116,95 L116,162 Z"
          fill="#9E572A"
        />
        <path
          d="M-116,162 L-116,112 C-72,96 -28,118 14,108 C56,98 92,115 116,125 L116,162 Z"
          fill="#4A2F21"
        />

        {/* Gothic leaded window mullions */}
        <line x1="0" y1="-178" x2="0" y2="162" stroke={INK} strokeWidth="4" />
        <line x1="-116" y1="-22" x2="116" y2="-22" stroke={INK} strokeWidth="3.5" />
        <line x1="-116" y1="68" x2="116" y2="68" stroke={INK} strokeWidth="3.5" />
        <path d="M-116,-62 A116,116 0 0,1 116,-62" fill="none" stroke={INK} strokeWidth="3.5" />

        {/* Draped Terracotta Velvet Curtains */}
        <path d="M-148,-178 L-96,-178 C-98,-80 -116,40 -142,174 L-156,174 Z" fill={RUST} />
        <path d="M148,-178 L96,-178 C98,-80 116,40 142,174 L156,174 Z" fill={RUST} />
        {/* Golden tiebacks */}
        <path d="M-146,24 Q-122,36 -108,24" fill="none" stroke={OCHRE} strokeWidth="4" />
        <path d="M146,24 Q122,36 108,24" fill="none" stroke={OCHRE} strokeWidth="4" />

        {/* Wide carved stone window sill (supports Item 12: Sleeping Cat Figurine at 1068, 536) */}
        <rect x="-152" y="162" width="304" height="24" rx="5" fill="#D5C0A7" />
      </g>

      {/* ==================== 3. WARM BRICK FIREPLACE & GLOWING HEARTH ==================== */}
      <g transform="translate(620, 560)" stroke={INK} strokeWidth="2.2" strokeLinejoin="round">
        {/* Soft warm firelight halo radiating into room */}
        <circle cx="0" cy="145" r="290" fill="url(#hearthGlow)" stroke="none" />

        {/* Brick chimney breast */}
        <rect x="-168" y="-448" width="336" height="378" fill="url(#hearthBrick)" />
        {/* Lower fireplace surround */}
        <rect x="-188" y="-76" width="376" height="332" fill="url(#hearthBrick)" />

        {/* Framed storybook owl crest portrait above mantle */}
        <rect x="-62" y="-235" width="124" height="106" rx="6" fill={OCHRE} />
        <rect x="-52" y="-225" width="104" height="86" rx="3" fill="#325E6B" />
        <circle cx="0" cy="-182" r="24" fill="#F5DFBA" strokeWidth="1.5" />
        <path d="M-14,-166 Q0,-154 14,-166" fill="none" stroke={RUST} strokeWidth="2.2" />
        <circle cx="-7" cy="-186" r="2.2" fill={INK} stroke="none" />
        <circle cx="7" cy="-186" r="2.2" fill={INK} stroke="none" />

        {/* Heavy Carved Oak Mantle Shelf (supports Item 1: Brass Pocket Compass at 516, 458) */}
        <rect x="-208" y="-86" width="416" height="26" rx="4" fill="#6E4427" />
        <rect x="-196" y="-60" width="392" height="12" fill="#59351D" />

        {/* Mantle decorative candles & potion jar */}
        <g transform="translate(115, -108)">
          <rect x="-8" y="-12" width="16" height="34" rx="2" fill={CREAM} />
          <path className="anim-flicker" d="M0,-24 C4,-18 4,-13 0,-11 C-4,-13 -4,-18 0,-24 Z" fill={OCHRE} stroke={AMBER} strokeWidth="1" />
        </g>
        <g transform="translate(150, -102)">
          <rect x="-6" y="-6" width="12" height="28" rx="2" fill={CREAM} />
          <path className="anim-flicker" d="M0,-17 C3.5,-12 3.5,-8 0,-6 C-3.5,-8 -3.5,-12 0,-17 Z" fill={OCHRE} stroke={AMBER} strokeWidth="1" />
        </g>

        {/* Arched dark firebox */}
        <path
          d="M-108,248 L-108,74 A108,82 0 0,1 108,74 L108,248 Z"
          fill="#2D1B12"
        />

        {/* Crackling oak logs */}
        <rect x="-72" y="212" width="144" height="22" rx="9" fill="#5D3720" />
        <rect x="-56" y="196" width="112" height="20" rx="8" transform="rotate(-7 0 206)" fill="#6E4226" />

        {/* Animated dancing hearth flames (#E8A838 / #D96B27) */}
        <g className="anim-flicker">
          <path
            d="M-58,204 C-66,154 -36,118 -14,138 C-10,92 18,74 30,118 C52,102 72,146 56,204 Z"
            fill={AMBER}
            stroke={RUST}
            strokeWidth="1.8"
          />
          <path
            d="M-36,204 C-38,166 -18,136 0,116 C18,136 40,164 34,204 Z"
            fill={OCHRE}
            stroke="none"
          />
          <path
            d="M-16,204 C-16,180 -6,162 2,148 C12,162 18,180 14,204 Z"
            fill="#FFF4C8"
            stroke="none"
          />
        </g>

        {/* Brick Hearthstone Apron (supports Item 6: Brass Key at 758, 816) */}
        <polygon points="-216,248 216,248 242,292 -242,292" fill="#B97B4C" />
        <line x1="-110" y1="248" x2="-124" y2="292" strokeWidth="1.5" opacity="0.55" />
        <line x1="0" y1="248" x2="0" y2="292" strokeWidth="1.5" opacity="0.55" />
        <line x1="110" y1="248" x2="124" y2="292" strokeWidth="1.5" opacity="0.55" />
      </g>

      {/* ==================== 4. TOWERING LEFT OAK BOOKSHELF & ROLLING LADDER ==================== */}
      <g transform="translate(46, 152)" stroke={INK} strokeWidth="2.1" strokeLinejoin="round">
        {/* Bookshelf cabinet frame */}
        <rect x="0" y="0" width="332" height="726" rx="6" fill="#784A2C" />
        {/* Recessed shelf cavities */}
        {[24, 154, 284, 414, 544].map((sy) => (
          <rect key={sy} x="18" y={sy} width="296" height="112" fill="#4E2E1A" />
        ))}
        {/* Bookshelf books & curios */}
        <BookRow
          x={26}
          y={136}
          books={[
            { w: 22, h: 78, fill: RUST },
            { w: 18, h: 66, fill: SLATE },
            { w: 26, h: 86, fill: AMBER },
            { w: 20, h: 72, fill: '#5B7351' },
            { w: 24, h: 82, fill: OCHRE },
            { w: 18, h: 68, fill: RUST },
            { w: 28, h: 88, fill: '#6D4327' },
            { w: 22, h: 74, fill: SLATE },
            { w: 24, h: 80, fill: AMBER },
          ]}
        />
        <BookRow
          x={26}
          y={266}
          books={[
            { w: 24, h: 82, fill: SLATE },
            { w: 20, h: 70, fill: OCHRE },
            { w: 22, h: 78, fill: RUST },
            { w: 26, h: 84, fill: '#5B7351' },
          ]}
        />
        {/* Brass celestial globe on shelf 2 */}
        <g transform="translate(245, 224)">
          <circle cx="0" cy="0" r="24" fill={SLATE} />
          <path d="M-24,0 Q0,10 24,0 M0,-24 Q10,0 0,24" fill="none" stroke={OCHRE} strokeWidth="1.4" />
          <path d="M-28,0 A28,28 0 0,0 28,0" fill="none" stroke={OCHRE} strokeWidth="3" />
          <rect x="-14" y="34" width="28" height="8" rx="3" fill={OCHRE} />
          <line x1="0" y1="28" x2="0" y2="34" strokeWidth="3" />
        </g>

        {/* Shelf 3 leaves a clean display alcove around (215, 452) for Item 4: Golden Hourglass! */}
        <BookRow
          x={26}
          y={396}
          books={[
            { w: 22, h: 76, fill: AMBER },
            { w: 26, h: 86, fill: RUST },
            { w: 20, h: 68, fill: SLATE },
            { w: 18, h: 72, fill: OCHRE },
          ]}
        />
        <BookRow
          x={226}
          y={396}
          books={[
            { w: 22, h: 74, fill: '#5B7351' },
            { w: 26, h: 84, fill: RUST },
            { w: 22, h: 70, fill: SLATE },
          ]}
        />

        <BookRow
          x={26}
          y={526}
          books={[
            { w: 26, h: 82, fill: RUST },
            { w: 20, h: 74, fill: OCHRE },
            { w: 24, h: 84, fill: SLATE },
            { w: 22, h: 70, fill: AMBER },
            { w: 26, h: 86, fill: '#5B7351' },
            { w: 22, h: 76, fill: RUST },
            { w: 24, h: 80, fill: SLATE },
            { w: 22, h: 72, fill: OCHRE },
          ]}
        />

        {/* Bottom shelf rolled parchments & wicker basket */}
        <BookRow
          x={26}
          y={656}
          books={[
            { w: 28, h: 86, fill: '#6D4327' },
            { w: 22, h: 76, fill: RUST },
            { w: 26, h: 84, fill: SLATE },
            { w: 24, h: 78, fill: AMBER },
            { w: 28, h: 88, fill: OCHRE },
          ]}
        />
      </g>

      {/* Wooden Rolling Library Ladder leaning right of bookshelf (hook at 392, 566 holds Mini Lantern) */}
      <g stroke={INK} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <line x1="364" y1="185" x2="416" y2="875" stroke="#9B633A" strokeWidth="10" />
        <line x1="364" y1="185" x2="416" y2="875" stroke={INK} strokeWidth="2" />
        <line x1="406" y1="185" x2="458" y2="875" stroke="#9B633A" strokeWidth="10" />
        <line x1="406" y1="185" x2="458" y2="875" stroke={INK} strokeWidth="2" />
        {[255, 345, 435, 525, 615, 705, 795].map((ry, i) => {
          const offset = i * 7.5;
          return (
            <line
              key={ry}
              x1={370 + offset}
              y1={ry}
              x2={412 + offset}
              y2={ry}
              stroke="#B67C4D"
              strokeWidth="7"
            />
          );
        })}
        {/* Wrought-iron lantern hook on ladder rail */}
        <path d="M390,536 Q404,532 396,546" fill="none" stroke={INK} strokeWidth="2.5" />
      </g>

      {/* ==================== 5. APOTHECARY NOOK, POTION SHELVES & CAULDRON (RIGHT WALL) ==================== */}
      <g transform="translate(1196, 178)" stroke={INK} strokeWidth="2.1" strokeLinejoin="round">
        {/* Upper Apothecary Shelving Unit */}
        <rect x="0" y="0" width="356" height="456" rx="6" fill="#734629" />
        {[22, 162, 302].map((sy) => (
          <rect key={sy} x="16" y={sy} width="324" height="122" fill="#4A2C19" />
        ))}

        {/* Shelf 1: Slate & amber glass jars */}
        {[46, 104, 164, 232, 294].map((px, i) => (
          <g key={px} transform={`translate(${px}, 126)`}>
            <rect x="-15" y="-42" width="30" height="42" rx="6" fill={i % 2 === 0 ? SLATE : OCHRE} fillOpacity="0.88" />
            <rect x="-9" y="-52" width="18" height="10" rx="2" fill="#C48B50" />
            <rect x="-10" y="-24" width="20" height="11" rx="2" fill={CREAM} strokeWidth="1.2" />
          </g>
        ))}

        {/* Shelf 2: Leaves clear space around x=250 (world 1446, 458) for Item 2: Teal Potion Vial */}
        {[48, 114, 174, 304].map((px, i) => (
          <g key={px} transform={`translate(${px}, 266)`}>
            <path
              d="M-16,0 L-16,-24 C-16,-36 -6,-42 -6,-52 L6,-52 C6,-42 16,-36 16,-24 L16,0 Z"
              fill={i % 2 === 0 ? AMBER : '#6D8A70'}
            />
            <rect x="-6" y="-60" width="12" height="9" rx="2" fill="#C48B50" />
          </g>
        ))}

        {/* Shelf 3: Apothecary specimen jars & rolled scrolls */}
        {[58, 126, 206, 286].map((px, i) => (
          <g key={px} transform={`translate(${px}, 406)`}>
            <rect x="-18" y="-46" width="36" height="46" rx="8" fill={i === 1 ? SLATE : '#E7D5B9'} />
            <rect x="-12" y="-55" width="24" height="9" rx="2" fill="#7D4F2E" />
            <circle cx="0" cy="-22" r="8" fill={i % 2 === 0 ? OCHRE : RUST} opacity="0.7" stroke="none" />
          </g>
        ))}

        {/* Heavy Oak Apothecary Workbench Counter (supports Item 8: Herb Mortar & Pestle at 1325, 658) */}
        <rect x="-18" y="484" width="382" height="248" rx="6" fill="#8C5935" />
        <rect x="-26" y="472" width="398" height="26" rx="4" fill="#B27A4C" />
        {/* Apothecary drawers with brass pulls */}
        {[12, 134, 256].map((dx) => (
          <g key={dx}>
            <rect x={dx} y="514" width="102" height="62" rx="3" fill="#7A4C2E" />
            <circle cx={dx + 51} cy="545" r="5" fill={OCHRE} />
            <rect x={dx} y="592" width="102" height="114" rx="3" fill="#7A4C2E" />
            <circle cx={dx + 51} cy="648" r="5" fill={OCHRE} />
          </g>
        ))}

        {/* Simmering Cast-Iron Cauldron on right end of workbench with animated steam wisps */}
        <g transform="translate(268, 456)">
          <g className="anim-smoke" style={{ animationDelay: '0s' }}>
            <path d="M-8,-22 C-16,-44 4,-54 -2,-74 C10,-64 16,-48 6,-24 Z" fill="#8BC4D2" stroke="none" opacity="0.55" />
          </g>
          <g className="anim-smoke" style={{ animationDelay: '2.2s' }}>
            <path d="M6,-20 C0,-40 18,-50 12,-70 C24,-60 28,-44 18,-22 Z" fill="#FFF8DC" stroke="none" opacity="0.5" />
          </g>
          <ellipse cx="0" cy="4" rx="44" ry="30" fill="#3B3532" />
          <ellipse cx="0" cy="-14" rx="36" ry="11" fill="#4D4541" />
          <ellipse cx="0" cy="-14" rx="28" ry="7" fill={SLATE} stroke="none" />
          <circle cx="-8" cy="-15" r="3" fill="#A6DCE8" stroke="none" />
          <circle cx="9" cy="-13" r="2.5" fill="#A6DCE8" stroke="none" />
        </g>
      </g>

      {/* Friendly Tawny Owl perched on Brass Stand near Apothecary Nook */}
      <g transform="translate(1132, 718)" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {/* Brass perch stand */}
        <line x1="0" y1="22" x2="0" y2="128" stroke={OCHRE} strokeWidth="5" />
        <line x1="0" y1="22" x2="0" y2="128" stroke={INK} strokeWidth="1.6" />
        <ellipse cx="0" cy="128" rx="24" ry="7" fill={OCHRE} />
        <line x1="-26" y1="22" x2="26" y2="22" stroke="#8C5632" strokeWidth="6" />
        {/* Plump storybook owl */}
        <ellipse cx="0" cy="-4" rx="21" ry="25" fill="#C48B54" />
        <ellipse cx="0" cy="3" rx="13" ry="15" fill={CREAM} stroke="none" />
        {/* Wings */}
        <path d="M-20,-8 C-26,6 -20,18 -10,18" fill="#A26B3A" />
        <path d="M20,-8 C26,6 20,18 10,18" fill="#A26B3A" />
        {/* Ear tufts & big golden eyes */}
        <polygon points="-16,-22 -20,-34 -7,-25" fill="#9E6738" />
        <polygon points="16,-22 20,-34 7,-25" fill="#9E6738" />
        <circle cx="-7.5" cy="-13" r="6" fill={OCHRE} />
        <circle cx="7.5" cy="-13" r="6" fill={OCHRE} />
        <circle cx="-7.5" cy="-13" r="2.6" fill={INK} stroke="none" />
        <circle cx="7.5" cy="-13" r="2.6" fill={INK} stroke="none" />
        <polygon points="-3,-7 3,-7 0,-1" fill={AMBER} />
      </g>

      {/* ==================== 6. BRAIDED RUG, ARMCHAIRS, STUDY TABLE & COZY CHARACTERS ==================== */}
      {/* Large Oval Stitched Braided Storybook Rug */}
      <g transform="translate(756, 1002)" stroke={INK} strokeWidth="2">
        <ellipse cx="0" cy="0" rx="465" ry="152" fill={RUST} />
        <ellipse cx="0" cy="0" rx="428" ry="136" fill={CREAM} strokeDasharray="10 6" />
        <ellipse cx="0" cy="0" rx="372" ry="114" fill="#E8C692" />
        <ellipse cx="0" cy="0" rx="310" ry="90" fill={SLATE} fillOpacity="0.82" />
        <ellipse cx="0" cy="0" rx="242" ry="66" fill={CREAM} strokeDasharray="8 6" />
      </g>

      {/* Low Oak Footstool bottom-left (supports Phase 2 Cover 3: Stack of Spellbooks at 176, 1032) */}
      <g transform="translate(176, 1068)" stroke={INK} strokeWidth="2" strokeLinejoin="round">
        <ellipse cx="0" cy="24" rx="58" ry="12" fill="rgba(43,29,20,0.2)" stroke="none" />
        <rect x="-44" y="-8" width="12" height="30" rx="3" fill="#6E4427" />
        <rect x="32" y="-8" width="12" height="30" rx="3" fill="#6E4427" />
        <rect x="-54" y="-20" width="108" height="18" rx="5" fill="#9E653B" />
      </g>

      {/* Left Plush Terracotta Wingback Armchair + Reading Student (drapes Item 5: Pointed Knit Beanie at 224, 836) */}
      <g transform="translate(318, 922)" stroke={INK} strokeWidth="2.2" strokeLinejoin="round">
        <ellipse cx="0" cy="76" rx="84" ry="18" fill="rgba(43,29,20,0.22)" stroke="none" />
        {/* Wooden chair legs */}
        <rect x="-56" y="48" width="12" height="28" rx="3" fill="#5D3720" />
        <rect x="44" y="48" width="12" height="28" rx="3" fill="#5D3720" />
        {/* High wingback chair silhouette */}
        <path d="M-74,-66 C-74,-96 74,-96 74,-66 L68,54 L-68,54 Z" fill={RUST} />
        <StudentCharacter
          x={4}
          y={-8}
          sweater={OCHRE}
          scarf={SLATE}
          stripe={CREAM}
          hair="#5B3722"
          facing={1}
          prop="book"
        />
        {/* Plush side armrests & seat cushion */}
        <rect x="-82" y="-8" width="28" height="66" rx="12" fill="#C95932" />
        <rect x="54" y="-8" width="28" height="66" rx="12" fill="#C95932" />
        <rect x="-56" y="34" width="112" height="26" rx="8" fill={AMBER} />
      </g>

      {/* Right Plush Slate Armchair + Cozy Student Friend sipping tea */}
      <g transform="translate(908, 916)" stroke={INK} strokeWidth="2.2" strokeLinejoin="round">
        <ellipse cx="0" cy="76" rx="82" ry="18" fill="rgba(43,29,20,0.22)" stroke="none" />
        <rect x="-54" y="48" width="12" height="28" rx="3" fill="#5D3720" />
        <rect x="42" y="48" width="12" height="28" rx="3" fill="#5D3720" />
        <path d="M-70,-62 C-70,-92 70,-92 70,-62 L66,54 L-66,54 Z" fill={SLATE} />
        <StudentCharacter
          x={-4}
          y={-8}
          sweater={RUST}
          scarf={OCHRE}
          stripe={CREAM}
          hair="#3A2519"
          facing={-1}
          prop="mug"
        />
        <rect x="-78" y="-6" width="26" height="64" rx="12" fill="#4D8B9D" />
        <rect x="52" y="-6" width="26" height="64" rx="12" fill="#4D8B9D" />
        <rect x="-54" y="34" width="108" height="26" rx="8" fill="#5B98A9" />
      </g>

      {/* Round Oak Study & Potion Table (supports Item 3: Feather Quill at 645, 902 & Item 11: Monocle at 758, 938) */}
      <g transform="translate(696, 956)" stroke={INK} strokeWidth="2.2" strokeLinejoin="round">
        <ellipse cx="0" cy="78" rx="112" ry="22" fill="rgba(43,29,20,0.24)" stroke="none" />
        {/* Turned pedestal table base */}
        <rect x="-14" y="16" width="28" height="62" fill="#6E4427" />
        <path d="M-54,78 Q0,58 54,78 Z" fill="#7A4C2E" />
        {/* Wide oval oak tabletop */}
        <ellipse cx="0" cy="-6" rx="146" ry="54" fill="#8C5935" />
        <ellipse cx="0" cy="-14" rx="146" ry="52" fill="#B67E4F" />
        {/* Open illuminated parchment spellbook on tabletop */}
        <g transform="translate(18, -14) rotate(8)">
          <path d="M-40,-14 L0,-20 L40,-14 L38,18 L0,12 L-38,18 Z" fill={CREAM} strokeWidth="1.6" />
          <line x1="0" y1="-20" x2="0" y2="12" strokeWidth="1.6" />
          <line x1="-28" y1="-6" x2="-8" y2="-8" stroke={RUST} strokeWidth="1.4" />
          <line x1="-28" y1="2" x2="-8" y2="0" stroke={INK} strokeWidth="1.2" opacity="0.5" />
          <line x1="8" y1="-8" x2="28" y2="-6" stroke={SLATE} strokeWidth="1.4" />
        </g>
        {/* Brass candlestick on left edge of table */}
        <g transform="translate(-96, -24)">
          <ellipse cx="0" cy="8" rx="12" ry="4" fill={OCHRE} />
          <rect x="-5" y="-16" width="10" height="24" rx="2" fill={CREAM} />
          <path className="anim-flicker" d="M0,-28 C4,-22 4,-18 0,-16 C-4,-18 -4,-22 0,-28 Z" fill={OCHRE} stroke={AMBER} strokeWidth="1" />
        </g>
      </g>

      {/* Sleepy Ginger Cat Familiar curled peacefully on the braided rug */}
      <g transform="translate(558, 1084)" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="0" cy="18" rx="42" ry="11" fill="rgba(43,29,20,0.22)" stroke="none" />
        <path
          d="M-36,12 C-38,-10 -20,-24 4,-22 C26,-20 38,-4 36,12 C32,22 14,24 -4,24 C-22,24 -34,20 -36,12 Z"
          fill={AMBER}
        />
        {/* Tabby stripes */}
        <path d="M-10,-20 L-6,-10 M4,-21 L6,-10 M16,-16 L14,-7" stroke={RUST} strokeWidth="3" />
        {/* Head & cute ears */}
        <circle cx="-18" cy="4" r="15" fill={AMBER} />
        <polygon points="-30,-4 -26,-18 -16,-8" fill={AMBER} />
        <polygon points="-12,-8 -4,-18 -4,-2" fill={AMBER} />
        {/* Closed happy eyes & curled tail */}
        <path d="M-25,4 Q-22,7 -19,4 M-14,4 Q-11,7 -8,4" fill="none" strokeWidth="1.6" />
        <path d="M32,12 C22,26 0,26 -10,18" fill="none" stroke={OCHRE} strokeWidth="7" />
        <path d="M32,12 C22,26 0,26 -10,18" fill="none" stroke={INK} strokeWidth="1.8" />
      </g>

      {/* ==================== 7. HIDDEN ITEMS & PHASE 2 INTERACTIVE COVER PROPS ==================== */}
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

      {/* ==================== 8. FLOATING WARM HEARTHLIGHT & STARLIGHT MOTES ==================== */}
      <g pointerEvents="none">
        {[
          { x: 540, y: 660, r: 4, color: OCHRE, delay: '0s' },
          { x: 690, y: 580, r: 3.5, color: '#FFF6D1', delay: '1.8s' },
          { x: 960, y: 380, r: 4, color: OCHRE, delay: '3.1s' },
          { x: 1310, y: 510, r: 3.5, color: '#9BD0DD', delay: '2.4s' },
          { x: 310, y: 420, r: 3.5, color: OCHRE, delay: '4.6s' },
          { x: 840, y: 840, r: 4, color: '#FFF6D1', delay: '1.1s' },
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

      {/* ==================== 9. HINT WHISPER RIPPLES (3 CONCENTRIC #E8A838 RINGS) ==================== */}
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

      {/* ==================== 10. GOLDEN COMPLETION LIGHT WASH ==================== */}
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
