import React from 'react';
import { CoverPropId, ItemId } from '../data/sceneManifest';

const INK = '#2B1D14';
const CREAM = '#FDF6EC';
const AMBER = '#D96B27';
const OCHRE = '#E8A838';
const RUST = '#B84A27';
const SLATE = '#3E7B8C';

interface ItemArtworkProps {
  id: ItemId;
  /** True when rendered in the checklist tile or loupe (adds subtle backdrop or disables diorama-only shadows) */
  inTray?: boolean;
}

/**
 * Hand-inked vector illustrations for all 15 hidden objects.
 * Canonical coordinate space: centered at (0, 0), fits within [-28, 28] x [-28, 28].
 */
export const ItemArtwork: React.FC<ItemArtworkProps> = ({ id, inTray = false }) => {
  switch (id) {
    /* 1. Leaf-Pile Kid (blue beanie peeking out of orange leaves) */
    case 'leaf-pile-kid':
      return (
        <g stroke={INK} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          {!inTray && <ellipse cx="0" cy="18" rx="22" ry="6" fill="rgba(43,29,20,0.18)" stroke="none" />}
          {/* Back autumn leaves */}
          <path d="M-24,14 Q-16,-4 -2,6 Q8,-6 22,12 Z" fill={AMBER} />
          <path d="M-18,16 Q-8,0 10,8 Q20,2 25,16 Z" fill={OCHRE} />
          {/* Cozy kid head & rosy cheeks */}
          <circle cx="0" cy="2" r="11" fill="#F9DFC4" />
          {/* Blue knit beanie */}
          <path d="M-11,-1 C-11,-14 11,-14 11,-1 Z" fill={SLATE} />
          <path d="M-12,-2 C-12,-6 12,-6 12,-2 C12,2 -12,2 -12,-2 Z" fill="#5192A3" />
          {/* Knit ribbing on cuff */}
          <line x1="-6" y1="-4.5" x2="-6" y2="1" strokeWidth="1.3" />
          <line x1="0" y1="-5" x2="0" y2="1" strokeWidth="1.3" />
          <line x1="6" y1="-4.5" x2="6" y2="1" strokeWidth="1.3" />
          {/* Pom-pom */}
          <circle cx="0" cy="-14" r="4.2" fill={CREAM} />
          {/* Eyes & happy smile */}
          <circle cx="-4" cy="4.5" r="1.3" fill={INK} stroke="none" />
          <circle cx="4" cy="4.5" r="1.3" fill={INK} stroke="none" />
          <ellipse cx="-7" cy="6.8" rx="2.2" ry="1.2" fill="#E38B6D" stroke="none" opacity="0.7" />
          <ellipse cx="7" cy="6.8" rx="2.2" ry="1.2" fill="#E38B6D" stroke="none" opacity="0.7" />
          <path d="M-2.2,7.2 Q0,9.4 2.2,7.2" fill="none" strokeWidth="1.5" />
          {/* Foreground orange & terracotta leaves tucked up to chin */}
          <path d="M-22,17 C-16,7 -6,11 0,15 C7,9 17,9 22,17 C12,21 -12,21 -22,17 Z" fill={RUST} />
          <path d="M-14,19 C-10,12 -2,13 3,18 C10,13 16,14 19,19 C8,22 -6,22 -14,19 Z" fill={AMBER} />
          <path d="M-12,15 L-8,12 M10,15 L14,12" strokeWidth="1.2" />
        </g>
      );

    /* 2. Tartan Lunchbox (checkered amber/cream box with brass clasp) */
    case 'tartan-lunchbox':
      return (
        <g stroke={INK} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          {!inTray && <ellipse cx="0" cy="18" rx="21" ry="5" fill="rgba(43,29,20,0.2)" stroke="none" />}
          {/* Top leather handle */}
          <path d="M-8,-11 C-8,-20 8,-20 8,-11" fill="none" strokeWidth="2.8" stroke={INK} />
          <path d="M-8,-11 C-8,-18.5 8,-18.5 8,-11" fill="none" strokeWidth="1.3" stroke={RUST} />
          {/* Main tin body */}
          <rect x="-21" y="-11" width="42" height="28" rx="5" fill={CREAM} />
          {/* Tartan plaid stripes (amber, rust, slate) */}
          <rect x="-20" y="-4" width="40" height="6" fill={AMBER} opacity="0.82" stroke="none" />
          <rect x="-20" y="7" width="40" height="5" fill={OCHRE} opacity="0.85" stroke="none" />
          <rect x="-12" y="-10" width="6" height="26" fill={RUST} opacity="0.72" stroke="none" />
          <rect x="6" y="-10" width="6" height="26" fill={SLATE} opacity="0.65" stroke="none" />
          {/* Crisp tartan grid lines */}
          <line x1="-20" y1="-1" x2="20" y2="-1" stroke={INK} strokeWidth="0.9" opacity="0.45" />
          <line x1="-20" y1="9.5" x2="20" y2="9.5" stroke={INK} strokeWidth="0.9" opacity="0.45" />
          <line x1="-9" y1="-10" x2="-9" y2="16" stroke={INK} strokeWidth="0.9" opacity="0.45" />
          <line x1="9" y1="-10" x2="9" y2="16" stroke={INK} strokeWidth="0.9" opacity="0.45" />
          {/* Outer ink frame & lid seam */}
          <rect x="-21" y="-11" width="42" height="28" rx="5" fill="none" />
          <line x1="-21" y1="-4" x2="21" y2="-4" strokeWidth="1.6" />
          {/* Brass clasp */}
          <rect x="-4.5" y="-6.5" width="9" height="7" rx="1.8" fill={OCHRE} />
          <circle cx="0" cy="-2.8" r="1.2" fill={INK} stroke="none" />
        </g>
      );

    /* 3. Glowing Candle Jar (warm #E8A838 flame inside glass jar) */
    case 'candle-jar':
      return (
        <g stroke={INK} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          {/* Warm soft halo behind jar */}
          <circle cx="0" cy="-4" r="22" fill={OCHRE} opacity={inTray ? '0.18' : '0.32'} stroke="none" />
          {!inTray && <ellipse cx="0" cy="21" rx="16" ry="4.5" fill="rgba(43,29,20,0.22)" stroke="none" />}
          {/* Glass jar body */}
          <path
            d="M-14,-15 L-14,-11 C-17,-9 -17,-5 -17,0 L-17,14 C-17,18 -13,20 0,20 C13,20 17,18 17,14 L17,0 C17,-5 17,-9 14,-11 L14,-15 Z"
            fill="#F9EFE1"
            fillOpacity="0.88"
          />
          {/* Amber wax inside */}
          <path
            d="M-15,-1 L15,-1 L15,13.5 C15,16.8 11.5,18.2 0,18.2 C-11.5,18.2 -15,16.8 -15,13.5 Z"
            fill={OCHRE}
            stroke="none"
          />
          {/* Subtle darker amber wax shadow on right */}
          <path
            d="M2,-1 L15,-1 L15,13.5 C15,16.8 11.5,18.2 0,18.2 C6,15 10,8 2,-1 Z"
            fill={AMBER}
            opacity="0.45"
            stroke="none"
          />
          {/* Wax top surface ellipse */}
          <ellipse cx="0" cy="-1" rx="15" ry="3.2" fill="#FFFDF8" stroke="none" />
          {/* Glass specular reflection */}
          <rect x="-12" y="1" width="3.2" height="13.5" rx="1.6" fill="#FFFFFF" opacity="0.65" stroke="none" />
          {/* Flame */}
          <g className="anim-flicker">
            <path d="M0,-14 C4.5,-8.5 5,-3.5 0,-1.8 C-5,-3.5 -4.5,-8.5 0,-14 Z" fill={OCHRE} stroke={AMBER} strokeWidth="1" />
            <path d="M0,-10.5 C2.2,-7.5 2.4,-4.5 0,-3.2 C-2.4,-4.5 -2.2,-7.5 0,-10.5 Z" fill="#FFF8DC" stroke="none" />
          </g>
          {/* Wick */}
          <line x1="0" y1="-3" x2="0" y2="-0.5" stroke={INK} strokeWidth="1.8" />
          {/* Jar outline & top rim */}
          <path
            d="M-14,-15 L-14,-11 C-17,-9 -17,-5 -17,0 L-17,14 C-17,18 -13,20 0,20 C13,20 17,18 17,14 L17,0 C17,-5 17,-9 14,-11 L14,-15"
            fill="none"
          />
          <ellipse cx="0" cy="-15" rx="14" ry="3.2" fill="#FDF6EC" fillOpacity="0.65" />
        </g>
      );

    /* 4. Vintage Camera (retro camera with metallic lens) */
    case 'vintage-camera':
      return (
        <g stroke={INK} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          {!inTray && <ellipse cx="0" cy="17" rx="22" ry="5" fill="rgba(43,29,20,0.22)" stroke="none" />}
          {/* Shutter button & viewfinder top */}
          <rect x="-15" y="-16" width="6" height="4" rx="1" fill={OCHRE} />
          <path d="M-8,-12 L-5,-18 L8,-18 L11,-12 Z" fill="#E6D8C5" />
          <rect x="-3" y="-16" width="8" height="3.2" rx="1" fill={SLATE} />
          {/* Main camera body */}
          <rect x="-22" y="-12" width="44" height="27" rx="4.5" fill="#4A3528" />
          {/* Cream leatherette top band */}
          <path d="M-22,-7.5 C-22,-10 -20,-12 -17.5,-12 L17.5,-12 C20,-12 22,-10 22,-7.5 L22,-3 L-22,-3 Z" fill="#E9DEC9" />
          {/* Strap lugs */}
          <circle cx="-23" cy="-5" r="2" fill={OCHRE} />
          <circle cx="23" cy="-5" r="2" fill={OCHRE} />
          {/* Metallic lens barrel */}
          <circle cx="1" cy="3" r="11" fill="#D5C8B8" />
          <circle cx="1" cy="3" r="7.5" fill={SLATE} />
          <circle cx="1" cy="3" r="4" fill="#234A56" />
          {/* Lens glass glint */}
          <circle cx="-1.5" cy="0.5" r="2" fill={CREAM} stroke="none" opacity="0.88" />
          <circle cx="3.5" cy="5.5" r="1" fill={CREAM} stroke="none" opacity="0.65" />
          {/* Red accent dot */}
          <circle cx="-15" cy="3" r="2.2" fill={RUST} strokeWidth="1.3" />
        </g>
      );

    /* 5. Origami Paper Boat (folded white/terracotta boat) */
    case 'paper-boat':
      return (
        <g stroke={INK} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          {inTray && (
            <path d="M-16,-14 L16,-14 L16,8 L0,18 L-16,8 Z" fill={SLATE} stroke="none" opacity="0.92" />
          )}
          {!inTray && (
            <path d="M-24,13 Q-10,16 0,13 Q12,16 24,12" fill="none" stroke={CREAM} strokeWidth="1.6" opacity="0.7" />
          )}
          {/* Center sail peak */}
          <polygon points="0,-16 -10,4 0,4" fill="#FFFDF9" />
          <polygon points="0,-16 10,4 0,4" fill="#F6E9D7" />
          {/* Back inner hull */}
          <polygon points="-24,-4 -10,2 -14,9" fill={AMBER} />
          <polygon points="24,-4 10,2 14,9" fill={AMBER} />
          {/* Left cream bow facet */}
          <polygon points="-24,-4 0,4 -14,13" fill="#FFFDF9" />
          {/* Right terracotta bow facet */}
          <polygon points="24,-4 0,4 14,13" fill={RUST} />
          {/* Bottom folded base */}
          <polygon points="-14,13 0,4 14,13" fill={AMBER} />
        </g>
      );

    /* 6. Pleated Hand Fan (warm striped fan) */
    case 'hand-fan':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {!inTray && <ellipse cx="0" cy="16" rx="18" ry="4" fill="rgba(43,29,20,0.18)" stroke="none" />}
          {/* Outer pleated fan arc */}
          <path d="M0,15 L-23,-4 A27,27 0 0,1 23,-4 Z" fill={CREAM} />
          {/* Alternating warm stripes */}
          <path d="M0,15 L-23,-4 A27,27 0 0,1 -13,-13.5 Z" fill={AMBER} />
          <path d="M0,15 L-5,-17 A27,27 0 0,1 5,-17 Z" fill={OCHRE} />
          <path d="M0,15 L13,-13.5 A27,27 0 0,1 23,-4 Z" fill={RUST} />
          {/* Pleat ribs */}
          <line x1="0" y1="15" x2="-18.5" y2="-9" strokeWidth="1.2" />
          <line x1="0" y1="15" x2="-13" y2="-13.5" strokeWidth="1.2" />
          <line x1="0" y1="15" x2="-5" y2="-17" strokeWidth="1.2" />
          <line x1="0" y1="15" x2="5" y2="-17" strokeWidth="1.2" />
          <line x1="0" y1="15" x2="13" y2="-13.5" strokeWidth="1.2" />
          <line x1="0" y1="15" x2="18.5" y2="-9" strokeWidth="1.2" />
          {/* Scalloped decorative border */}
          <path d="M-23,-4 A27,27 0 0,1 23,-4" fill="none" strokeWidth="2.1" />
          {/* Wooden guards & rivet */}
          <path d="M-3,17 L-11,4 L-7,2 L0,14 L7,2 L11,4 L3,17 Z" fill="#8C532E" />
          <circle cx="0" cy="14.5" r="2.6" fill={OCHRE} />
        </g>
      );

    /* 7. Twin-Bell Alarm Clock (white clock face with brass twin bells) */
    case 'alarm-clock':
      return (
        <g stroke={INK} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          {!inTray && <ellipse cx="0" cy="20" rx="16" ry="4" fill="rgba(43,29,20,0.22)" stroke="none" />}
          {/* Brass feet */}
          <line x1="-9" y1="14" x2="-13" y2="19" strokeWidth="2.6" />
          <line x1="9" y1="14" x2="13" y2="19" strokeWidth="2.6" />
          {/* Bell striker hammer */}
          <line x1="0" y1="-12" x2="0" y2="-19" strokeWidth="2.2" />
          <circle cx="0" cy="-20" r="2.2" fill={OCHRE} />
          {/* Twin bells */}
          <path d="M-19,-10 A8,8 0 0,1 -6,-19 Z" fill={OCHRE} />
          <path d="M19,-10 A8,8 0 0,0 6,-19 Z" fill={OCHRE} />
          {/* Clock body */}
          <circle cx="0" cy="2" r="15.5" fill={RUST} />
          {/* Cream clock face */}
          <circle cx="0" cy="2" r="11.5" fill="#FFFBF5" />
          {/* Dial ticks */}
          <line x1="0" y1="-7" x2="0" y2="-5" strokeWidth="1.5" />
          <line x1="0" y1="9" x2="0" y2="11" strokeWidth="1.5" />
          <line x1="-9" y1="2" x2="-7" y2="2" strokeWidth="1.5" />
          <line x1="7" y1="2" x2="9" y2="2" strokeWidth="1.5" />
          {/* Hands */}
          <line x1="0" y1="2" x2="0" y2="-4.2" strokeWidth="2.1" />
          <line x1="0" y1="2" x2="5.2" y2="4.2" strokeWidth="1.8" />
          <circle cx="0" cy="2" r="1.8" fill={AMBER} strokeWidth="1.3" />
        </g>
      );

    /* 8. Autumn Hand Bell (terracotta handle, brass bell) */
    case 'hand-bell':
      return (
        <g stroke={INK} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          {!inTray && <ellipse cx="0" cy="20" rx="16" ry="4" fill="rgba(43,29,20,0.22)" stroke="none" />}
          {/* Turned wooden terracotta handle */}
          <path d="M-3,-5 L-4,-17 C-4,-21 4,-21 4,-17 L3,-5 Z" fill={RUST} />
          <ellipse cx="0" cy="-5.5" rx="5.5" ry="2.2" fill={AMBER} />
          {/* Bell dome */}
          <path d="M-10,-3 C-10,-9 10,-9 10,-3 L15,13 C17,16 14,18 0,18 C-14,18 -17,16 -15,13 Z" fill={OCHRE} />
          {/* Highlight glint */}
          <path d="M-6,-2 L-9.5,11" stroke="#FFF8DC" strokeWidth="2.2" opacity="0.8" />
          {/* Bell rim & clapper */}
          <ellipse cx="0" cy="15.5" rx="15" ry="3.6" fill="#C98A24" />
          <circle cx="0" cy="17.5" r="3.2" fill={AMBER} />
        </g>
      );

    /* 9. Patchwork Cushion (checkered quilted cushion) */
    case 'patchwork-cushion':
      return (
        <g stroke={INK} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          {!inTray && <ellipse cx="0" cy="18" rx="20" ry="5" fill="rgba(43,29,20,0.18)" stroke="none" />}
          {/* Corner tassels */}
          <circle cx="-18" cy="-14" r="2.8" fill={OCHRE} />
          <circle cx="18" cy="-14" r="2.8" fill={OCHRE} />
          <circle cx="-18" cy="14" r="2.8" fill={OCHRE} />
          <circle cx="18" cy="14" r="2.8" fill={OCHRE} />
          {/* Pillow shape */}
          <path
            d="M-16,-14 Q0,-18 16,-14 Q20,0 16,14 Q0,18 -16,14 Q-20,0 -16,-14 Z"
            fill={CREAM}
          />
          {/* Patchwork quadrants clipped cleanly via inner shapes */}
          <path d="M-16,-14 Q-8,-16 0,-16 L0,0 L-18,0 Q-18,-7 -16,-14 Z" fill={RUST} />
          <path d="M0,-16 Q8,-16 16,-14 Q18,-7 18,0 L0,0 Z" fill={OCHRE} />
          <path d="M-18,0 L0,0 L0,16 Q-8,16 -16,14 Q-18,7 -18,0 Z" fill={SLATE} />
          <path d="M0,0 L18,0 Q18,7 16,14 Q8,16 0,16 Z" fill={AMBER} />
          {/* Stitched seams */}
          <line x1="0" y1="-15" x2="0" y2="15" stroke={CREAM} strokeWidth="1.3" strokeDasharray="2.5 2.5" />
          <line x1="-17" y1="0" x2="17" y2="0" stroke={CREAM} strokeWidth="1.3" strokeDasharray="2.5 2.5" />
          {/* Crisp outer contour */}
          <path d="M-16,-14 Q0,-18 16,-14 Q20,0 16,14 Q0,18 -16,14 Q-20,0 -16,-14 Z" fill="none" />
          {/* Center button */}
          <circle cx="0" cy="0" r="3.4" fill={CREAM} />
          <circle cx="-1" cy="0" r="0.6" fill={INK} stroke="none" />
          <circle cx="1" cy="0" r="0.6" fill={INK} stroke="none" />
        </g>
      );

    /* 10. Closed Umbrella (curved wooden crook handle) */
    case 'closed-umbrella':
      return (
        <g stroke={INK} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          {!inTray && <ellipse cx="0" cy="23" rx="9" ry="3" fill="rgba(43,29,20,0.2)" stroke="none" />}
          {/* Curved wooden crook handle at top */}
          <path d="M0,-10 L0,-18 C0,-24 9,-24 9,-18 C9,-15 7,-14 6,-15" fill="none" stroke={INK} strokeWidth="4.2" />
          <path d="M0,-10 L0,-18 C0,-24 9,-24 9,-18 C9,-15 7,-14 6,-15" fill="none" stroke="#9D5A31" strokeWidth="2.1" />
          {/* Brass tip ferrule at bottom */}
          <line x1="0" y1="16" x2="0" y2="23" strokeWidth="2.4" />
          {/* Furled canopy cone */}
          <path d="M0,-11 L-8,12 C-5,15 -2,14 0,17 C2,14 5,15 8,12 Z" fill={SLATE} />
          {/* Warm amber stripe fold */}
          <path d="M0,-11 L-2.5,14 C0,16 1,16 3,14 Z" fill={AMBER} />
          {/* Fastening strap & brass button */}
          <rect x="-5.5" y="2" width="11" height="3.8" rx="1.5" fill={OCHRE} />
          <circle cx="2.2" cy="3.9" r="1" fill={INK} stroke="none" />
        </g>
      );

    /* 11. Honey Pot & Dipper (golden jar with wooden dipper) */
    case 'honey-pot':
      return (
        <g stroke={INK} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          {!inTray && <ellipse cx="-1" cy="19" rx="16" ry="4.5" fill="rgba(43,29,20,0.2)" stroke="none" />}
          {/* Wooden honey dipper sticking diagonally out */}
          <line x1="4" y1="-8" x2="17" y2="-21" strokeWidth="3.6" stroke={INK} />
          <line x1="4" y1="-8" x2="17" y2="-21" strokeWidth="1.8" stroke="#C5884E" />
          <ellipse cx="16.5" cy="-20.5" rx="4.5" ry="3.2" transform="rotate(-45 16.5 -20.5)" fill={OCHRE} />
          {/* Ceramic pot body */}
          <path
            d="M-12,-10 C-19,-3 -19,12 -11,18 C-4,20 4,20 11,18 C19,12 19,-3 12,-10 Z"
            fill={OCHRE}
          />
          {/* Rich amber base glaze */}
          <path
            d="M-16,4 C-16,12 -11,18 0,19 C11,18 16,12 16,4 C8,8 -8,8 -16,4 Z"
            fill={AMBER}
            opacity="0.55"
            stroke="none"
          />
          {/* Honey drip over rim */}
          <path
            d="M-12,-10 C-11,-3 -7,-2 -6,-7 C-4,-1 1,1 3,-6 C6,-2 11,-4 12,-10 Z"
            fill="#F4C54F"
          />
          {/* Pot rim */}
          <ellipse cx="0" cy="-10" rx="12.5" ry="3.6" fill="#E39729" />
          {/* Cream twine & label */}
          <rect x="-8" y="3" width="16" height="8.5" rx="2.5" fill={CREAM} strokeWidth="1.4" />
          <path d="M-4,7.2 L4,7.2" stroke={RUST} strokeWidth="1.6" />
        </g>
      );

    /* 12. Garden Snail (spiral terracotta shell) */
    case 'garden-snail':
      return (
        <g stroke={INK} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          {!inTray && <ellipse cx="0" cy="15" rx="22" ry="4.5" fill="rgba(43,29,20,0.2)" stroke="none" />}
          {/* Antennae */}
          <line x1="15" y1="2" x2="19" y2="-8" strokeWidth="1.7" />
          <line x1="18" y1="4" x2="23" y2="-4" strokeWidth="1.7" />
          <circle cx="19" cy="-8.5" r="1.8" fill={OCHRE} />
          <circle cx="23.2" cy="-4.5" r="1.8" fill={OCHRE} />
          {/* Soft cream-ochre snail body */}
          <path
            d="M-22,13 C-16,10 -8,10 2,9 C10,8 14,1 18,3 C22,5 22,12 16,14 C4,16 -14,16 -22,13 Z"
            fill="#F3D9B1"
          />
          {/* Friendly eye/smile */}
          <circle cx="16.5" cy="8.5" r="1.1" fill={INK} stroke="none" />
          {/* Terracotta spiral shell */}
          <circle cx="-4" cy="0" r="13.5" fill={RUST} />
          <path
            d="M-4,0 m-1,0 a2.5,2.5 0 1,0 5,0 a5.5,5.5 0 1,0 -11,0 a8.8,8.8 0 1,0 17.2,-2.2"
            fill="none"
            stroke={OCHRE}
            strokeWidth="2.4"
          />
          <path
            d="M-4,0 m-1,0 a2.5,2.5 0 1,0 5,0 a5.5,5.5 0 1,0 -11,0 a8.8,8.8 0 1,0 17.2,-2.2"
            fill="none"
            stroke={INK}
            strokeWidth="1.3"
          />
          <circle cx="-4" cy="0" r="13.5" fill="none" />
        </g>
      );

    /* 13. Phase 2 Secret: Golden Acorn Charm */
    case 'golden-acorn':
      return (
        <g stroke={INK} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="0" cy="2" r="20" fill={OCHRE} opacity={inTray ? '0.18' : '0.32'} stroke="none" />
          {/* Brass loop ring */}
          <circle cx="0" cy="-18" r="3.8" fill="none" stroke={OCHRE} strokeWidth="2.6" />
          <circle cx="0" cy="-18" r="3.8" fill="none" stroke={INK} strokeWidth="1.2" />
          {/* Golden nut body */}
          <path d="M-12,-4 C-13,10 -6,17 0,21 C6,17 13,10 12,-4 Z" fill={OCHRE} />
          {/* Gleaming highlight */}
          <path d="M-6,1 C-6.5,8 -3.5,12 -1,14" fill="none" stroke="#FFF9DF" strokeWidth="2.4" />
          {/* Textured cap */}
          <path d="M-14,-4 C-14,-14 14,-14 14,-4 C14,-1 -14,-1 -14,-4 Z" fill={RUST} />
          <path d="M-8,-10 L-3,-3 M0,-12 L5,-3 M6,-10 L10,-4 M-10,-6 L-4,-11 M-3,-3 L5,-11 M5,-3 L11,-8" strokeWidth="1.1" opacity="0.65" />
          {/* Stem */}
          <path d="M0,-12 L1,-16" strokeWidth="2.4" />
        </g>
      );

    /* 14. Brass Pocket Compass (used in Riverside Phase 2 and Wizarding Room Phase 1) */
    case 'pocket-compass':
    case 'wiz-compass':
      return (
        <g stroke={INK} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          {!inTray && <ellipse cx="0" cy="18" rx="16" ry="4" fill="rgba(43,29,20,0.22)" stroke="none" />}
          {/* Top pendant ring */}
          <circle cx="0" cy="-19" r="4" fill="none" stroke={OCHRE} strokeWidth="2.6" />
          <circle cx="0" cy="-19" r="4" fill="none" stroke={INK} strokeWidth="1.2" />
          <rect x="-3" y="-16" width="6" height="4" rx="1" fill={OCHRE} />
          {/* Brass outer casing */}
          <circle cx="0" cy="2" r="16.5" fill={OCHRE} />
          <circle cx="0" cy="2" r="12.5" fill={CREAM} />
          {/* Cardinal notches */}
          <line x1="0" y1="-9" x2="0" y2="-6.5" strokeWidth="1.5" />
          <line x1="0" y1="10.5" x2="0" y2="13" strokeWidth="1.5" />
          <line x1="-11" y1="2" x2="-8.5" y2="2" strokeWidth="1.5" />
          <line x1="8.5" y1="2" x2="11" y2="2" strokeWidth="1.5" />
          {/* Compass needle (north terracotta, south slate) */}
          <polygon points="0,-7.5 3.5,2 -3.5,2" fill={RUST} strokeWidth="1.3" />
          <polygon points="0,11.5 3.5,2 -3.5,2" fill={SLATE} strokeWidth="1.3" />
          <circle cx="0" cy="2" r="2.2" fill={OCHRE} />
        </g>
      );

    /* 15. Phase 2 Secret: Yellow Rubber Duckling */
    case 'rubber-duckling':
      return (
        <g stroke={INK} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          {!inTray && <ellipse cx="0" cy="17" rx="18" ry="4.5" fill="rgba(43,29,20,0.2)" stroke="none" />}
          {/* Duck body */}
          <path
            d="M-18,3 C-19,13 -10,17 2,17 C13,17 18,12 18,5 C18,0 13,-2 9,-1 C8,-8 12,-16 3,-17 C-4,-18 -9,-12 -7,-4 C-11,-3 -14,-5 -17,-3 C-19,-1 -18,1 -18,3 Z"
            fill="#F5C942"
          />
          {/* Cute wing */}
          <path d="M-8,5 C-2,3 5,5 6,9 C3,12 -5,12 -8,9 Z" fill={OCHRE} />
          {/* Orange bill */}
          <path d="M9,-9 C15,-10 19,-7 17,-4 C14,-3 10,-4 8,-5 Z" fill={AMBER} />
          {/* Eye & highlight */}
          <circle cx="4.5" cy="-10" r="1.8" fill={INK} stroke="none" />
          <circle cx="5.1" cy="-10.6" r="0.6" fill="#FFFFFF" stroke="none" />
          <ellipse cx="1.5" cy="-6.8" rx="2.2" ry="1.2" fill="#E38B6D" stroke="none" opacity="0.55" />
        </g>
      );

    /* ==================== WIZARDING COMMON ROOM & APOTHECARY ITEMS ==================== */

    /* W2. Teal Potion Vial (#3E7B8C faceted flask with cork & shimmering bubbles) */
    case 'teal-potion-vial':
      return (
        <g stroke={INK} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          {!inTray && <ellipse cx="0" cy="21" rx="15" ry="4" fill="rgba(43,29,20,0.22)" stroke="none" />}
          {/* Cork stopper */}
          <path d="M-5,-22 L5,-22 L4,-14 L-4,-14 Z" fill="#C48B50" />
          {/* Glass neck & collar */}
          <rect x="-6.5" y="-14" width="13" height="3.5" rx="1.5" fill="#E8F1F3" />
          <path
            d="M-4.5,-10.5 L-4.5,-4 C-14,0 -17,9 -14,16 C-11,20 11,20 14,16 C17,9 14,0 4.5,-4 L4.5,-10.5 Z"
            fill="#E7F2F5"
            fillOpacity="0.88"
          />
          {/* Teal Lakeside-Slate liquid */}
          <path
            d="M-13.5,4 C-15,10 -12,18 0,18.5 C12,18 15,10 13.5,4 C6,7 -6,1 -13.5,4 Z"
            fill={SLATE}
            stroke="none"
          />
          {/* Sparkling bubbles & specular glass glint */}
          <circle cx="-4" cy="11" r="2.2" fill="#9BD0DD" stroke="none" />
          <circle cx="4" cy="13.5" r="1.5" fill="#9BD0DD" stroke="none" />
          <circle cx="1" cy="7.5" r="1.3" fill="#FFFDF8" stroke="none" />
          <path d="M-9,1 C-11,5 -11,10 -8,14" fill="none" stroke="#FFFFFF" strokeWidth="2.2" opacity="0.72" />
          {/* Parchment tag tied around neck */}
          <path d="M-5,-8 L5,-8" stroke={RUST} strokeWidth="1.6" />
          <rect x="4" y="-5" width="7" height="9" rx="1.5" transform="rotate(14 7 -1)" fill={CREAM} strokeWidth="1.3" />
          {/* Crisp glass outline */}
          <path
            d="M-4.5,-10.5 L-4.5,-4 C-14,0 -17,9 -14,16 C-11,20 11,20 14,16 C17,9 14,0 4.5,-4 L4.5,-10.5"
            fill="none"
          />
        </g>
      );

    /* W3. Feather Quill & Inkwell */
    case 'feather-quill':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {!inTray && <ellipse cx="-4" cy="20" rx="14" ry="4" fill="rgba(43,29,20,0.22)" stroke="none" />}
          {/* Feather plume arcing up-right */}
          <path
            d="M-4,4 C-2,-8 6,-19 21,-23 C20,-10 12,1 0,6 Z"
            fill={CREAM}
          />
          <path
            d="M4,-10 C10,-16 15,-20 21,-23 C19,-15 14,-8 7,-4 Z"
            fill={OCHRE}
            stroke="none"
          />
          <path
            d="M-4,4 C-2,-8 6,-19 21,-23 C20,-10 12,1 0,6 Z"
            fill="none"
          />
          {/* Feather notches & central shaft */}
          <path d="M-6,10 C-1,-3 8,-14 19,-21" fill="none" strokeWidth="1.5" />
          {/* Faceted glass inkwell */}
          <path d="M-15,5 L-13,18 C-9,20 -1,20 3,18 L5,5 Z" fill="#463329" />
          <path d="M-13,8 L3,8 L2,17 C-2,18.5 -8,18.5 -12,17 Z" fill={SLATE} stroke="none" opacity="0.85" />
          <path d="M-15,5 L-13,18 C-9,20 -1,20 3,18 L5,5 Z" fill="none" />
          <rect x="-11" y="1" width="12" height="4.5" rx="1.5" fill={OCHRE} />
          <line x1="-11" y1="9" x2="-10" y2="15" stroke="#FFFFFF" strokeWidth="1.8" opacity="0.55" />
        </g>
      );

    /* W4. Golden Hourglass */
    case 'golden-hourglass':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          {!inTray && <ellipse cx="0" cy="22" rx="15" ry="3.8" fill="rgba(43,29,20,0.2)" stroke="none" />}
          {/* Brass side pillars */}
          <line x1="-11" y1="-17" x2="-11" y2="17" stroke={OCHRE} strokeWidth="3.4" />
          <line x1="-11" y1="-17" x2="-11" y2="17" stroke={INK} strokeWidth="1.2" />
          <line x1="11" y1="-17" x2="11" y2="17" stroke={OCHRE} strokeWidth="3.4" />
          <line x1="11" y1="-17" x2="11" y2="17" stroke={INK} strokeWidth="1.2" />
          {/* Glass twin bulbs */}
          <path
            d="M-9,-16 C-9,-5 -2,-2 -1.5,0 C-2,2 -9,5 -9,16 L9,16 C9,5 2,2 1.5,0 C2,-2 9,-5 9,-16 Z"
            fill="#F4F7F8"
            fillOpacity="0.9"
          />
          {/* Ochre golden sand upper & lower mounds */}
          <path d="M-6.5,-9 C-4,-4 -1,-2 0,-1 C1,-2 4,-4 6.5,-9 Z" fill={OCHRE} stroke="none" />
          <line x1="0" y1="-1" x2="0" y2="12" stroke={OCHRE} strokeWidth="1.6" />
          <path d="M-8,15.5 C-5,8 5,8 8,15.5 Z" fill={AMBER} stroke="none" />
          {/* Glass outline */}
          <path
            d="M-9,-16 C-9,-5 -2,-2 -1.5,0 C-2,2 -9,5 -9,16 L9,16 C9,5 2,2 1.5,0 C2,-2 9,-5 9,-16 Z"
            fill="none"
          />
          {/* Top & bottom brass caps */}
          <rect x="-14" y="-20" width="28" height="4.5" rx="2" fill={OCHRE} />
          <rect x="-14" y="15.5" width="28" height="4.5" rx="2" fill={OCHRE} />
        </g>
      );

    /* W5. Pointed Knit Beanie */
    case 'pointed-beanie':
      return (
        <g stroke={INK} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          {!inTray && <ellipse cx="0" cy="18" rx="19" ry="4.5" fill="rgba(43,29,20,0.2)" stroke="none" />}
          {/* Drooping pointed wizard knit crown */}
          <path
            d="M-16,10 C-16,-4 -8,-16 4,-19 C11,-21 18,-17 20,-12 C12,-12 9,-8 14,10 Z"
            fill={RUST}
          />
          {/* Cozy ochre & slate horizontal knit stripes */}
          <path d="M-13,1 Q-1,-2 12,1" fill="none" stroke={OCHRE} strokeWidth="3.6" />
          <path d="M-9,-7 Q0,-9 9,-7" fill="none" stroke={SLATE} strokeWidth="3.2" />
          <path
            d="M-16,10 C-16,-4 -8,-16 4,-19 C11,-21 18,-17 20,-12 C12,-12 9,-8 14,10 Z"
            fill="none"
          />
          {/* Cream ribbed cuff */}
          <rect x="-18" y="8" width="34" height="9" rx="4.5" fill={CREAM} />
          <line x1="-10" y1="8.5" x2="-10" y2="16.5" strokeWidth="1.3" />
          <line x1="-2" y1="8.5" x2="-2" y2="16.5" strokeWidth="1.3" />
          <line x1="6" y1="8.5" x2="6" y2="16.5" strokeWidth="1.3" />
          {/* Fluffy pom-pom on tip */}
          <circle cx="21" cy="-12" r="4.8" fill={CREAM} />
        </g>
      );

    /* W6. Brass Key */
    case 'brass-key':
      return (
        <g stroke={INK} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          {!inTray && <ellipse cx="0" cy="14" rx="22" ry="4" fill="rgba(43,29,20,0.2)" stroke="none" />}
          {/* Key shaft */}
          <rect x="-6" y="-2.5" width="27" height="5" rx="2" fill={OCHRE} />
          {/* Ornate key teeth */}
          <path d="M10,2.5 L10,10 L14,10 L14,6 L17,6 L17,10 L21,10 L21,2.5 Z" fill={OCHRE} />
          {/* Ornate trefoil bow handle */}
          <circle cx="-13" cy="0" r="10.5" fill={OCHRE} />
          <circle cx="-13" cy="0" r="5" fill={inTray ? '#FFFBF5' : '#A6683C'} />
          {/* Collar ring & highlight */}
          <rect x="-4" y="-5" width="3.5" height="10" rx="1.5" fill={AMBER} />
          <line x1="2" y1="-0.5" x2="18" y2="-0.5" stroke="#FFF8DC" strokeWidth="1.4" />
        </g>
      );

    /* W7. Crescent Moon Charm */
    case 'crescent-charm':
      return (
        <g stroke={INK} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="0" cy="2" r="20" fill={OCHRE} opacity={inTray ? '0.18' : '0.28'} stroke="none" />
          {/* Hanging bail ring */}
          <circle cx="0" cy="-19" r="3.6" fill="none" stroke={OCHRE} strokeWidth="2.4" />
          <circle cx="0" cy="-19" r="3.6" fill="none" stroke={INK} strokeWidth="1.1" />
          {/* Sculpted golden crescent */}
          <path
            d="M8,-15 C-7,-15 -17,-3 -14,10 C-11,20 3,23 14,15 C3,16 -4,9 -4,-1 C-4,-8 1,-13 8,-15 Z"
            fill={OCHRE}
          />
          {/* Dangling tiny charm star inside crescent curve */}
          <line x1="5" y1="-6" x2="5" y2="1" stroke={INK} strokeWidth="1.2" />
          <path
            d="M5,-1 L6.6,2.8 L10.5,3.2 L7.4,5.6 L8.4,9.5 L5,7.3 L1.6,9.5 L2.6,5.6 L-0.5,3.2 L3.4,2.8 Z"
            fill="#FFF8DC"
            strokeWidth="1.3"
          />
        </g>
      );

    /* W8. Herb Mortar & Pestle */
    case 'mortar-pestle':
      return (
        <g stroke={INK} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          {!inTray && <ellipse cx="0" cy="19" rx="19" ry="4.5" fill="rgba(43,29,20,0.22)" stroke="none" />}
          {/* Diagonal pestle sticking out of bowl */}
          <path
            d="M2,0 L16,-19 C19,-22 23,-19 20,-15 L8,3 Z"
            fill="#C79258"
          />
          {/* Fresh sage/slate herb leaves poking out */}
          <path d="M-12,-4 Q-16,-14 -6,-12 Q-4,-4 -12,-4 Z" fill="#5A7A58" />
          <path d="M-4,-5 Q-2,-16 6,-11 Q2,-3 -4,-5 Z" fill={SLATE} />
          {/* Heavy stoneware mortar bowl */}
          <path
            d="M-19,-4 C-19,10 -12,17 -9,18 L9,18 C12,17 19,10 19,-4 Z"
            fill="#E3D3BE"
          />
          <path d="M-16,4 C-6,8 6,8 16,4" fill="none" stroke={RUST} strokeWidth="2.2" opacity="0.7" />
          {/* Rim & foot */}
          <ellipse cx="0" cy="-4" rx="19" ry="4.5" fill="#EFE4D2" />
          <ellipse cx="0" cy="-4" rx="14" ry="2.6" fill="#6F5744" stroke="none" />
          <rect x="-11" y="16" width="22" height="4" rx="2" fill="#C9B49B" />
        </g>
      );

    /* W9. Folded Star Scroll */
    case 'star-scroll':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          {!inTray && <ellipse cx="0" cy="16" rx="21" ry="4.5" fill="rgba(43,29,20,0.2)" stroke="none" />}
          {/* Rolled parchment cylinder */}
          <path
            d="M-21,-7 L15,-13 C20,-13 22,-4 21,4 L-15,10 C-20,10 -23,1 -21,-7 Z"
            fill={CREAM}
          />
          {/* Spiral rolled end */}
          <ellipse cx="-18" cy="1.5" rx="4.5" ry="8.5" fill="#EBD8BA" />
          <path d="M-18,1.5 m-1,0 a2,3.5 0 1,0 2.5,0" fill="none" strokeWidth="1.3" />
          {/* Terracotta ribbon band & tails */}
          <path d="M-4,-10 L2,7" stroke={RUST} strokeWidth="5.2" />
          <path d="M-4,-10 L2,7" stroke={INK} strokeWidth="1.1" />
          <path d="M0,7 L-5,17 L1,14 M2,7 L8,16 L4,12" fill="none" stroke={RUST} strokeWidth="2.4" />
          {/* Golden wax star seal */}
          <circle cx="0" cy="-1" r="6.2" fill={OCHRE} />
          <path
            d="M0,-5 L1.3,-1.5 L4.8,-1.2 L2,1 L2.9,4.3 L0,2.4 L-2.9,4.3 L-2,1 L-4.8,-1.2 L-1.3,-1.5 Z"
            fill="#FFFBF5"
            strokeWidth="1"
          />
        </g>
      );

    /* W10. Mini Lantern */
    case 'mini-lantern':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="0" cy="3" r="21" fill={OCHRE} opacity={inTray ? '0.18' : '0.34'} stroke="none" />
          {/* Top hanging ring */}
          <circle cx="0" cy="-21" r="3.5" fill="none" strokeWidth="2" />
          {/* Cap hood */}
          <path d="M-12,-11 C-9,-18 9,-18 12,-11 Z" fill="#4A3528" />
          {/* Glass lantern chamber */}
          <rect x="-11" y="-11" width="22" height="26" rx="2" fill="#FFF3CE" />
          {/* Warm candle & flame inside */}
          <rect x="-3.5" y="4" width="7" height="10" rx="1" fill={CREAM} strokeWidth="1.3" />
          <g className="anim-flicker">
            <path d="M0,-6 C3.6,-1.5 3.6,3 0,4.5 C-3.6,3 -3.6,-1.5 0,-6 Z" fill={AMBER} stroke="none" />
            <path d="M0,-3.5 C1.8,-0.5 1.8,2.5 0,3.5 C-1.8,2.5 -1.8,-0.5 0,-3.5 Z" fill="#FFF8DC" stroke="none" />
          </g>
          {/* Lantern cage struts & base */}
          <rect x="-11" y="-11" width="22" height="26" rx="2" fill="none" />
          <line x1="-4" y1="-11" x2="-4" y2="15" strokeWidth="1.4" />
          <line x1="4" y1="-11" x2="4" y2="15" strokeWidth="1.4" />
          <rect x="-14" y="15" width="28" height="4.5" rx="2" fill="#4A3528" />
        </g>
      );

    /* W11. Monocle / Eyeglass */
    case 'monocle-eyeglass':
      return (
        <g stroke={INK} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          {/* Delicate draped brass chain */}
          <path
            d="M12,4 C20,10 18,22 6,21 C-2,20 -4,14 0,11"
            fill="none"
            stroke={OCHRE}
            strokeWidth="2.4"
            strokeDasharray="3 2.5"
          />
          <path
            d="M12,4 C20,10 18,22 6,21 C-2,20 -4,14 0,11"
            fill="none"
            stroke={INK}
            strokeWidth="0.9"
            strokeDasharray="3 2.5"
          />
          {/* Brass rim & tinted glass lens */}
          <circle cx="-3" cy="-2" r="14.5" fill={OCHRE} />
          <circle cx="-3" cy="-2" r="11" fill="#D5EAEE" fillOpacity="0.88" />
          {/* Specular lens glint */}
          <path d="M-9,-7 L-2,-11 M-10,-2 L1,-9" stroke="#FFFFFF" strokeWidth="2.2" opacity="0.85" />
          {/* Side chain clasp */}
          <circle cx="12" cy="1" r="2.6" fill={OCHRE} />
        </g>
      );

    /* W12. Sleeping Cat Figurine */
    case 'cat-figurine':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          {!inTray && <ellipse cx="0" cy="15" rx="21" ry="4.5" fill="rgba(43,29,20,0.22)" stroke="none" />}
          {/* Curled glazed ceramic body */}
          <path
            d="M-19,12 C-21,0 -13,-10 0,-10 C12,-10 20,-1 19,10 C18,16 10,17 0,17 C-12,17 -18,16 -19,12 Z"
            fill={CREAM}
          />
          {/* Warm amber tabby patches */}
          <path d="M-14,0 C-9,-7 0,-9 6,-6 C3,0 -4,4 -14,0 Z" fill={AMBER} stroke="none" />
          <path d="M7,4 C14,2 18,6 16,12 C11,14 6,11 7,4 Z" fill={OCHRE} stroke="none" />
          <path
            d="M-19,12 C-21,0 -13,-10 0,-10 C12,-10 20,-1 19,10 C18,16 10,17 0,17 C-12,17 -18,16 -19,12 Z"
            fill="none"
          />
          {/* Cat head tucked on paws */}
          <circle cx="-8" cy="4" r="9" fill={CREAM} />
          {/* Pointed ears */}
          <polygon points="-15,-2 -13,-11 -7,-4" fill={AMBER} />
          <polygon points="-4,-4 1,-11 2,-1" fill={CREAM} />
          {/* Peaceful closed sleeping eyes */}
          <path d="M-13,4 Q-11,6 -9,4 M-6,4 Q-4,6 -2,4" fill="none" strokeWidth="1.5" />
          <circle cx="-7.5" cy="7" r="1" fill={RUST} stroke="none" />
          {/* Curled tail wrapping front */}
          <path d="M16,12 C12,17 2,17 -4,14" fill="none" stroke={AMBER} strokeWidth="4.2" />
          <path d="M16,12 C12,17 2,17 -4,14" fill="none" stroke={INK} strokeWidth="1.5" />
        </g>
      );

    /* W13. Phase 2 Secret: Starlight Crystal */
    case 'starlight-crystal':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="0" cy="0" r="22" fill={OCHRE} opacity={inTray ? '0.2' : '0.38'} stroke="none" />
          {/* Left side crystal shard */}
          <polygon points="-16,16 -19,-2 -10,-12 -4,16" fill={SLATE} />
          {/* Right side crystal shard */}
          <polygon points="4,16 11,-10 19,-1 15,16" fill="#5A9CAE" />
          {/* Tall center starlight prism */}
          <polygon points="-8,18 -9,-8 0,-22 9,-8 8,18" fill="#8CC5D4" />
          <polygon points="0,-22 9,-8 8,18 0,18" fill={SLATE} opacity="0.55" stroke="none" />
          <polygon points="-8,18 -9,-8 0,-22 9,-8 8,18" fill="none" />
          {/* Golden inner starlight glint */}
          <path
            d="M0,-12 L2,-4 L9,-2 L2,0 L0,8 L-2,0 L-9,-2 L-2,-4 Z"
            fill="#FFF8DC"
            stroke={OCHRE}
            strokeWidth="1.1"
          />
        </g>
      );

    /* W14. Phase 2 Secret: Tiny Brass Bell */
    case 'tiny-brass-bell':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          {/* Terracotta ribbon bow on top */}
          <path d="M0,-12 C-9,-18 -13,-10 -5,-7 Z" fill={RUST} />
          <path d="M0,-12 C9,-18 13,-10 5,-7 Z" fill={RUST} />
          <circle cx="0" cy="-12" r="2.6" fill={AMBER} />
          {/* Ornate miniature brass bell */}
          <path
            d="M-9,-6 C-9,-12 9,-12 9,-6 L14,12 C16,15 12,17 0,17 C-12,17 -16,15 -14,12 Z"
            fill={OCHRE}
          />
          <path d="M-5,-4 L-8,10" stroke="#FFF8DC" strokeWidth="2.2" opacity="0.85" />
          <ellipse cx="0" cy="14.5" rx="14" ry="3.2" fill="#C98A24" />
          <circle cx="0" cy="17.5" r="3" fill={AMBER} />
        </g>
      );

    /* W15. Phase 2 Secret: Glow Vial */
    case 'glow-vial':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="0" cy="2" r="22" fill={OCHRE} opacity={inTray ? '0.24' : '0.42'} stroke="none" />
          {/* Cork */}
          <path d="M-4.5,-22 L4.5,-22 L3.8,-15 L-3.8,-15 Z" fill="#C48B50" />
          {/* Slim cylindrical apothecary phial */}
          <rect x="-8.5" y="-15" width="17" height="34" rx="8" fill="#FFF8E2" />
          {/* Radiant golden elixir inside */}
          <path
            d="M-7,-3 L7,-3 L7,11 C7,15 4,17.5 0,17.5 C-4,17.5 -7,15 -7,11 Z"
            fill={OCHRE}
            stroke="none"
          />
          {/* Floating light motes */}
          <circle cx="-2" cy="5" r="2" fill="#FFFDF8" stroke="none" />
          <circle cx="3" cy="10" r="1.4" fill="#FFFDF8" stroke="none" />
          <circle cx="1" cy="0" r="1.3" fill="#FFFDF8" stroke="none" />
          {/* Outer glass contour & rim */}
          <rect x="-8.5" y="-15" width="17" height="34" rx="8" fill="none" />
          <rect x="-6.5" y="-16" width="13" height="3.5" rx="1.5" fill={CREAM} />
        </g>
      );
  }
};

