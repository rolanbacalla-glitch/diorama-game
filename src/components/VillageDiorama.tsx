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

interface VillageDioramaProps {
  mode: GameMode;
  collectedIds: Set<ItemId>;
  openedCovers: Set<CoverPropId>;
  highContrastAssist: boolean;
  hintTarget: { x: number; y: number; key: number } | null;
  isCompleted: boolean;
}

/** Reusable fluffy storybook autumn tree canopy */
const AutumnTree: React.FC<{
  x: number;
  y: number;
  scale?: number;
  foliage: string;
  highlight: string;
  swayDelay?: string;
}> = ({ x, y, scale = 1, foliage, highlight, swayDelay = '0s' }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* Ground shadow */}
    <ellipse cx="0" cy="48" rx="44" ry="12" fill="rgba(43,29,20,0.16)" />
    {/* Trunk & branches */}
    <path
      d="M-11,48 C-9,24 -8,8 -10,-12 L10,-12 C8,8 9,24 12,48 C4,51 -4,51 -11,48 Z"
      fill="#7A4C2E"
      stroke={INK}
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path d="M-4,16 L-18,-6 M4,10 L18,-8" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
    {/* Swaying leafy canopy */}
    <g className="anim-sway" style={{ animationDelay: swayDelay }}>
      <path
        d="M-54,-20 C-68,-44 -54,-78 -26,-86 C-16,-110 22,-112 34,-86 C60,-80 70,-46 54,-20 C62,-2 44,18 22,12 C10,22 -14,22 -26,12 C-48,18 -62,-2 -54,-20 Z"
        fill={foliage}
        stroke={INK}
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      {/* Sunlit crown highlight */}
      <path
        d="M-38,-48 C-40,-72 -18,-92 8,-92 C32,-92 48,-72 44,-48 C30,-58 14,-50 0,-60 C-14,-50 -28,-56 -38,-48 Z"
        fill={highlight}
        opacity="0.55"
      />
      {/* Hand-inked inner foliage scalloped tufts */}
      <path
        d="M-32,-26 Q-22,-36 -12,-26 M8,-38 Q18,-48 28,-38 M-16,-62 Q-4,-72 8,-62 M-36,-4 Q-26,-12 -16,-4 M14,-8 Q24,-16 34,-8"
        fill="none"
        stroke={INK}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </g>
  </g>
);

/** Reusable conical pine tree */
const PineTree: React.FC<{ x: number; y: number; scale?: number; tone?: string }> = ({
  x,
  y,
  scale = 1,
  tone = '#586743',
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`} stroke={INK} strokeWidth="1.9" strokeLinejoin="round">
    <rect x="-6" y="18" width="12" height="22" fill="#6D452B" />
    <polygon points="0,-78 -28,-22 28,-22" fill={tone} />
    <polygon points="0,-54 -34,2 34,2" fill={tone} />
    <polygon points="0,-28 -40,24 40,24" fill={tone} />
    <path d="M0,-72 L0,20" stroke={INK} strokeWidth="1.1" opacity="0.28" />
  </g>
);

/** Reusable cozy rounded storybook villager */
const Villager: React.FC<{
  x: number;
  y: number;
  sweater: string;
  hat: string;
  scarf: string;
  facing?: 1 | -1;
  holding?: 'mug' | 'rake' | 'none';
}> = ({ x, y, sweater, hat, scarf, facing = 1, holding = 'none' }) => (
  <g transform={`translate(${x}, ${y}) scale(${facing}, 1)`} stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="0" cy="40" rx="14" ry="4" fill="rgba(43,29,20,0.2)" stroke="none" />
    {/* Boots & trousers */}
    <rect x="-8" y="20" width="6.5" height="17" rx="3" fill="#5C4435" />
    <rect x="1.5" y="20" width="6.5" height="17" rx="3" fill="#5C4435" />
    <ellipse cx="-5" cy="38" rx="5.5" ry="3" fill="#3D291E" />
    <ellipse cx="5" cy="38" rx="5.5" ry="3" fill="#3D291E" />
    {/* Cozy rounded sweater torso */}
    <path d="M-13,-2 C-15,10 -12,23 0,23 C12,23 15,10 13,-2 Z" fill={sweater} />
    {/* Scarf */}
    <path d="M-11,-3 Q0,2 11,-3 L10,3 Q0,7 -10,3 Z" fill={scarf} />
    <path d="M4,2 L8,13 L3,14 L1,3 Z" fill={scarf} />
    {/* Head */}
    <circle cx="0" cy="-12" r="10" fill="#F8DEC3" />
    {/* Knit beanie */}
    <path d="M-10,-14 C-10,-26 10,-26 10,-14 Z" fill={hat} />
    <rect x="-11" y="-17" width="22" height="4.5" rx="2.2" fill={CREAM} />
    <circle cx="0" cy="-26" r="3.4" fill={CREAM} />
    {/* Face */}
    <circle cx="-3.5" cy="-10" r="1.2" fill={INK} stroke="none" />
    <circle cx="3.5" cy="-10" r="1.2" fill={INK} stroke="none" />
    <path d="M-1.5,-7 Q0.5,-5.4 2.5,-7" fill="none" strokeWidth="1.3" />
    {/* Arm & prop */}
    {holding === 'mug' && (
      <g>
        <path d="M8,3 Q16,6 18,3" fill="none" strokeWidth="4.2" stroke={INK} />
        <path d="M8,3 Q16,6 18,3" fill="none" strokeWidth="2.4" stroke={sweater} />
        <rect x="15" y="-2" width="8" height="9" rx="2" fill={CREAM} />
        <path d="M18,-5 Q20,-9 18,-12" fill="none" stroke={CREAM} strokeWidth="1.5" opacity="0.85" />
      </g>
    )}
    {holding === 'rake' && (
      <g>
        <line x1="6" y1="2" x2="26" y2="36" stroke="#7A4C2E" strokeWidth="2.6" />
        <line x1="6" y1="2" x2="26" y2="36" stroke={INK} strokeWidth="1.2" />
        <path d="M19,35 L33,31 M22,35 L25,41 M26,34 L29,40 M30,33 L33,39" stroke={INK} strokeWidth="1.8" />
      </g>
    )}
  </g>
);

/** Adorable storybook bear character sitting in sweater (for Cozy Nook & tea armchairs) */
const CozyBear: React.FC<{
  x: number;
  y: number;
  sweater: string;
  stripe: string;
  fur?: string;
  scale?: number;
}> = ({ x, y, sweater, stripe, fur = '#F5E4CF', scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`} stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    {/* Ears */}
    <circle cx="-8.5" cy="-19" r="4" fill={fur} />
    <circle cx="8.5" cy="-19" r="4" fill={fur} />
    {/* Round bear head */}
    <circle cx="0" cy="-11" r="11" fill={fur} />
    {/* Snout & gentle smile */}
    <ellipse cx="0" cy="-8.5" rx="4.5" ry="3.2" fill={CREAM} stroke="none" />
    <ellipse cx="0" cy="-9.5" rx="2" ry="1.3" fill={INK} stroke="none" />
    <circle cx="-4.2" cy="-12" r="1.2" fill={INK} stroke="none" />
    <circle cx="4.2" cy="-12" r="1.2" fill={INK} stroke="none" />
    <path d="M-2,-7.2 Q0,-5.8 2,-7.2" fill="none" strokeWidth="1.2" />
    {/* Striped knit sweater torso */}
    <path d="M-13,0 C-16,12 -14,24 0,24 C14,24 16,12 13,0 Z" fill={sweater} />
    <path d="M-13,7 L13,7 M-13,14 L13,14" stroke={stripe} strokeWidth="2.6" />
    <path d="M-13,0 C-16,12 -14,24 0,24 C14,24 16,12 13,0 Z" fill="none" />
  </g>
);

