import React from 'react';

interface ControlDockProps {
  zoom: number;
  isMuted: boolean;
  livingAnimations: boolean;
  canHint: boolean;
  onHint: () => void;
  onResetZoom: () => void;
  onToggleLivingAnimations: () => void;
  onToggleAudio: () => void;
  onOpenSettings: () => void;
}

export const ControlDock: React.FC<ControlDockProps> = ({
  zoom,
  isMuted,
  livingAnimations,
  canHint,
  onHint,
  onResetZoom,
  onToggleLivingAnimations,
  onToggleAudio,
  onOpenSettings,
}) => {
  const isAtDefaultZoom = zoom <= 1.03;

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-0 z-20 flex justify-center px-3"
      style={{
        paddingBottom: 'max(env(safe-area-inset-bottom, 0px), 14px)',
      }}
    >
      <nav
        aria-label="Game controls"
        className="pointer-events-auto flex items-center gap-2 sm:gap-2.5 rounded-full border-[1.5px] border-[#2B1D14] bg-[#FDF6EC]/94 px-3 py-2 shadow-[0_6px_20px_rgba(43,29,20,0.18),0_2px_0_#2B1D14] backdrop-blur-md"
      >
        {/* 1. Hint Button (Brass Magnifier, Burnt Amber #D96B27 fill) */}
        <button
          type="button"
          onClick={onHint}
          disabled={!canHint}
          aria-label="Hint — guide me to a hidden item"
          title="Hint (H)"
          className="flex h-[46px] w-[46px] sm:h-[48px] sm:w-[48px] items-center justify-center rounded-full border-[1.5px] border-[#2B1D14] bg-[#D96B27] text-[#FDF6EC] shadow-[0_2px_0_#2B1D14] transition-transform duration-150 hover:bg-[#C75D1D] active:translate-y-[1px] active:scale-95 disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8A838]"
        >
          <svg viewBox="0 0 28 28" className="h-6 w-6" aria-hidden="true">
            <circle
              cx="12"
              cy="12"
              r="7.2"
              fill="#E8A838"
              fillOpacity="0.28"
              stroke="#FDF6EC"
              strokeWidth="2.2"
            />
            <path
              d="M9.5,9.5 A4,4 0 0,1 13,8.5"
              fill="none"
              stroke="#FDF6EC"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <line
              x1="17.5"
              y1="17.5"
              x2="23.5"
              y2="23.5"
              stroke="#FDF6EC"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </svg>
        </button>

        {/* 2. Zoom Reset (1.0x) — dimmed when already at 1.0x */}
        <button
          type="button"
          onClick={onResetZoom}
          disabled={isAtDefaultZoom}
          aria-label="Reset zoom to 1.0x overview"
          title="Reset Zoom (R)"
          className={`flex h-[46px] w-[46px] sm:h-[48px] sm:w-[48px] items-center justify-center rounded-full border-[1.5px] border-[#2B1D14] bg-[#FFFBF5] text-[#2B1D14] transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B27] ${
            isAtDefaultZoom
              ? 'opacity-45 shadow-none cursor-default'
              : 'shadow-[0_2px_0_#2B1D14] hover:bg-[#F5E8D5] active:translate-y-[1px] active:scale-95'
          }`}
        >
          <span className="tabular-nums text-[12.5px] font-extrabold tracking-tight sm:text-[13px]">
            1.0x
          </span>
        </button>

        {/* 3. Living Diorama Animations Toggle (On / Off) */}
        <button
          type="button"
          onClick={onToggleLivingAnimations}
          aria-label={
            livingAnimations
              ? 'Turn off living diorama animations'
              : 'Turn on living diorama animations'
          }
          aria-pressed={livingAnimations}
          title={
            livingAnimations
              ? 'Living Diorama: On (L)'
              : 'Living Diorama: Off (L)'
          }
          className={`flex h-[46px] w-[46px] sm:h-[48px] sm:w-[48px] items-center justify-center rounded-full border-[1.5px] border-[#2B1D14] shadow-[0_2px_0_#2B1D14] transition-all duration-150 active:translate-y-[1px] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B27] ${
            livingAnimations
              ? 'bg-[#E8A838] text-[#2B1D14] hover:bg-[#DDA032]'
              : 'bg-[#EFE5D6] text-[#2B1D14]/65 hover:bg-[#E7DBC9]'
          }`}
        >
          <svg viewBox="0 0 28 28" className="h-6 w-6" aria-hidden="true">
            {/* Sparkle star + breeze motion cue */}
            <path
              d="M14,4 L16.2,10.8 L23,13 L16.2,15.2 L14,22 L11.8,15.2 L5,13 L11.8,10.8 Z"
              fill={livingAnimations ? '#FDF6EC' : 'none'}
              stroke="#2B1D14"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            {livingAnimations ? (
              <>
                <circle cx="21.5" cy="7" r="1.7" fill="#2B1D14" />
                <circle cx="7" cy="20.5" r="1.5" fill="#2B1D14" />
              </>
            ) : (
              <line
                x1="6"
                y1="22"
                x2="22"
                y2="6"
                stroke="#B84A27"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>

        {/* 4. Audio Toggle */}
        <button
          type="button"
          onClick={onToggleAudio}
          aria-label={isMuted ? 'Unmute sound effects' : 'Mute sound effects'}
          aria-pressed={isMuted}
          title={isMuted ? 'Unmute Audio (M)' : 'Mute Audio (M)'}
          className={`flex h-[46px] w-[46px] sm:h-[48px] sm:w-[48px] items-center justify-center rounded-full border-[1.5px] border-[#2B1D14] shadow-[0_2px_0_#2B1D14] transition-all duration-150 active:translate-y-[1px] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B27] ${
            isMuted
              ? 'bg-[#EFE5D6] text-[#2B1D14]/65'
              : 'bg-[#FFFBF5] text-[#2B1D14] hover:bg-[#F5E8D5]'
          }`}
        >
          {isMuted ? (
            <svg viewBox="0 0 28 28" className="h-6 w-6" aria-hidden="true">
              <path
                d="M5,11 L9.5,11 L15,6.5 L15,21.5 L9.5,17 L5,17 Z"
                fill="currentColor"
                stroke="#2B1D14"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <line x1="19" y1="11" x2="24" y2="17" stroke="#B84A27" strokeWidth="2.3" strokeLinecap="round" />
              <line x1="24" y1="11" x2="19" y2="17" stroke="#B84A27" strokeWidth="2.3" strokeLinecap="round" />
            </svg>
          ) : (
            <svg viewBox="0 0 28 28" className="h-6 w-6" aria-hidden="true">
              <path
                d="M5,11 L9.5,11 L15,6.5 L15,21.5 L9.5,17 L5,17 Z"
                fill="#E8A838"
                stroke="#2B1D14"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="M18.5,10.2 C20.2,11.9 20.2,16.1 18.5,17.8"
                fill="none"
                stroke="#2B1D14"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M21.4,7.5 C24.4,10.7 24.4,17.3 21.4,20.5"
                fill="none"
                stroke="#2B1D14"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>

        {/* 5. Accessibility & Mode Settings */}
        <button
          type="button"
          onClick={onOpenSettings}
          aria-label="Open scenes, difficulty, and animation settings"
          title="Settings (Esc)"
          className="flex h-[46px] w-[46px] sm:h-[48px] sm:w-[48px] items-center justify-center rounded-full border-[1.5px] border-[#2B1D14] bg-[#FFFBF5] text-[#2B1D14] shadow-[0_2px_0_#2B1D14] transition-transform duration-150 hover:bg-[#F5E8D5] active:translate-y-[1px] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B27]"
        >
          <svg viewBox="0 0 28 28" className="h-6 w-6" aria-hidden="true">
            <line x1="5" y1="9" x2="23" y2="9" stroke="#2B1D14" strokeWidth="2" strokeLinecap="round" />
            <circle cx="10" cy="9" r="3" fill="#E8A838" stroke="#2B1D14" strokeWidth="1.8" />
            <line x1="5" y1="19" x2="23" y2="19" stroke="#2B1D14" strokeWidth="2" strokeLinecap="round" />
            <circle cx="18" cy="19" r="3" fill="#3E7B8C" stroke="#2B1D14" strokeWidth="1.8" />
          </svg>
        </button>
      </nav>
    </div>
  );
};