interface CoverPropArtworkProps {
  id: CoverPropId;
  isOpened: boolean;
}

/**
 * Interactive Phase 2 cover props (closed state wiggles gently; opened state reveals the hidden item).
 */
export const CoverPropArtwork: React.FC<CoverPropArtworkProps> = ({ id, isOpened }) => {
  switch (id) {
    /* 1. Raked Leaf Heap -> scatters outward to reveal Golden Acorn Charm */
    case 'cover-leaf-heap':
      if (isOpened) {
        return (
          <g stroke={INK} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            {/* Cleared warm dirt & scattered leaves ring */}
            <ellipse cx="0" cy="4" rx="26" ry="14" fill="#C9A87E" stroke="none" opacity="0.55" />
            <g transform="translate(-34,-12) rotate(-25)">
              <path d="M-10,0 Q0,-10 10,0 Q0,8 -10,0 Z" fill={AMBER} />
              <line x1="-8" y1="0" x2="8" y2="0" strokeWidth="1" />
            </g>
            <g transform="translate(32,-14) rotate(32)">
              <path d="M-11,0 Q0,-9 11,0 Q0,8 -11,0 Z" fill={OCHRE} />
              <line x1="-8" y1="0" x2="8" y2="0" strokeWidth="1" />
            </g>
            <g transform="translate(-26,18) rotate(18)">
              <path d="M-10,0 Q0,-8 10,0 Q0,7 -10,0 Z" fill={RUST} />
            </g>
            <g transform="translate(30,15) rotate(-20)">
              <path d="M-10,0 Q0,-9 10,0 Q0,8 -10,0 Z" fill={AMBER} />
            </g>
          </g>
        );
      }
      return (
        <g className="anim-cover-wiggle" stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="0" cy="18" rx="40" ry="11" fill="rgba(43,29,20,0.22)" stroke="none" />
          {/* Lush layered mound of autumn leaves */}
          <path d="M-38,14 C-34,-8 -14,-22 2,-20 C20,-22 36,-4 38,14 C22,22 -22,22 -38,14 Z" fill={RUST} />
          <path d="M-30,13 C-26,-5 -10,-16 4,-14 C18,-15 30,-2 32,12 C16,18 -16,18 -30,13 Z" fill={AMBER} />
          <path d="M-20,10 C-14,-4 -2,-11 10,-8 C20,-6 24,4 22,12 C8,15 -10,15 -20,10 Z" fill={OCHRE} />
          {/* Individual leaf detail curves */}
          <path d="M-18,4 Q-10,-4 -4,4 M4,-4 Q12,-10 18,-1 M-6,12 Q4,4 12,12" fill="none" strokeWidth="1.5" />
          {/* Tiny fluttering cue leaf on top */}
          <path d="M-3,-20 Q4,-28 11,-21 Q4,-16 -3,-20 Z" fill={OCHRE} />
        </g>
      );

    /* 2. Wicker Picnic Hamper -> lid flips back to reveal Brass Pocket Compass */
    case 'cover-picnic-hamper':
      if (isOpened) {
        return (
          <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <ellipse cx="0" cy="20" rx="32" ry="8" fill="rgba(43,29,20,0.22)" stroke="none" />
            {/* Flipped-open wicker lid tilted behind basket */}
            <path d="M-28,-6 L-34,-28 L24,-30 L28,-8 Z" fill="#C9965B" />
            <path d="M-26,-8 L-30,-25 L21,-27 L25,-9 Z" fill={CREAM} strokeWidth="1.2" />
            {/* Subtle gingham lining inside open lid */}
            <line x1="-22" y1="-25" x2="-18" y2="-9" stroke={RUST} strokeWidth="2.5" opacity="0.45" />
            <line x1="-6" y1="-26" x2="-3" y2="-9" stroke={RUST} strokeWidth="2.5" opacity="0.45" />
            <line x1="10" y1="-26" x2="12" y2="-9" stroke={RUST} strokeWidth="2.5" opacity="0.45" />
            {/* Open basket interior cavity */}
            <ellipse cx="0" cy="-6" rx="28" ry="8" fill="#5D3A21" />
            {/* Basket lower front body (rendered behind or framing the compass) */}
            <path d="M-28,-6 L-24,18 C-12,22 12,22 24,18 L28,-6 C12,-1 -12,-1 -28,-6 Z" fill="#D5A060" />
            <line x1="-26" y1="3" x2="26" y2="3" strokeWidth="1.3" opacity="0.6" />
            <line x1="-25" y1="11" x2="25" y2="11" strokeWidth="1.3" opacity="0.6" />
          </g>
        );
      }
      return (
        <g className="anim-cover-wiggle" stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="0" cy="20" rx="32" ry="8" fill="rgba(43,29,20,0.22)" stroke="none" />
          {/* Wicker body */}
          <path d="M-28,-8 L-24,18 C-12,22 12,22 24,18 L28,-8 Z" fill="#D5A060" />
          {/* Woven wicker pattern lines */}
          <line x1="-26" y1="1" x2="26" y2="1" strokeWidth="1.2" opacity="0.65" />
          <line x1="-25" y1="9" x2="25" y2="9" strokeWidth="1.2" opacity="0.65" />
          <line x1="-14" y1="-7" x2="-12" y2="19" strokeWidth="1.2" opacity="0.6" />
          <line x1="0" y1="-7" x2="0" y2="20" strokeWidth="1.2" opacity="0.6" />
          <line x1="14" y1="-7" x2="12" y2="19" strokeWidth="1.2" opacity="0.6" />
          {/* Closed lid */}
          <rect x="-30" y="-15" width="60" height="10" rx="4" fill="#C48B4B" />
          {/* Leather straps & brass buckles */}
          <rect x="-18" y="-15" width="6" height="26" rx="1.5" fill={RUST} />
          <rect x="12" y="-15" width="6" height="26" rx="1.5" fill={RUST} />
          <rect x="-19" y="-3" width="8" height="5" rx="1" fill={OCHRE} />
          <rect x="11" y="-3" width="8" height="5" rx="1" fill={OCHRE} />
          {/* Carry handle */}
          <path d="M-9,-15 C-9,-24 9,-24 9,-15" fill="none" stroke={INK} strokeWidth="3.2" />
          <path d="M-9,-15 C-9,-24 9,-24 9,-15" fill="none" stroke={RUST} strokeWidth="1.5" />
        </g>
      );

    /* 3. Canvas Boat Tarp -> folds back to reveal Yellow Rubber Duckling */
    case 'cover-boat-tarp':
      if (isOpened) {
        return (
          <g stroke={INK} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            {/* Rolled canvas tarp neatly folded to the left bow */}
            <path d="M-46,-6 C-42,-16 -24,-18 -20,-6 C-18,6 -22,18 -34,18 C-46,16 -48,4 -46,-6 Z" fill="#EFE4D2" />
            <path d="M-38,-12 C-32,-4 -30,6 -36,16" fill="none" strokeWidth="1.4" />
            <path d="M-29,-13 C-24,-3 -24,6 -27,15" fill="none" strokeWidth="1.4" />
            {/* Tie cord */}
            <path d="M-45,2 Q-33,7 -21,1" fill="none" stroke={RUST} strokeWidth="2.2" />
          </g>
        );
      }
      return (
        <g className="anim-cover-wiggle" stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {/* Draped weatherproof cream/slate canvas tarp */}
          <path
            d="M-38,-4 C-22,-22 14,-22 36,-4 C40,6 32,18 14,19 C-6,21 -26,18 -36,10 C-40,5 -40,0 -38,-4 Z"
            fill="#EFE4D2"
          />
          {/* Terracotta stripe hem */}
          <path d="M-35,6 C-16,14 14,15 33,6" fill="none" stroke={SLATE} strokeWidth="3" opacity="0.65" />
          {/* Soft cloth folds */}
          <path d="M-18,-10 C-10,0 -8,8 -14,15" fill="none" strokeWidth="1.4" opacity="0.7" />
          <path d="M6,-12 C12,-2 14,6 10,16" fill="none" strokeWidth="1.4" opacity="0.7" />
          {/* Brass grommets & corner rope */}
          <circle cx="-26" cy="5" r="2.2" fill={OCHRE} />
          <circle cx="24" cy="4" r="2.2" fill={OCHRE} />
          <path d="M26,5 Q34,12 31,19" fill="none" stroke={RUST} strokeWidth="1.8" />
        </g>
      );

    /* ==================== WIZARDING COMMON ROOM COVER PROPS ==================== */

    /* W-Cover 1. Wooden Trunk Lid -> flips open to reveal Starlight Crystal */
    case 'cover-trunk-lid':
      if (isOpened) {
        return (
          <g stroke={INK} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <ellipse cx="0" cy="26" rx="44" ry="10" fill="rgba(43,29,20,0.24)" stroke="none" />
            {/* Flipped-back hinged trunk lid */}
            <path d="M-38,-6 L-44,-36 L44,-36 L38,-6 Z" fill="#6E4427" />
            <path d="M-34,-9 L-39,-31 L39,-31 L34,-9 Z" fill="#3E5E6B" strokeWidth="1.3" />
            {/* Open velvet interior recess */}
            <rect x="-38" y="-8" width="76" height="14" rx="3" fill="#2A4652" />
            {/* Lower wooden trunk front framing the crystal */}
            <rect x="-40" y="2" width="80" height="24" rx="4" fill="#8C5632" />
            <rect x="-24" y="2" width="8" height="24" fill={RUST} />
            <rect x="16" y="2" width="8" height="24" fill={RUST} />
            <rect x="-6" y="2" width="12" height="8" rx="1.5" fill={OCHRE} />
          </g>
        );
      }
      return (
        <g className="anim-cover-wiggle" stroke={INK} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="0" cy="26" rx="44" ry="10" fill="rgba(43,29,20,0.24)" stroke="none" />
          {/* Closed oak steamer trunk */}
          <rect x="-40" y="-12" width="80" height="38" rx="5" fill="#8C5632" />
          {/* Domed trunk lid */}
          <path d="M-41,-10 C-41,-22 41,-22 41,-10 L41,-2 L-41,-2 Z" fill="#734526" />
          {/* Leather straps & brass corner brackets */}
          <rect x="-24" y="-19" width="8" height="45" rx="1.5" fill={RUST} />
          <rect x="16" y="-19" width="8" height="45" rx="1.5" fill={RUST} />
          <rect x="-40" y="-12" width="8" height="8" fill={OCHRE} />
          <rect x="32" y="-12" width="8" height="8" fill={OCHRE} />
          <rect x="-40" y="18" width="8" height="8" fill={OCHRE} />
          <rect x="32" y="18" width="8" height="8" fill={OCHRE} />
          {/* Center brass latch */}
          <rect x="-6.5" y="-6" width="13" height="11" rx="2" fill={OCHRE} />
          <circle cx="0" cy="0" r="1.6" fill={INK} stroke="none" />
        </g>
      );

    /* W-Cover 2. Hanging Dried Herb Bundle -> swings/parts to reveal Tiny Brass Bell */
    case 'cover-herb-bundle':
      if (isOpened) {
        return (
          <g stroke={INK} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            {/* Twine knot at beam */}
            <line x1="0" y1="-34" x2="0" y2="-18" stroke="#B68A55" strokeWidth="2.4" />
            {/* Left parted sprig cluster */}
            <g transform="translate(-26, 2) rotate(26)">
              <path d="M0,-22 C-10,-6 -12,12 -4,24 C4,12 6,-6 0,-22 Z" fill="#5D7452" />
              <circle cx="-4" cy="14" r="3.5" fill={OCHRE} />
              <circle cx="2" cy="8" r="3" fill={RUST} />
            </g>
            {/* Right parted sprig cluster */}
            <g transform="translate(26, 2) rotate(-26)">
              <path d="M0,-22 C-6,-6 -4,12 4,24 C12,12 10,-6 0,-22 Z" fill="#4E6648" />
              <circle cx="4" cy="14" r="3.5" fill={OCHRE} />
              <circle cx="-2" cy="8" r="3" fill="#7D6B94" />
            </g>
          </g>
        );
      }
      return (
        <g className="anim-cover-wiggle" stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {/* Hanging twine */}
          <line x1="0" y1="-36" x2="0" y2="-18" stroke="#B68A55" strokeWidth="2.6" />
          {/* Lush tied upside-down dried herb bouquet */}
          <path d="M-6,-20 C-22,-4 -26,18 -12,30 C-4,22 0,14 0,6 C0,14 4,22 12,30 C26,18 22,-4 6,-20 Z" fill="#5B7351" />
          <path d="M0,-18 C-10,0 -10,20 0,32 C10,20 10,0 0,-18 Z" fill="#6F8960" />
          {/* Dried lavender & golden marigold blooms */}
          <circle cx="-11" cy="14" r="4" fill="#8C74A3" />
          <circle cx="11" cy="12" r="4" fill={OCHRE} />
          <circle cx="0" cy="22" r="4.2" fill={AMBER} />
          <circle cx="-5" cy="4" r="3.2" fill={OCHRE} />
          <circle cx="6" cy="2" r="3.2" fill={RUST} />
          {/* Terracotta twine bow binding stems */}
          <rect x="-9" y="-21" width="18" height="6" rx="2" fill={RUST} />
        </g>
      );

    /* W-Cover 3. Stack of Spellbooks -> shifts apart to reveal Glow Vial */
    case 'cover-spellbook-stack':
      if (isOpened) {
        return (
          <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            {/* Shifted left spellbook */}
            <g transform="translate(-38, 8) rotate(-14)">
              <rect x="-18" y="-8" width="36" height="16" rx="3" fill={RUST} />
              <rect x="-14" y="-5" width="28" height="10" fill={CREAM} strokeWidth="1.2" />
            </g>
            {/* Shifted right spellbook */}
            <g transform="translate(38, 10) rotate(16)">
              <rect x="-18" y="-8" width="36" height="16" rx="3" fill={SLATE} />
              <rect x="-14" y="-5" width="28" height="10" fill={CREAM} strokeWidth="1.2" />
            </g>
            {/* Bottom flat base tome */}
            <rect x="-32" y="18" width="64" height="10" rx="3" fill="#6E4427" />
          </g>
        );
      }
      return (
        <g className="anim-cover-wiggle" stroke={INK} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="0" cy="26" rx="40" ry="9" fill="rgba(43,29,20,0.22)" stroke="none" />
          {/* Bottom heavy walnut tome */}
          <rect x="-36" y="10" width="72" height="15" rx="3.5" fill="#6E4427" />
          <rect x="-30" y="13" width="60" height="9" fill={CREAM} strokeWidth="1.2" />
          <rect x="-36" y="10" width="14" height="15" rx="2" fill="#57341D" />
          {/* Middle lakeside-slate spellbook */}
          <rect x="-32" y="-4" width="66" height="14" rx="3.5" fill={SLATE} />
          <rect x="-26" y="-1" width="54" height="8" fill={CREAM} strokeWidth="1.2" />
          <rect x="-32" y="-4" width="13" height="14" rx="2" fill="#2E5F6E" />
          <circle cx="-25.5" cy="3" r="2.2" fill={OCHRE} strokeWidth="1.2" />
          {/* Top terracotta grimoire with golden clasp */}
          <rect x="-28" y="-18" width="58" height="14" rx="3.5" fill={RUST} />
          <rect x="-22" y="-15" width="46" height="8" fill={CREAM} strokeWidth="1.2" />
          <rect x="-28" y="-18" width="12" height="14" rx="2" fill="#92361A" />
          <rect x="6" y="-14" width="6" height="6" rx="1" fill={OCHRE} />
        </g>
      );
  }
};
