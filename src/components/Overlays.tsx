import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  GameMode,
  getOtherSceneId,
  HiddenItemDef,
  ItemId,
  SceneId,
  SCENES_MANIFEST,
} from '../data/sceneManifest';
import { ItemArtwork } from './ItemArtwork';

/* ============================================================================
 * 1. TITLE SCREEN OVERLAY (staged cleanly over the live panning diorama)
 * ============================================================================ */
interface TitleScreenProps {
  sceneId: SceneId;
  mode: GameMode;
  onSelectScene: (sceneId: SceneId) => void;
  onSelectMode: (mode: GameMode) => void;
  onStart: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  sceneId,
  mode,
  onSelectScene,
  onSelectMode,
  onStart,
}) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onStart();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onStart]);

  return (
    <div className="fixed inset-0 z-30 flex flex-col items-center justify-between px-5 py-7 sm:py-9 pointer-events-none">
      {/* Gentle top parchment vignette for crisp legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[50%] bg-gradient-to-b from-[#FDF6EC]/95 via-[#FDF6EC]/62 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%] bg-gradient-to-t from-[#2B1D14]/48 via-[#2B1D14]/15 to-transparent"
      />

      {/* Bespoke Inline SVG Title Lockup */}
      <motion.div
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mt-1 flex flex-col items-center text-center"
      >
        <svg
          viewBox="0 0 360 128"
          className="w-[292px] sm:w-[356px] drop-shadow-[0_3px_0_rgba(253,246,236,0.9)]"
          role="img"
          aria-label="Autumn Haven: Hidden Tales"
        >
          <path
            d="M42,24 Q180,4 318,24"
            fill="none"
            stroke="#B84A27"
            strokeWidth="2"
            strokeDasharray="6 5"
            strokeLinecap="round"
          />
          <g transform="translate(30, 26) rotate(-25)">
            <path d="M-11,0 Q0,-10 11,0 Q0,9 -11,0 Z" fill="#D96B27" stroke="#2B1D14" strokeWidth="1.8" />
          </g>
          <g transform="translate(330, 26) rotate(25)">
            <path d="M-11,0 Q0,-10 11,0 Q0,9 -11,0 Z" fill="#E8A838" stroke="#2B1D14" strokeWidth="1.8" />
          </g>
          <text
            x="180"
            y="72"
            textAnchor="middle"
            fontFamily="Fraunces, Georgia, serif"
            fontWeight="700"
            fontSize="44"
            fill="#2B1D14"
            letterSpacing="-0.5"
          >
            Autumn Haven
          </text>
          <rect
            x="102"
            y="88"
            width="156"
            height="28"
            rx="14"
            fill="#E8A838"
            stroke="#2B1D14"
            strokeWidth="2"
          />
          <text
            x="180"
            y="107"
            textAnchor="middle"
            fontFamily="Quicksand, Nunito, sans-serif"
            fontWeight="700"
            fontSize="14.5"
            fill="#2B1D14"
            letterSpacing="1.2"
          >
            HIDDEN TALES
          </text>
        </svg>
      </motion.div>

      {/* Bottom Interactive Start Card — Scene Selector + Mode Selector + Start CTA */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-auto relative z-10 w-full max-w-[366px] rounded-[20px] border-2 border-[#2B1D14] bg-[#FDF6EC]/96 p-3.5 shadow-[0_12px_32px_rgba(43,29,20,0.28),0_3px_0_#2B1D14] backdrop-blur-md"
      >
        <div className="rounded-[13px] border-[1.5px] border-dashed border-[#B84A27]/80 p-3">
          {/* Diorama Switcher */}
          <div
            role="radiogroup"
            aria-label="Choose diorama scene"
            className="mb-2.5 grid grid-cols-2 gap-1.5 rounded-[12px] border-[1.5px] border-[#2B1D14]/20 bg-[#EFE5D6] p-1"
          >
            <button
              type="button"
              role="radio"
              aria-checked={sceneId === 'riverside'}
              onClick={() => onSelectScene('riverside')}
              className={`rounded-[9px] px-2 py-2 text-center transition-colors whitespace-nowrap ${
                sceneId === 'riverside'
                  ? 'border-[1.5px] border-[#2B1D14] bg-[#E8A838] text-[#2B1D14] font-extrabold shadow-[0_1.5px_0_#2B1D14]'
                  : 'text-[#2B1D14]/75 font-semibold hover:text-[#2B1D14]'
              }`}
            >
              <span className="block text-[12.5px] leading-tight">Autumn Riverside</span>
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={sceneId === 'wizarding_room'}
              onClick={() => onSelectScene('wizarding_room')}
              className={`rounded-[9px] px-2 py-2 text-center transition-colors whitespace-nowrap ${
                sceneId === 'wizarding_room'
                  ? 'border-[1.5px] border-[#2B1D14] bg-[#E8A838] text-[#2B1D14] font-extrabold shadow-[0_1.5px_0_#2B1D14]'
                  : 'text-[#2B1D14]/75 font-semibold hover:text-[#2B1D14]'
              }`}
            >
              <span className="block text-[12.5px] leading-tight">Wizarding Room</span>
            </button>
          </div>

          {/* Mode Segmented Selector */}
          <div
            role="radiogroup"
            aria-label="Choose game mode"
            className="mb-3 grid grid-cols-2 gap-1.5 rounded-[12px] border-[1.5px] border-[#2B1D14]/20 bg-[#EFE5D6] p-1"
          >
            <button
              type="button"
              role="radio"
              aria-checked={mode === 'phase1'}
              onClick={() => onSelectMode('phase1')}
              className={`rounded-[9px] px-2 py-1.5 text-center transition-colors whitespace-nowrap ${
                mode === 'phase1'
                  ? 'border-[1.5px] border-[#2B1D14] bg-[#FFFBF5] text-[#2B1D14] font-bold shadow-[0_1.5px_0_#2B1D14]'
                  : 'text-[#2B1D14]/70 font-semibold hover:text-[#2B1D14]'
              }`}
            >
              <span className="block text-[12.5px] leading-tight">Classic Cozy</span>
              <span className="tabular-nums text-[11px] opacity-75">12 Items</span>
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={mode === 'phase2'}
              onClick={() => onSelectMode('phase2')}
              className={`rounded-[9px] px-2 py-1.5 text-center transition-colors whitespace-nowrap ${
                mode === 'phase2'
                  ? 'border-[1.5px] border-[#2B1D14] bg-[#FFFBF5] text-[#2B1D14] font-bold shadow-[0_1.5px_0_#2B1D14]'
                  : 'text-[#2B1D14]/70 font-semibold hover:text-[#2B1D14]'
              }`}
            >
              <span className="block text-[12.5px] leading-tight">Living Diorama</span>
              <span className="tabular-nums text-[11px] opacity-75">15 Items · +3 Covers</span>
            </button>
          </div>

          {/* Primary Start CTA */}
          <button
            type="button"
            onClick={onStart}
            className="w-full rounded-[14px] border-2 border-[#2B1D14] bg-[#D96B27] px-5 py-3 text-[16px] font-extrabold text-[#FDF6EC] shadow-[0_3px_0_#2B1D14] transition-transform duration-150 hover:bg-[#C65B1C] active:translate-y-[1.5px] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8A838]"
          >
            Start Search
          </button>

          {/* Single flat control-hint line */}
          <p className="mt-2.5 text-center text-[12px] font-semibold text-[#2B1D14]/72">
            Drag to pan · Pinch or scroll to zoom · Tap hidden items
          </p>
        </div>
      </motion.div>
    </div>
  );
};

/* ============================================================================
 * 2. FLOATING LOUPE INSPECTION CARD (Long-press >= 500ms on checklist tile)
 * ============================================================================ */
interface LoupeModalProps {
  sceneId: SceneId;
  item: HiddenItemDef | null;
  isCollected: boolean;
  onClose: () => void;
}

export const LoupeModal: React.FC<LoupeModalProps> = ({
  sceneId,
  item,
  isCollected,
  onClose,
}) => (
  <AnimatePresence>
    {item && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.16 }}
        onClick={onClose}
        className="fixed inset-0 z-40 flex items-center justify-center bg-[#2B1D14]/40 px-5 backdrop-blur-[2px]"
        role="dialog"
        aria-modal="true"
        aria-label={`Inspecting ${item.name}`}
      >
        <motion.div
          initial={{ scale: 0.88, opacity: 0, y: 10 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 8 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-[300px] rounded-[22px] border-2 border-[#2B1D14] bg-[#FDF6EC] p-5 text-center shadow-[0_14px_34px_rgba(43,29,20,0.32),0_3px_0_#2B1D14]"
        >
          <div className="mx-auto mb-3.5 flex h-[126px] w-[126px] items-center justify-center rounded-full border-[5px] border-[#E8A838] bg-[#FFFBF5] shadow-[inset_0_2px_10px_rgba(43,29,20,0.12),0_0_0_2px_#2B1D14]">
            <svg viewBox="-31 -31 62 62" className="h-[94px] w-[94px] overflow-visible">
              <ItemArtwork id={item.id} inTray />
            </svg>
          </div>

          <h2 className="font-storybook text-[20px] font-bold text-[#2B1D14]">
            {item.name}
          </h2>
          <p className="mt-1.5 text-[13.5px] font-medium leading-snug text-[#2B1D14]/80">
            {item.clue}
          </p>

          <p className="mt-2.5 text-[12px] font-bold text-[#3E7B8C]">
            {isCollected
              ? 'Already tucked safely in your collection'
              : item.phase === 2
              ? 'Living Diorama Secret · Tap its cover first'
              : sceneId === 'riverside'
              ? 'Hidden somewhere along the riverside'
              : 'Hidden inside the common room & apothecary'}
          </p>

          <button
            type="button"
            onClick={onClose}
            className="mt-4 w-full rounded-[12px] border-[1.5px] border-[#2B1D14] bg-[#E8A838] px-4 py-2 text-[14px] font-bold text-[#2B1D14] shadow-[0_2px_0_#2B1D14] transition-transform active:translate-y-[1px]"
          >
            Close Loupe
          </button>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);

/* ============================================================================
 * 3. SCENE, MODE & ACCESSIBILITY SETTINGS MODAL
 * ============================================================================ */
interface SettingsModalProps {
  isOpen: boolean;
  sceneId: SceneId;
  mode: GameMode;
  highContrastAssist: boolean;
  reducedMotion: boolean;
  onClose: () => void;
  onChangeScene: (sceneId: SceneId) => void;
  onChangeMode: (mode: GameMode) => void;
  onToggleHighContrast: () => void;
  onToggleReducedMotion: () => void;
  onRestart: () => void;
  onReturnTitle: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  sceneId,
  mode,
  highContrastAssist,
  reducedMotion,
  onClose,
  onChangeScene,
  onChangeMode,
  onToggleHighContrast,
  onToggleReducedMotion,
  onRestart,
  onReturnTitle,
}) => (
  <AnimatePresence>
    {isOpen && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.16 }}
        onClick={onClose}
        className="fixed inset-0 z-40 flex items-center justify-center bg-[#2B1D14]/42 px-4 backdrop-blur-[2px]"
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-title"
      >
        <motion.div
          initial={{ scale: 0.93, opacity: 0, y: 12 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.94, opacity: 0, y: 8 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="max-h-[90dvh] w-full max-w-[374px] overflow-y-auto rounded-[20px] border-2 border-[#2B1D14] bg-[#FDF6EC] p-5 shadow-[0_14px_34px_rgba(43,29,20,0.3),0_3px_0_#2B1D14]"
        >
          <div className="mb-3.5 flex items-center justify-between border-b border-[#2B1D14]/15 pb-3">
            <h2 id="settings-title" className="font-storybook text-[21px] font-bold text-[#2B1D14]">
              Scenes & Settings
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close settings"
              className="flex h-9 w-9 items-center justify-center rounded-full border-[1.5px] border-[#2B1D14] bg-[#FFFBF5] text-[#2B1D14] hover:bg-[#EFE5D6]"
            >
              <svg viewBox="0 0 20 20" className="h-4 w-4">
                <path d="M5,5 L15,15 M15,5 L5,15" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          {/* Diorama Switcher */}
          <div className="mb-4">
            <p className="mb-2 text-[13px] font-bold text-[#2B1D14]">Playable Diorama</p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onChangeScene('riverside')}
                className={`rounded-[12px] border-[1.5px] px-3 py-2.5 text-left transition-colors ${
                  sceneId === 'riverside'
                    ? 'border-[#2B1D14] bg-[#E8A838] text-[#2B1D14] shadow-[0_2px_0_#2B1D14]'
                    : 'border-[#2B1D14]/30 bg-[#FFFBF5] text-[#2B1D14]/75 hover:border-[#2B1D14]'
                }`}
              >
                <span className="block text-[13px] font-extrabold leading-tight">
                  Autumn Riverside
                </span>
                <span className="mt-0.5 block text-[11px] font-semibold opacity-85">
                  Village & Jetties
                </span>
              </button>
              <button
                type="button"
                onClick={() => onChangeScene('wizarding_room')}
                className={`rounded-[12px] border-[1.5px] px-3 py-2.5 text-left transition-colors ${
                  sceneId === 'wizarding_room'
                    ? 'border-[#2B1D14] bg-[#E8A838] text-[#2B1D14] shadow-[0_2px_0_#2B1D14]'
                    : 'border-[#2B1D14]/30 bg-[#FFFBF5] text-[#2B1D14]/75 hover:border-[#2B1D14]'
                }`}
              >
                <span className="block text-[13px] font-extrabold leading-tight">
                  Wizarding Room
                </span>
                <span className="mt-0.5 block text-[11px] font-semibold opacity-85">
                  Hearth & Apothecary
                </span>
              </button>
            </div>
          </div>

          {/* Mode Toggle: Phase 1 vs Phase 2 */}
          <div className="mb-4 border-t border-[#2B1D14]/15 pt-3.5">
            <p className="mb-2 text-[13px] font-bold text-[#2B1D14]">Scavenger Mode</p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onChangeMode('phase1')}
                className={`rounded-[12px] border-[1.5px] px-3 py-2 text-left transition-colors ${
                  mode === 'phase1'
                    ? 'border-[#2B1D14] bg-[#E8A838] text-[#2B1D14] shadow-[0_2px_0_#2B1D14]'
                    : 'border-[#2B1D14]/30 bg-[#FFFBF5] text-[#2B1D14]/75 hover:border-[#2B1D14]'
                }`}
              >
                <span className="block text-[13px] font-extrabold">Phase 1</span>
                <span className="block text-[11.5px] font-semibold opacity-85">Classic · 12 Items</span>
              </button>
              <button
                type="button"
                onClick={() => onChangeMode('phase2')}
                className={`rounded-[12px] border-[1.5px] px-3 py-2 text-left transition-colors ${
                  mode === 'phase2'
                    ? 'border-[#2B1D14] bg-[#E8A838] text-[#2B1D14] shadow-[0_2px_0_#2B1D14]'
                    : 'border-[#2B1D14]/30 bg-[#FFFBF5] text-[#2B1D14]/75 hover:border-[#2B1D14]'
                }`}
              >
                <span className="block text-[13px] font-extrabold">Phase 2</span>
                <span className="block text-[11.5px] font-semibold opacity-85">Living · 15 Items</span>
              </button>
            </div>
          </div>

          {/* Accessibility Toggles */}
          <div className="space-y-3 border-t border-[#2B1D14]/15 pt-3.5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[14px] font-bold text-[#2B1D14]">High-Contrast Assist</p>
                <p className="text-[12px] text-[#2B1D14]/70">
                  Soft parchment halo around remaining items
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={highContrastAssist}
                onClick={onToggleHighContrast}
                className={`relative h-8 w-14 shrink-0 rounded-full border-[1.5px] border-[#2B1D14] transition-colors ${
                  highContrastAssist ? 'bg-[#3E7B8C]' : 'bg-[#EFE5D6]'
                }`}
              >
                <span
                  className={`block h-6 w-6 rounded-full border-[1.5px] border-[#2B1D14] bg-[#FDF6EC] transition-transform duration-150 ${
                    highContrastAssist ? 'translate-x-[25px]' : 'translate-x-[2px]'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[14px] font-bold text-[#2B1D14]">Reduced Motion</p>
                <p className="text-[12px] text-[#2B1D14]/70">
                  Pauses drifting leaves, flames & ripple motion
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={reducedMotion}
                onClick={onToggleReducedMotion}
                className={`relative h-8 w-14 shrink-0 rounded-full border-[1.5px] border-[#2B1D14] transition-colors ${
                  reducedMotion ? 'bg-[#3E7B8C]' : 'bg-[#EFE5D6]'
                }`}
              >
                <span
                  className={`block h-6 w-6 rounded-full border-[1.5px] border-[#2B1D14] bg-[#FDF6EC] transition-transform duration-150 ${
                    reducedMotion ? 'translate-x-[25px]' : 'translate-x-[2px]'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Utility Actions */}
          <div className="mt-4 flex gap-2.5 border-t border-[#2B1D14]/15 pt-4">
            <button
              type="button"
              onClick={onRestart}
              className="flex-1 rounded-[12px] border-[1.5px] border-[#2B1D14] bg-[#FFFBF5] px-3 py-2.5 text-[13.5px] font-bold text-[#2B1D14] shadow-[0_2px_0_#2B1D14] hover:bg-[#EFE5D6] active:translate-y-[1px]"
            >
              Restart Scene
            </button>
            <button
              type="button"
              onClick={onReturnTitle}
              className="flex-1 rounded-[12px] border-[1.5px] border-[#2B1D14] bg-[#FFFBF5] px-3 py-2.5 text-[13.5px] font-bold text-[#2B1D14] shadow-[0_2px_0_#2B1D14] hover:bg-[#EFE5D6] active:translate-y-[1px]"
            >
              Title Screen
            </button>
          </div>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);

/* ============================================================================
 * 4. SCENE COMPLETION POSTCARD + DRIFTING AUTUMN LEAVES / GOLDEN MOTES
 * ============================================================================ */
interface CompletionPostcardProps {
  sceneId: SceneId;
  mode: GameMode;
  totalFound: number;
  reducedMotion: boolean;
  onReplay: () => void;
  onTryOtherMode: () => void;
  onTryOtherScene: () => void;
}

const CELEBRATION_MOTES = [
  { left: '6%', color: '#D96B27', dur: '7.2s', delay: '0s', size: 22 },
  { left: '18%', color: '#E8A838', dur: '6.4s', delay: '1.1s', size: 26 },
  { left: '31%', color: '#B84A27', dur: '8.1s', delay: '0.4s', size: 20 },
  { left: '44%', color: '#E8A838', dur: '6.9s', delay: '2.2s', size: 24 },
  { left: '58%', color: '#D96B27', dur: '7.6s', delay: '0.8s', size: 23 },
  { left: '72%', color: '#B84A27', dur: '6.2s', delay: '1.7s', size: 21 },
  { left: '84%', color: '#E8A838', dur: '7.9s', delay: '0.2s', size: 25 },
  { left: '93%', color: '#D96B27', dur: '6.8s', delay: '2.5s', size: 20 },
];

export const CompletionPostcard: React.FC<CompletionPostcardProps> = ({
  sceneId,
  mode,
  totalFound,
  reducedMotion,
  onReplay,
  onTryOtherMode,
  onTryOtherScene,
}) => {
  const scene = SCENES_MANIFEST[sceneId];
  const otherScene = SCENES_MANIFEST[getOtherSceneId(sceneId)];

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Scene Completed"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#E8A838]/30 via-[#FDF6EC]/35 to-[#2B1D14]/42"
      />

      {/* Drifting celebratory autumn leaves (Riverside) or golden starlight motes (Wizarding Room) */}
      {!reducedMotion && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
          {CELEBRATION_MOTES.map((mote, idx) => (
            <svg
              key={idx}
              viewBox="-14 -14 28 28"
              className="anim-celebrate-leaf absolute top-0"
              style={
                {
                  left: mote.left,
                  width: mote.size,
                  height: mote.size,
                  '--dur': mote.dur,
                  '--delay': mote.delay,
                } as React.CSSProperties
              }
            >
              {sceneId === 'riverside' ? (
                <>
                  <path
                    d="M-10,0 Q0,-10 10,0 Q0,9 -10,0 Z"
                    fill={mote.color}
                    stroke="#2B1D14"
                    strokeWidth="1.6"
                  />
                  <line x1="-8" y1="0" x2="8" y2="0" stroke="#2B1D14" strokeWidth="1" />
                </>
              ) : (
                <path
                  d="M0,-11 L2.8,-2.8 L11,0 L2.8,2.8 L0,11 L-2.8,2.8 L-11,0 L-2.8,-2.8 Z"
                  fill={idx % 2 === 0 ? '#E8A838' : '#FDF6EC'}
                  stroke="#2B1D14"
                  strokeWidth="1.4"
                />
              )}
            </svg>
          ))}
        </div>
      )}

      {/* Cozy Illustrated Completion Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-[388px] rounded-[20px] border-2 border-[#2B1D14] bg-[#FDF6EC] p-5 shadow-[0_18px_46px_rgba(43,29,20,0.34),0_4px_0_#2B1D14]"
      >
        <div className="rounded-[13px] border-[1.5px] border-dashed border-[#B84A27] p-4">
          <div className="mb-3 flex items-start justify-between gap-3">
            <div>
              <p className="text-[12px] font-bold tracking-wide text-[#B84A27]">
                {scene.postcardTag}
              </p>
              <h2 className="font-storybook mt-0.5 text-[24px] font-bold leading-tight text-[#2B1D14]">
                {scene.completionHeading}
              </h2>
            </div>

            <div className="flex h-[58px] w-[52px] shrink-0 flex-col items-center justify-center rounded-[6px] border-[1.5px] border-dashed border-[#2B1D14] bg-[#E8A838] text-[#2B1D14]">
              <svg viewBox="0 0 28 28" className="h-7 w-7">
                {sceneId === 'riverside' ? (
                  <>
                    <path
                      d="M14,4 C17,9 21,10 22,15 C22,20 18,22 14,22 C10,22 6,20 6,15 C7,10 11,9 14,4 Z"
                      fill="#FDF6EC"
                      stroke="#2B1D14"
                      strokeWidth="1.8"
                    />
                    <line x1="14" y1="9" x2="14" y2="25" stroke="#2B1D14" strokeWidth="1.6" />
                  </>
                ) : (
                  <path
                    d="M14,3 L16.8,11.2 L25,14 L16.8,16.8 L14,25 L11.2,16.8 L3,14 L11.2,11.2 Z"
                    fill="#FDF6EC"
                    stroke="#2B1D14"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                )}
              </svg>
              <span className="tabular-nums text-[10px] font-extrabold leading-none">
                {totalFound}/{totalFound}
              </span>
            </div>
          </div>

          <p className="text-[13.5px] font-medium leading-relaxed text-[#2B1D14]/82">
            You found all{' '}
            <strong className="tabular-nums font-extrabold text-[#2B1D14]">
              {totalFound}
            </strong>{' '}
            treasures in <strong>{scene.title}</strong>. {scene.completionBody}
          </p>

          <div className="mt-4 flex flex-col gap-2">
            <button
              type="button"
              onClick={onTryOtherScene}
              className="w-full rounded-[13px] border-2 border-[#2B1D14] bg-[#D96B27] px-4 py-2.5 text-[14.5px] font-extrabold text-[#FDF6EC] shadow-[0_3px_0_#2B1D14] transition-transform hover:bg-[#C75D1D] active:translate-y-[1px]"
            >
              Visit {otherScene.title}
            </button>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={onTryOtherMode}
                className="rounded-[12px] border-[1.5px] border-[#2B1D14] bg-[#E8A838] px-3 py-2 text-[13px] font-extrabold text-[#2B1D14] shadow-[0_2px_0_#2B1D14] transition-transform hover:bg-[#DCA030] active:translate-y-[1px]"
              >
                {mode === 'phase1' ? 'Phase 2 (15)' : 'Classic (12)'}
              </button>
              <button
                type="button"
                onClick={onReplay}
                className="rounded-[12px] border-[1.5px] border-[#2B1D14] bg-[#FFFBF5] px-3 py-2 text-[13px] font-bold text-[#2B1D14] shadow-[0_2px_0_#2B1D14] transition-colors hover:bg-[#EFE5D6] active:translate-y-[1px]"
              >
                Play Again
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

/* ============================================================================
 * 5. SCREEN-SPACE VISUAL FEEDBACK LAYER (Sparkles, Flying Clone, Hint Arc)
 * ============================================================================ */
export interface SparkleEffect {
  id: number;
  x: number;
  y: number;
  kind: 'collect' | 'rustle';
}

export interface FlyingCloneEffect {
  id: number;
  itemId: ItemId;
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
}

export interface HintLeafArcEffect {
  id: number;
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
}

interface EffectsLayerProps {
  sceneId: SceneId;
  sparkles: SparkleEffect[];
  flyingClones: FlyingCloneEffect[];
  hintArc: HintLeafArcEffect | null;
  reducedMotion: boolean;
}

const SPARKLE_RAYS = [
  { tx: '-34px', ty: '-26px', size: 14 },
  { tx: '36px', ty: '-22px', size: 13 },
  { tx: '-28px', ty: '28px', size: 11 },
  { tx: '30px', ty: '26px', size: 15 },
  { tx: '0px', ty: '-40px', size: 14 },
  { tx: '42px', ty: '2px', size: 10 },
  { tx: '-42px', ty: '4px', size: 11 },
  { tx: '2px', ty: '36px', size: 12 },
];

export const EffectsLayer: React.FC<EffectsLayerProps> = ({
  sceneId,
  sparkles,
  flyingClones,
  hintArc,
  reducedMotion,
}) => (
  <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
    {sparkles.map((sp) => (
      <div
        key={sp.id}
        className="absolute"
        style={{ left: sp.x, top: sp.y }}
      >
        {sp.kind === 'collect' ? (
          SPARKLE_RAYS.map((ray, idx) => (
            <svg
              key={idx}
              viewBox="-10 -10 20 20"
              className="anim-sparkle absolute -left-2 -top-2"
              style={
                {
                  width: ray.size,
                  height: ray.size,
                  '--tx': ray.tx,
                  '--ty': ray.ty,
                } as React.CSSProperties
              }
            >
              <path
                d="M0,-9 L2.4,-2.4 L9,0 L2.4,2.4 L0,9 L-2.4,2.4 L-9,0 L-2.4,-2.4 Z"
                fill={idx % 2 === 0 ? '#E8A838' : '#FDF6EC'}
                stroke="#2B1D14"
                strokeWidth="1.2"
              />
            </svg>
          ))
        ) : (
          [
            { tx: '-18px', ty: '-14px', color: '#D96B27' },
            { tx: '16px', ty: '-10px', color: '#E8A838' },
          ].map((mote, idx) => (
            <svg
              key={idx}
              viewBox="-8 -8 16 16"
              className="anim-sparkle absolute -left-2 -top-2 h-3.5 w-3.5"
              style={
                {
                  '--tx': mote.tx,
                  '--ty': mote.ty,
                } as React.CSSProperties
              }
            >
              {sceneId === 'riverside' ? (
                <path
                  d="M-6,0 Q0,-6 6,0 Q0,5 -6,0 Z"
                  fill={mote.color}
                  stroke="#2B1D14"
                  strokeWidth="1.2"
                />
              ) : (
                <circle
                  cx="0"
                  cy="0"
                  r="4"
                  fill={mote.color}
                  stroke="#2B1D14"
                  strokeWidth="1.2"
                />
              )}
            </svg>
          ))
        )}
      </div>
    ))}

    {!reducedMotion &&
      flyingClones.map((clone) => {
        const midX = (clone.fromX + clone.toX) / 2 + (clone.fromX > clone.toX ? -48 : 48);
        const midY = Math.min(clone.fromY, clone.toY) - 70;
        return (
          <motion.div
            key={clone.id}
            initial={{
              x: clone.fromX - 28,
              y: clone.fromY - 28,
              scale: 1.25,
              opacity: 1,
            }}
            animate={{
              x: [clone.fromX - 28, midX - 28, clone.toX - 28],
              y: [clone.fromY - 28, midY - 28, clone.toY - 28],
              scale: [1.25, 1.4, 0.72],
              opacity: [1, 1, 0.2],
            }}
            transition={{
              duration: 0.68,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute left-0 top-0 flex h-[56px] w-[56px] items-center justify-center"
          >
            <svg
              viewBox="-31 -31 62 62"
              className="h-[54px] w-[54px] drop-shadow-[0_6px_12px_rgba(43,29,20,0.28)]"
            >
              <ItemArtwork id={clone.itemId} inTray />
            </svg>
          </motion.div>
        );
      })}

    {hintArc && !reducedMotion && (
      <motion.div
        key={hintArc.id}
        initial={{
          x: hintArc.fromX - 18,
          y: hintArc.fromY - 18,
          scale: 0.75,
          rotate: -35,
          opacity: 0.95,
        }}
        animate={{
          x: [
            hintArc.fromX - 18,
            (hintArc.fromX + hintArc.toX) / 2 + 54 - 18,
            hintArc.toX - 18,
          ],
          y: [
            hintArc.fromY - 18,
            (hintArc.fromY + hintArc.toY) / 2 - 40 - 18,
            hintArc.toY - 18,
          ],
          scale: [0.75, 1.35, 0.9],
          rotate: [-35, 110, 240],
          opacity: [0.95, 1, 0],
        }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="absolute left-0 top-0"
      >
        <svg viewBox="-16 -16 32 32" className="h-9 w-9 drop-shadow-[0_3px_8px_rgba(232,168,56,0.65)]">
          {sceneId === 'riverside' ? (
            <>
              <path
                d="M-13,0 Q0,-13 13,0 Q0,11 -13,0 Z"
                fill="#E8A838"
                stroke="#2B1D14"
                strokeWidth="1.8"
              />
              <line x1="-10" y1="0" x2="10" y2="0" stroke="#2B1D14" strokeWidth="1.2" />
            </>
          ) : (
            <path
              d="M0,-13 L3.5,-3.5 L13,0 L3.5,3.5 L0,13 L-3.5,3.5 L-13,0 L-3.5,-3.5 Z"
              fill="#E8A838"
              stroke="#2B1D14"
              strokeWidth="1.8"
            />
          )}
        </svg>
      </motion.div>
    )}
  </div>
);