export const VillageDiorama: React.FC<VillageDioramaProps> = ({
  mode,
  collectedIds,
  openedCovers,
  highContrastAssist,
  hintTarget,
  isCompleted,
}) => {
  const scene = SCENES_MANIFEST.riverside;
  const activeItems =
    mode === 'phase2'
      ? scene.items
      : scene.items.filter((it) => it.phase === 1);

  const renderHiddenItem = (item: HiddenItemDef) => {
    if (collectedIds.has(item.id)) return null;
    // If covered by a Phase 2 cover prop that hasn't been opened yet, hide it underneath!
    if (item.coverPropId && !openedCovers.has(item.coverPropId)) {
      return null;
    }

    const isWaterItem = item.id === 'paper-boat';

    return (
      <g
        key={item.id}
        transform={`translate(${item.x}, ${item.y})`}
        data-item-id={item.id}
        className="cursor-pointer"
      >
        {/* High-Contrast Assist subtle parchment luminance halo */}
        {highContrastAssist && (
          <g className="anim-assist-halo" pointerEvents="none">
            <circle cx="0" cy="0" r="34" fill={CREAM} opacity="0.58" />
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
        <g
          className={isWaterItem ? 'anim-bob' : undefined}
          transform={`rotate(${item.rotation}) scale(${item.scale})`}
        >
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
        {/* Warm parchment autumn sky */}
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FDF6EC" />
          <stop offset="55%" stopColor="#FBE9CF" />
          <stop offset="100%" stopColor="#F3D5A8" />
        </linearGradient>

        {/* Lakeside slate river */}
        <linearGradient id="riverGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#659EAE" />
          <stop offset="45%" stopColor={SLATE} />
          <stop offset="100%" stopColor="#2F6676" />
        </linearGradient>

        {/* Sunlit autumn ground meadow */}
        <linearGradient id="meadowGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E9C27B" />
          <stop offset="50%" stopColor="#D7A155" />
          <stop offset="100%" stopColor="#BD823C" />
        </linearGradient>

        {/* Terracotta roof shingle pattern */}
        <pattern id="shinglePattern" width="22" height="14" patternUnits="userSpaceOnUse">
          <rect width="22" height="14" fill="#C65A2B" />
          <path d="M0,7 Q5.5,12 11,7 Q16.5,12 22,7" fill="none" stroke={INK} strokeWidth="1.2" opacity="0.55" />
          <path d="M-11,14 Q-5.5,19 0,14 M0,14 Q5.5,19 11,14 M11,14 Q16.5,19 22,14" fill="none" stroke={INK} strokeWidth="1.2" opacity="0.55" />
        </pattern>

        {/* Brick towpath running-bond pattern */}
        <pattern id="brickPattern" width="32" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(14)">
          <rect width="32" height="16" fill="#C96B3B" />
          <rect x="0" y="0" width="16" height="8" fill="#D57845" stroke={INK} strokeWidth="1.1" opacity="0.7" />
          <rect x="16" y="0" width="16" height="8" fill="#BE5E30" stroke={INK} strokeWidth="1.1" opacity="0.7" />
          <rect x="8" y="8" width="16" height="8" fill="#CE6D3C" stroke={INK} strokeWidth="1.1" opacity="0.7" />
          <rect x="-8" y="8" width="16" height="8" fill="#B9582C" stroke={INK} strokeWidth="1.1" opacity="0.7" />
          <rect x="24" y="8" width="16" height="8" fill="#B9582C" stroke={INK} strokeWidth="1.1" opacity="0.7" />
        </pattern>

        {/* Golden hour completion sunbeam */}
        <radialGradient id="goldenHourWash" cx="50%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#FFE69A" stopOpacity="0.45" />
          <stop offset="55%" stopColor={OCHRE} stopOpacity="0.22" />
          <stop offset="100%" stopColor={AMBER} stopOpacity="0.06" />
        </radialGradient>
      </defs>

      {/* ==================== 1. SKY & DISTANT VALLEY ==================== */}
      <rect x="0" y="0" width="1600" height="420" fill="url(#skyGrad)" />

      {/* Soft storybook clouds */}
      <g fill="#FFFDF8" opacity="0.78" stroke="#E8CEAA" strokeWidth="1.5">
        <path d="M90,98 Q120,62 170,74 Q205,46 258,68 Q298,66 312,98 Z" />
        <path d="M1040,86 Q1075,54 1130,66 Q1172,40 1230,64 Q1278,60 1298,88 Z" />
        <path d="M590,115 Q620,94 662,102 Q695,86 732,115 Z" opacity="0.65" />
      </g>

      {/* Distant rolling golden hills */}
      <path d="M0,255 Q240,175 520,225 Q820,160 1120,215 Q1380,165 1600,225 L1600,420 L0,420 Z" fill="#E9C78A" stroke={INK} strokeWidth="1.2" strokeOpacity="0.3" />
      <path d="M0,295 Q320,220 660,265 Q960,210 1280,265 Q1480,235 1600,275 L1600,480 L0,480 Z" fill="#DFB06A" stroke={INK} strokeWidth="1.3" strokeOpacity="0.35" />

      {/* Faraway storybook valley village silhouettes */}
      <g opacity="0.72" stroke={INK} strokeWidth="1.2" strokeLinejoin="round">
        {/* Distant cottage 1 */}
        <g transform="translate(715, 226)">
          <rect x="-26" y="0" width="52" height="34" fill="#F2DEC0" />
          <polygon points="-30,0 0,-26 30,0" fill="#CE7947" />
          <rect x="-6" y="14" width="12" height="20" fill="#8C5B3A" />
          <rect x="-20" y="8" width="9" height="9" fill="#F9DB8E" />
        </g>
        {/* Distant cottage 2 */}
        <g transform="translate(885, 212)">
          <rect x="-32" y="0" width="64" height="38" fill="#F4E2C6" />
          <polygon points="-36,0 0,-28 36,0" fill="#C46B3B" />
          <rect x="-20" y="10" width="12" height="12" fill="#F9DB8E" />
          <rect x="8" y="10" width="12" height="12" fill="#F9DB8E" />
        </g>
        {/* Distant cottage 3 */}
        <g transform="translate(970, 232)">
          <rect x="-22" y="0" width="44" height="28" fill="#F2DEC0" />
          <polygon points="-26,0 0,-20 26,0" fill="#CE7947" />
        </g>
      </g>

      {/* ==================== 2. GROUND LANDMASS & WINDING RIVER ==================== */}
      {/* Base warm autumn ground */}
      <rect x="0" y="295" width="1600" height="905" fill="url(#meadowGrad)" />

      {/* Winding Lakeside-Slate River (#3E7B8C) */}
      <path
        d="M785,295
           C820,335 890,375 945,425
           C980,455 920,490 830,520
           C690,565 440,580 240,650
           C100,700 0,760 0,780
           L0,980
           C160,990 360,1045 550,1115
           C690,1165 810,1200 940,1200
           L1600,1200
           L1600,1025
           C1380,990 1160,925 995,865
           C840,810 640,785 565,735
           C520,705 565,645 695,595
           C825,545 1030,485 1035,420
           C1040,365 940,325 845,295 Z"
        fill="url(#riverGrad)"
        stroke={INK}
        strokeWidth="2.4"
      />

      {/* Lighter slate river depth sheen */}
      <path
        d="M815,320 C910,365 980,405 970,435 C950,485 730,545 560,595 C380,648 160,715 30,805 C140,885 380,955 620,1045 C840,1125 1120,1165 1480,1145"
        fill="none"
        stroke="#7BB2C0"
        strokeWidth="26"
        strokeLinecap="round"
        opacity="0.22"
      />

      {/* Animated water ripples along the river */}
      <g stroke={CREAM} strokeWidth="2.1" strokeLinecap="round" fill="none" opacity="0.6">
        <path className="anim-ripple" d="M125,745 Q155,739 185,745" style={{ animationDelay: '0s' }} />
        <path className="anim-ripple" d="M290,695 Q325,689 360,695" style={{ animationDelay: '0.8s' }} />
        <path className="anim-ripple" d="M190,885 Q230,879 270,885" style={{ animationDelay: '1.6s' }} />
        <path className="anim-ripple" d="M465,830 Q505,824 545,830" style={{ animationDelay: '2.1s' }} />
        <path className="anim-ripple" d="M740,1095 Q785,1089 830,1095" style={{ animationDelay: '1.1s' }} />
        <path className="anim-ripple" d="M1140,1055 Q1190,1048 1240,1055" style={{ animationDelay: '2.6s' }} />
        <path className="anim-ripple" d="M1340,1125 Q1385,1119 1430,1125" style={{ animationDelay: '0.4s' }} />
        <path className="anim-ripple" d="M760,520 Q795,515 825,520" style={{ animationDelay: '1.9s' }} />
      </g>

      {/* Riverbank stone edges & mossy pebbles */}
      <g stroke={INK} strokeWidth="1.8" fill="#A59D90">
        <ellipse cx="485" cy="778" rx="22" ry="12" />
        <ellipse cx="512" cy="788" rx="14" ry="8" fill="#C0B7A8" />
        <ellipse cx="1220" cy="1008" rx="26" ry="14" />
        <ellipse cx="1256" cy="1024" rx="17" ry="9" fill="#C0B7A8" />
        <ellipse cx="378" cy="596" rx="16" ry="8" />
      </g>

      {/* ==================== 3. UPPER VILLAGE BANK & HALF-TIMBERED COTTAGES ==================== */}
      {/* Background woodland behind cottages */}
      <PineTree x={115} y={240} scale={1.25} tone="#536340" />
      <PineTree x={210} y={230} scale={0.95} tone="#65744B" />
      <AutumnTree x={42} y={295} scale={1.1} foliage={AMBER} highlight={OCHRE} swayDelay="0.3s" />
      <AutumnTree x={320} y={225} scale={0.85} foliage={OCHRE} highlight="#FCE09B" swayDelay="1.2s" />
      <AutumnTree x={640} y={255} scale={0.78} foliage={RUST} highlight={AMBER} swayDelay="2.0s" />
      <PineTree x={1445} y={250} scale={1.25} tone="#536340" />
      <PineTree x={1540} y={295} scale={1.15} tone="#4B5939" />
      <AutumnTree x={1255} y={245} scale={0.95} foliage={OCHRE} highlight="#FCE09B" swayDelay="0.6s" />

      {/* Cobblestone village lane in front of upper-left cottages */}
      <path
        d="M170,490 C310,475 510,455 760,445 L790,485 C540,510 340,535 160,555 Z"
        fill="#D7B184"
        stroke={INK}
        strokeWidth="1.6"
        opacity="0.88"
      />

      {/* Cottage Cluster Left (Half-Timbered British Storybook Cottages) */}
      <g transform="translate(210, 290)" stroke={INK} strokeWidth="2" strokeLinejoin="round">
        {/* Chimney + animated smoke */}
        <g className="anim-smoke" style={{ animationDelay: '0s' }}>
          <path d="M58,-64 C52,-82 68,-92 64,-110 C74,-102 80,-86 72,-66 Z" fill="#FFFDF8" stroke="none" opacity="0.62" />
        </g>
        <g className="anim-smoke" style={{ animationDelay: '2.7s' }}>
          <path d="M62,-62 C58,-76 74,-86 70,-104 C78,-96 84,-82 76,-64 Z" fill="#FFFDF8" stroke="none" opacity="0.52" />
        </g>
        <rect x="44" y="-58" width="28" height="72" fill="#BFA892" />
        <rect x="40" y="-64" width="36" height="9" rx="2" fill="#9E8975" />

        {/* Left smaller stone annex */}
        <rect x="-15" y="75" width="128" height="92" fill="#E6D2B5" />
        <polygon points="-28,78 52,18 124,78" fill="url(#shinglePattern)" />
        {/* Annex mullioned window */}
        <rect x="35" y="102" width="38" height="32" rx="2" fill="#FBE29D" />
        <line x1="54" y1="102" x2="54" y2="134" />
        <line x1="35" y1="118" x2="73" y2="118" />

        {/* Main tall half-timbered gable cottage */}
        <rect x="112" y="34" width="166" height="140" fill={CREAM} />
        <polygon points="100,40 195,-35 292,40" fill="url(#shinglePattern)" />
        {/* Timber framing beams */}
        <line x1="112" y1="98" x2="278" y2="98" stroke="#6E4427" strokeWidth="5.5" />
        <line x1="158" y1="34" x2="158" y2="174" stroke="#6E4427" strokeWidth="5" />
        <line x1="232" y1="34" x2="232" y2="174" stroke="#6E4427" strokeWidth="5" />
        <line x1="112" y1="98" x2="158" y2="40" stroke="#6E4427" strokeWidth="4" />
        <line x1="278" y1="98" x2="232" y2="40" stroke="#6E4427" strokeWidth="4" />
        {/* Glowing upper windows */}
        <rect x="174" y="50" width="42" height="34" rx="2" fill="#FCE29C" />
        <line x1="195" y1="50" x2="195" y2="84" />
        <line x1="174" y1="67" x2="216" y2="67" />
        {/* Arched oak door */}
        <path d="M174,174 L174,126 C174,112 216,112 216,126 L216,174 Z" fill="#8C532E" />
        <circle cx="206" cy="148" r="2.6" fill={OCHRE} />

        {/* Right cottage wing & Market Stall with striped awning */}
        <rect x="278" y="58" width="136" height="114" fill="#F5E5CC" />
        <polygon points="268,62 346,0 426,62" fill="url(#shinglePattern)" />
        {/* Market awning */}
        <path d="M298,118 L434,118 L444,142 L290,142 Z" fill={OCHRE} />
        <path d="M318,118 L314,142 M344,118 L342,142 M370,118 L370,142 M396,118 L398,142 M420,118 L424,142" stroke={RUST} strokeWidth="7" />
        <path d="M298,118 L434,118 L444,142 L290,142 Z" fill="none" />
        {/* Crates of autumn produce */}
        <rect x="306" y="148" width="46" height="24" rx="2" fill="#A66B3B" />
        <circle cx="318" cy="147" r="6" fill={AMBER} />
        <circle cx="330" cy="146" r="6.5" fill={RUST} />
        <circle cx="342" cy="147" r="6" fill={OCHRE} />
      </g>

      {/* Villagers raking leaves in front of the cottages */}
      <Villager x={285} y={482} sweater="#708057" hat={RUST} scarf={OCHRE} facing={1} holding="rake" />
      <Villager x={392} y={472} sweater={AMBER} hat={SLATE} scarf={CREAM} facing={-1} holding="rake" />
      {/* Small decorative leaf pile by raking villagers */}
      <path d="M325,516 Q350,496 382,516 Z" fill={AMBER} stroke={INK} strokeWidth="1.6" />

      {/* Arched Timber Footbridge across upper river bend */}
      <g transform="translate(812, 476)" stroke={INK} strokeWidth="2" strokeLinejoin="round">
        {/* Bridge arch shadow in water */}
        <path d="M-76,18 Q0,-6 76,18 L76,34 Q0,10 -76,34 Z" fill="#2A5360" opacity="0.4" stroke="none" />
        {/* Timber deck */}
        <path d="M-78,10 Q0,-18 78,10 L74,26 Q0,-2 -74,26 Z" fill="#9E653B" />
        {/* Plank joints */}
        <line x1="-50" y1="2" x2="-48" y2="17" strokeWidth="1.4" />
        <line x1="-22" y1="-4" x2="-21" y2="11" strokeWidth="1.4" />
        <line x1="8" y1="-4" x2="8" y2="11" strokeWidth="1.4" />
        <line x1="38" y1="0" x2="36" y2="15" strokeWidth="1.4" />
        {/* Handrails & posts */}
        <path d="M-74,-8 Q0,-34 74,-8" fill="none" stroke="#7A4C2E" strokeWidth="4.5" />
        <path d="M-74,-8 Q0,-34 74,-8" fill="none" stroke={INK} strokeWidth="1.6" />
        <line x1="-66" y1="-6" x2="-66" y2="14" strokeWidth="3.5" />
        <line x1="0" y1="-21" x2="0" y2="-2" strokeWidth="3.5" />
        <line x1="66" y1="-6" x2="66" y2="14" strokeWidth="3.5" />
      </g>

      {/* Upper-Right Half-Timbered Manor Cottage */}
      <g transform="translate(1095, 295)" stroke={INK} strokeWidth="2" strokeLinejoin="round">
        {/* Chimney + smoke */}
        <g className="anim-smoke" style={{ animationDelay: '1.2s' }}>
          <path d="M214,-56 C210,-78 228,-88 222,-108 C234,-98 238,-80 228,-58 Z" fill="#FFFDF8" stroke="none" opacity="0.6" />
        </g>
        <rect x="200" y="-48" width="32" height="78" fill="#BFA892" />
        <rect x="195" y="-54" width="42" height="9" rx="2" fill="#9E8975" />

        {/* Side wing */}
        <rect x="120" y="34" width="150" height="125" fill="#E9D6B9" />
        <polygon points="108,38 205,-34 285,38" fill="url(#shinglePattern)" />

        {/* Front gable facade */}
        <rect x="0" y="42" width="144" height="122" fill={CREAM} />
        <polygon points="-14,46 72,-28 158,46" fill="url(#shinglePattern)" />
        {/* Half-timber beams */}
        <line x1="0" y1="98" x2="144" y2="98" stroke="#6E4427" strokeWidth="5.5" />
        <line x1="48" y1="42" x2="48" y2="164" stroke="#6E4427" strokeWidth="5" />
        <line x1="96" y1="42" x2="96" y2="164" stroke="#6E4427" strokeWidth="5" />
        <line x1="0" y1="98" x2="48" y2="44" stroke="#6E4427" strokeWidth="4" />
        <line x1="144" y1="98" x2="96" y2="44" stroke="#6E4427" strokeWidth="4" />
        {/* Warm windows & door */}
        <rect x="54" y="54" width="36" height="32" rx="2" fill="#FCE29C" />
        <line x1="72" y1="54" x2="72" y2="86" />
        <line x1="54" y1="70" x2="90" y2="70" />
        <rect x="56" y="114" width="32" height="50" rx="2" fill="#8C532E" />
      </g>

      {/* Autumn bushes & trees behind Cozy Nook */}
      <AutumnTree x={102} y={465} scale={1.32} foliage={AMBER} highlight={OCHRE} swayDelay="0.5s" />
      <AutumnTree x={968} y={485} scale={0.95} foliage={OCHRE} highlight="#FFE39F" swayDelay="1.8s" />
      <AutumnTree x={1480} y={545} scale={1.48} foliage={OCHRE} highlight="#FFF0B8" swayDelay="0.9s" />

      {/* Decorative roadside pumpkins along left bank */}
      <g stroke={INK} strokeWidth="1.8">
        <ellipse cx="298" cy="596" rx="21" ry="16" fill={AMBER} />
        <ellipse cx="298" cy="596" rx="10" ry="16" fill="#E37C2E" />
        <path d="M298,580 L300,572" stroke="#536340" strokeWidth="3.5" strokeLinecap="round" />

        <ellipse cx="142" cy="612" rx="15" ry="11" fill={OCHRE} />
        <path d="M142,601 L143,595" stroke="#536340" strokeWidth="2.8" strokeLinecap="round" />
      </g>

      {/* ==================== 4. MIDDLE PENINSULA, UPPER JETTY & COZY NOOK ==================== */}
      {/* Courtyard gravel/parchment plaza */}
      <path
        d="M650,625 C740,565 1130,570 1295,695 C1320,760 1190,825 990,825 C800,825 680,770 650,625 Z"
        fill="#F5E7D2"
        stroke="#C59D6E"
        strokeWidth="2"
      />

      {/* Upper Timber Jetty (Mid-Left projecting into river) */}
      <g stroke={INK} strokeWidth="2" strokeLinejoin="round">
        {/* Jetty pilings & water reflections */}
        <rect x="334" y="700" width="16" height="72" rx="3" fill="#784B2E" />
        <rect x="444" y="704" width="16" height="68" rx="3" fill="#784B2E" />
        <rect x="556" y="704" width="16" height="64" rx="3" fill="#784B2E" />
        <rect x="652" y="700" width="16" height="58" rx="3" fill="#784B2E" />
        {/* Water rings around posts */}
        <ellipse cx="342" cy="768" rx="14" ry="4" fill="none" stroke={CREAM} strokeWidth="1.5" opacity="0.65" />
        <ellipse cx="452" cy="768" rx="14" ry="4" fill="none" stroke={CREAM} strokeWidth="1.5" opacity="0.65" />
        {/* Timber deck planks */}
        <polygon points="318,718 352,656 688,656 668,718" fill="#A87449" />
        <polygon points="318,718 668,718 668,730 318,730" fill="#825331" />
        {/* Plank divisions */}
        {[385, 428, 472, 516, 560, 604, 646].map((px) => (
          <line key={px} x1={px} y1={656} x2={px - 18} y2={718} stroke={INK} strokeWidth="1.4" opacity="0.7" />
        ))}
        {/* Corner mooring posts rising above deck */}
        <rect x="330" y="684" width="16" height="36" rx="3" fill="#8E5A35" />
        <rect x="364" y="636" width="15" height="30" rx="3" fill="#8E5A35" />
      </g>

      {/* Two cozy friends clinking warm mugs on the Upper Jetty */}
      <Villager x={436} y={644} sweater={OCHRE} hat={RUST} scarf={SLATE} facing={1} holding="mug" />
      <Villager x={516} y={646} sweater={SLATE} hat={AMBER} scarf={RUST} facing={-1} holding="mug" />

      {/* Decorative bushes & autumn leaf pile on upper peninsula path (around Leaf-Pile Kid) */}
      <g stroke={INK} strokeWidth="1.8" strokeLinejoin="round">
        <path d="M620,636 C618,608 652,592 680,608 C702,592 732,612 722,638 Z" fill={AMBER} />
        <path d="M558,766 C562,732 608,716 644,734 C676,718 712,742 702,776 C654,792 590,790 558,766 Z" fill={RUST} />
        <path d="M640,782 C650,746 704,728 746,752 C778,738 818,766 802,802 C746,818 672,812 640,782 Z" fill={OCHRE} />
        {/* Leaf pile base under Leaf-Pile Kid */}
        <path d="M716,642 C724,616 752,608 776,616 C804,610 832,626 838,648 C802,662 742,660 716,642 Z" fill={AMBER} />
      </g>
      <Villager x={838} y={596} sweater={SLATE} hat={OCHRE} scarf={RUST} facing={-1} holding="rake" />

      {/* "The Cozy Nook" Riverside Timber Cafe Stall */}
      <g transform="translate(925, 495)" stroke={INK} strokeWidth="2.1" strokeLinejoin="round">
        {/* Cafe cast shadow */}
        <polygon points="10,218 296,242 332,208 265,172" fill="rgba(43,29,20,0.16)" stroke="none" />

        {/* Hanging wooden Acorn Sign on left wrought-iron bracket */}
        <path d="M-42,30 L0,30 M-32,30 L-32,42 M-10,30 L-10,42" fill="none" strokeWidth="2.4" />
        <rect x="-46" y="42" width="44" height="46" rx="7" fill="#D5A167" />
        <rect x="-41" y="47" width="34" height="36" rx="4" fill="#F4DFBE" strokeWidth="1.3" />
        {/* Mini acorn emblem on hanging sign */}
        <path d="M-31,64 C-31,74 -24,78 -24,78 C-24,78 -17,74 -17,64 Z" fill={AMBER} strokeWidth="1.4" />
        <path d="M-33,64 C-33,57 -15,57 -15,64 Z" fill="#6F4428" strokeWidth="1.4" />

        {/* Main timber stall cabin */}
        <polygon points="0,12 248,40 248,224 0,192" fill="#8C5B38" />
        {/* Side right timber wall (perspective) */}
        <polygon points="248,40 318,12 318,188 248,224" fill="#73482B" />
        {/* Vertical plank grain */}
        {[34, 68, 102, 136, 170, 204].map((lx) => (
          <line key={lx} x1={lx} y1={16 + lx * 0.11} x2={lx} y2={195 + lx * 0.11} stroke={INK} strokeWidth="1.2" opacity="0.4" />
        ))}
        {/* Sloped shingled roof */}
        <polygon points="-14,14 256,44 330,12 68,-14" fill="#6D4327" />

        {/* Side mullioned window */}
        <polygon points="266,84 304,68 304,132 266,148" fill="#FCE29C" />
        <line x1="285" y1="76" x2="285" y2="140" />
        <line x1="266" y1="116" x2="304" y2="100" />

        {/* Cream signboard: "The Cozy Nook" */}
        <polygon points="26,34 222,56 222,94 26,72" fill={CREAM} />
        <text
          x="124"
          y="71"
          textAnchor="middle"
          transform="rotate(6.3 124 71)"
          fill={INK}
          stroke="none"
          fontFamily="Fraunces, Georgia, serif"
          fontWeight="700"
          fontSize="24"
        >
          The Cozy Nook
        </text>

        {/* Warm glowing counter opening */}
        <polygon points="22,86 226,109 226,178 22,155" fill="#5D3A21" />
        {/* Two friendly bear baristas inside the cafe */}
        <CozyBear x={86} y={138} sweater={RUST} stripe={OCHRE} scale={0.85} />
        <CozyBear x={162} y={146} sweater={SLATE} stripe={CREAM} scale={0.85} />

        {/* Scalloped Terracotta & Cream striped awning */}
        <polygon points="18,82 232,106 218,136 8,112" fill={AMBER} />
        {[46, 82, 118, 154, 190].map((ax, i) => (
          <polygon
            key={ax}
            points={`${ax},${85 + i * 4} ${ax + 18},${87 + i * 4} ${ax + 10},${117 + i * 4} ${ax - 8},${115 + i * 4}`}
            fill={CREAM}
            stroke={INK}
            strokeWidth="1.4"
          />
        ))}
        {/* Counter ledge */}
        <polygon points="14,154 234,179 234,191 14,166" fill="#C48C56" />
      </g>

      {/* Wooden Oak Barrel beside Cozy Nook (supports Item 3: Glowing Candle Jar at 1228, 672) */}
      <g transform="translate(1228, 718)" stroke={INK} strokeWidth="2" strokeLinejoin="round">
        <ellipse cx="0" cy="24" rx="26" ry="7" fill="rgba(43,29,20,0.22)" stroke="none" />
        <path d="M-22,-22 C-28,-6 -28,10 -20,24 L20,24 C28,10 28,-6 22,-22 Z" fill="#9A6038" />
        {/* Iron barrel hoops */}
        <path d="M-25,-8 Q0,-2 25,-8" fill="none" stroke="#473A32" strokeWidth="4" />
        <path d="M-24,10 Q0,16 24,10" fill="none" stroke="#473A32" strokeWidth="4" />
        {/* Barrel top */}
        <ellipse cx="0" cy="-22" rx="22" ry="7" fill="#B57A4B" />
      </g>

      {/* Courtyard Cream Fringed Woven Rug & Cozy Tea Armchairs */}
      <g stroke={INK} strokeWidth="1.9" strokeLinejoin="round">
        {/* Fringed rug */}
        <polygon points="782,748 925,684 1142,746 1004,812" fill={CREAM} />
        <polygon points="798,748 925,692 1126,746 1004,804" fill="none" stroke={RUST} strokeWidth="1.4" strokeDasharray="5 4" />
        {/* Left terracotta armchair + bear friend */}
        <g transform="translate(888, 716)">
          <rect x="-36" y="-26" width="72" height="58" rx="14" fill={RUST} />
          <CozyBear x={0} y={-8} sweater={AMBER} stripe={OCHRE} scale={1} />
          <rect x="-42" y="-4" width="18" height="38" rx="8" fill="#C95932" />
          <rect x="24" y="-4" width="18" height="38" rx="8" fill="#C95932" />
          <rect x="-26" y="16" width="52" height="20" rx="6" fill={AMBER} />
        </g>
        {/* Right terracotta armchair + bear friend */}
        <g transform="translate(1058, 738)">
          <rect x="-36" y="-26" width="72" height="58" rx="14" fill={RUST} />
          <CozyBear x={0} y={-8} sweater={SLATE} stripe={CREAM} scale={1} />
          <rect x="-42" y="-4" width="18" height="38" rx="8" fill="#C95932" />
          <rect x="24" y="-4" width="18" height="38" rx="8" fill="#C95932" />
          <rect x="-26" y="16" width="52" height="20" rx="6" fill={AMBER} />
        </g>
        {/* Small round wooden tea table between armchairs (supports Item 11: Honey Pot at 974, 736) */}
        <g transform="translate(972, 756)">
          <ellipse cx="0" cy="22" rx="22" ry="6" fill="rgba(43,29,20,0.2)" stroke="none" />
          <rect x="-4" y="-2" width="8" height="24" fill="#7A4C2E" />
          <ellipse cx="0" cy="22" rx="14" ry="4.5" fill="#8C5835" />
          <ellipse cx="0" cy="-4" rx="34" ry="13" fill="#B98050" />
          {/* Tiny teacup beside honey pot */}
          <rect x="-22" y="-12" width="10" height="8" rx="2" fill={CREAM} strokeWidth="1.4" />
        </g>
      </g>

      {/* ==================== 5. BRICK TOWPATH & CYCLIST ==================== */}
      {/* Terracotta Brick Towpath curving toward bottom right */}
      <path
        d="M950,835 C1065,785 1235,805 1600,910 L1600,1012 C1245,912 1085,875 942,882 Z"
        fill="url(#brickPattern)"
        stroke={INK}
        strokeWidth="2.2"
      />
      {/* Stone curb lining the brick path */}
      <path
        d="M950,835 C1065,785 1235,805 1600,910"
        fill="none"
        stroke="#E4C8A3"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M950,835 C1065,785 1235,805 1600,910"
        fill="none"
        stroke={INK}
        strokeWidth="1.8"
      />

      {/* Cheerful Villager riding a Vintage Bicycle along the brick towpath */}
      <g transform="translate(1278, 818)" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="0" cy="48" rx="54" ry="10" fill="rgba(43,29,20,0.2)" stroke="none" />
        {/* Back & Front wheels */}
        <circle cx="-38" cy="28" r="24" fill="none" stroke={INK} strokeWidth="3.2" />
        <circle cx="-38" cy="28" r="20" fill="none" stroke="#C59862" strokeWidth="1.6" />
        <circle cx="42" cy="36" r="24" fill="none" stroke={INK} strokeWidth="3.2" />
        <circle cx="42" cy="36" r="20" fill="none" stroke="#C59862" strokeWidth="1.6" />
        {/* Spokes */}
        <path d="M-38,4 L-38,52 M-62,28 L-14,28 M42,12 L42,60 M18,36 L66,36" strokeWidth="1" opacity="0.55" />
        {/* Bicycle frame */}
        <path d="M-38,28 L-8,28 L24,-4 L42,36 M-8,28 L-18,-2 L24,-4" fill="none" stroke={RUST} strokeWidth="3.6" />
        {/* Rear wicker basket */}
        <rect x="-56" y="-2" width="28" height="20" rx="3" fill="#C99457" />
        {/* Handlebars */}
        <path d="M24,-4 L20,-18 L34,-20" fill="none" strokeWidth="2.8" />
        {/* Cyclist */}
        <Villager x={-6} y={-2} sweater="#C78A4F" hat={RUST} scarf={AMBER} facing={1} holding="none" />
      </g>

      {/* Autumn bushes & pumpkins along lower right bank */}
      <g stroke={INK} strokeWidth="1.9" strokeLinejoin="round">
        <path d="M982,882 C986,842 1034,826 1068,846 C1102,836 1126,866 1112,894 C1064,910 1004,904 982,882 Z" fill={AMBER} />
        <path d="M1370,1012 C1376,974 1428,948 1478,966 C1526,950 1574,982 1564,1022 C1496,1044 1410,1036 1370,1012 Z" fill={SLATE} />
        <ellipse cx="1352" cy="992" rx="24" ry="18" fill={AMBER} />
        <ellipse cx="1352" cy="992" rx="11" ry="18" fill={OCHRE} />
        <path d="M1352,974 L1354,966" stroke="#536340" strokeWidth="3.5" strokeLinecap="round" />
      </g>

      {/* ==================== 6. LOWER JETTY, ROWING BOAT & PUMPKIN BOAT ==================== */}
      {/* Lower Timber Jetty (angled perspective) */}
      <g stroke={INK} strokeWidth="2.1" strokeLinejoin="round">
        {/* Pilings extending into slate river */}
        <rect x="616" y="886" width="18" height="72" rx="4" fill="#7A4C2E" />
        <rect x="758" y="924" width="19" height="84" rx="4" fill="#7A4C2E" />
        <rect x="944" y="862" width="18" height="66" rx="4" fill="#7A4C2E" />
        {/* Water ripple rings around jetty posts */}
        <ellipse cx="767" cy="1006" rx="18" ry="5" fill="none" stroke={CREAM} strokeWidth="1.6" opacity="0.65" />
        {/* Jetty plank deck */}
        <polygon points="612,898 818,828 972,872 768,948" fill="#A9744A" />
        <polygon points="612,898 768,948 768,962 612,912" fill="#815230" />
        {/* Plank seams */}
        {[0.16, 0.32, 0.48, 0.64, 0.8].map((t) => {
          const x1 = 612 + (818 - 612) * t;
          const y1 = 898 + (828 - 898) * t;
          const x2 = 768 + (972 - 768) * t;
          const y2 = 948 + (872 - 948) * t;
          return <line key={t} x1={x1} y1={y1} x2={x2} y2={y2} stroke={INK} strokeWidth="1.5" opacity="0.68" />;
        })}
        {/* Mooring bollard posts rising above deck */}
        <rect x="614" y="868" width="17" height="36" rx="3.5" fill="#8F5C38" />
        <rect x="758" y="914" width="19" height="40" rx="4" fill="#8F5C38" />
        <rect x="944" y="844" width="17" height="34" rx="3.5" fill="#8F5C38" />
      </g>

      {/* Wooden Rowing Boat floating beside Lower Jetty */}
      <g className="anim-bob" style={{ animationDelay: '0.4s' }} stroke={INK} strokeWidth="2.2" strokeLinejoin="round">
        {/* Water reflection */}
        <ellipse cx="562" cy="1028" rx="196" ry="30" fill="#2A5360" opacity="0.32" stroke="none" />
        {/* Outer hull */}
        <path
          d="M358,942 C432,906 604,918 764,986 C754,1026 724,1046 664,1048 C544,1048 416,1012 370,968 Z"
          fill="#9E653C"
        />
        {/* Inner boat deck */}
        <path
          d="M380,946 C446,918 594,930 738,988 C680,1012 490,992 380,946 Z"
          fill="#784A2C"
        />
        {/* Wooden benches (thwarts) */}
        <polygon points="444,938 486,936 472,968 430,964" fill="#B57B4D" />
        <polygon points="546,948 590,952 574,986 530,980" fill="#B57B4D" />
        <polygon points="642,968 682,974 668,1000 628,992" fill="#B57B4D" />
        {/* Clinker hull plank stripes */}
        <path d="M376,974 C478,1016 588,1034 720,1032" fill="none" strokeWidth="1.5" opacity="0.65" />
        {/* Wooden oar resting across gunwale */}
        <line x1="566" y1="988" x2="478" y2="1054" stroke="#B67C4D" strokeWidth="5.5" strokeLinecap="round" />
        <line x1="566" y1="988" x2="478" y2="1054" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        <path d="M484,1048 L452,1068 C448,1072 454,1080 462,1076 L494,1054 Z" fill="#C68E5C" />
      </g>

      {/* Mooring Rope linking Lower Jetty piling to Pumpkin Boat */}
      <path d="M774,946 Q818,988 836,1022" fill="none" stroke="#D9BA8C" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M774,946 Q818,988 836,1022" fill="none" stroke={INK} strokeWidth="1.4" strokeDasharray="4 4" />

      {/* Whimsical Pumpkin-Shaped Boat */}
      <g className="anim-bob" style={{ animationDelay: '1.3s' }} transform="translate(944, 1054)" stroke={INK} strokeWidth="2.1" strokeLinejoin="round">
        {/* Water ripple halo */}
        <ellipse cx="0" cy="42" rx="112" ry="20" fill="none" stroke={CREAM} strokeWidth="1.8" opacity="0.6" />
        {/* Curved orange boat shell */}
        <path d="M-104,-20 C-72,18 68,26 106,-14 C104,30 62,48 -6,46 C-68,44 -106,18 -104,-20 Z" fill={AMBER} />
        <path d="M-92,-16 C-60,12 58,18 94,-12 C62,8 -54,6 -92,-16 Z" fill="#B14E1E" />
        {/* Giant smiling carved autumn pumpkin nestled inside */}
        <ellipse cx="0" cy="-6" rx="68" ry="44" fill="#EA8129" />
        <ellipse cx="0" cy="-6" rx="42" ry="45" fill="#F29433" />
        <ellipse cx="0" cy="-6" rx="18" ry="45" fill="#F7A742" />
        {/* Curly vine stem */}
        <path d="M-4,-48 C-2,-64 12,-66 16,-56 C10,-56 6,-52 6,-46 Z" fill="#5C6C44" />
        {/* Cheerful carved eyes & grin */}
        <polygon points="-24,-12 -10,-22 -8,-6" fill="#4A2512" />
        <polygon points="24,-12 10,-22 8,-6" fill="#4A2512" />
        <path d="M-26,4 Q0,26 28,4 Q12,12 4,10 L0,16 L-6,10 Q-16,12 -26,4 Z" fill="#4A2512" />
        {/* Tiny side paddle */}
        <line x1="-18" y1="22" x2="-38" y2="54" stroke="#B67C4D" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="-18" y1="22" x2="-38" y2="54" stroke={INK} strokeWidth="1.5" strokeLinecap="round" />
      </g>

      {/* ==================== 7. FOREGROUND BOTTOM-LEFT WOODLAND BANK ==================== */}
      <path
        d="M0,890 C130,908 260,965 360,1045 C440,1105 510,1160 595,1200 L0,1200 Z"
        fill="#CE9446"
        stroke={INK}
        strokeWidth="2.2"
      />

      {/* Foreground Autumn Maple Tree on Bottom Left */}
      <AutumnTree x={74} y={1045} scale={1.72} foliage={AMBER} highlight={OCHRE} swayDelay="0.2s" />

      {/* Spotted Woodland Mushrooms on Bottom-Left Bank (near Item 12: Garden Snail at 296, 1118) */}
      <g stroke={INK} strokeWidth="2" strokeLinejoin="round">
        {/* Mushroom 1 */}
        <g transform="translate(154, 1106)">
          <rect x="-8" y="-2" width="16" height="28" rx="6" fill={CREAM} />
          <path d="M-26,0 C-26,-24 26,-24 26,0 Z" fill={RUST} />
          <circle cx="-10" cy="-9" r="3.2" fill={CREAM} stroke="none" />
          <circle cx="8" cy="-12" r="2.8" fill={CREAM} stroke="none" />
          <circle cx="2" cy="-4" r="2.2" fill={CREAM} stroke="none" />
        </g>
        {/* Mushroom 2 */}
        <g transform="translate(216, 1086)">
          <rect x="-7" y="-2" width="14" height="26" rx="5" fill={CREAM} />
          <path d="M-22,0 C-22,-20 22,-20 22,0 Z" fill={AMBER} />
          <circle cx="-6" cy="-9" r="2.8" fill={CREAM} stroke="none" />
          <circle cx="9" cy="-6" r="2.2" fill={CREAM} stroke="none" />
        </g>
        {/* Mushroom 3 (small) */}
        <g transform="translate(248, 1136)">
          <rect x="-5" y="0" width="10" height="16" rx="4" fill={CREAM} />
          <path d="M-14,2 C-14,-12 14,-12 14,2 Z" fill={RUST} />
          <circle cx="-4" cy="-4" r="2" fill={CREAM} stroke="none" />
        </g>
      </g>

      {/* ==================== 8. HIDDEN ITEMS & PHASE 2 INTERACTIVE COVERS ==================== */}
      {/* Render all visible uncollected items */}
      <g id="hidden-items-layer">
        {activeItems
          .filter((item) => item.layer !== 'under-cover')
          .map(renderHiddenItem)}
      </g>

      {/* Phase 2 Interactive Living Diorama Cover Props + Revealed Items */}
      {mode === 'phase2' && (
        <g id="phase2-cover-props-layer">
          {scene.coverProps.map((cover) => {
            const isOpened = openedCovers.has(cover.id);
            const revealedItem = scene.items.find((it) => it.id === cover.revealsItemId);
            const isItemCollected = collectedIds.has(cover.revealsItemId);

            return (
              <g key={cover.id}>
                {/* Cover prop artwork (behind item once opened, or covering item when closed) */}
                <g transform={`translate(${cover.x}, ${cover.y})`} className="cursor-pointer">
                  {/* High-Contrast Assist halo on closed cover props too so players can find them! */}
                  {highContrastAssist && !isOpened && !isItemCollected && (
                    <g className="anim-assist-halo" pointerEvents="none">
                      <circle cx="0" cy="0" r="46" fill={CREAM} opacity="0.48" />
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

                {/* Once opened, draw the revealed secret item cleanly on top! */}
                {isOpened && revealedItem && renderHiddenItem(revealedItem)}
              </g>
            );
          })}
        </g>
      )}

      {/* ==================== 9. AMBIENT DRIFTING AUTUMN LEAVES ==================== */}
      <g pointerEvents="none">
        {[
          { x: 240, y: 310, color: AMBER, delay: '0s' },
          { x: 610, y: 240, color: OCHRE, delay: '2.4s' },
          { x: 980, y: 360, color: RUST, delay: '4.1s' },
          { x: 1360, y: 420, color: OCHRE, delay: '1.5s' },
          { x: 420, y: 740, color: AMBER, delay: '5.8s' },
          { x: 1120, y: 760, color: RUST, delay: '3.2s' },
          { x: 180, y: 860, color: OCHRE, delay: '6.5s' },
        ].map((leaf, i) => (
          <g key={i} transform={`translate(${leaf.x}, ${leaf.y})`}>
            <g className="anim-leaf" style={{ animationDelay: leaf.delay }}>
              <path
                d="M-8,0 Q0,-8 8,0 Q0,7 -8,0 Z"
                fill={leaf.color}
                stroke={INK}
                strokeWidth="1.2"
              />
            </g>
          </g>
        ))}
      </g>

      {/* ==================== 10. HINT WHISPER RIPPLES (3 CONCENTRIC #E8A838 RINGS) ==================== */}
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

      {/* ==================== 11. GOLDEN AFTERNOON COMPLETION WASH ==================== */}
      {isCompleted && (
        <rect
          x="0"
          y="0"
          width="1600"
          height="1200"
          fill="url(#goldenHourWash)"
          pointerEvents="none"
        />
      )}
    </svg>
  );
};
