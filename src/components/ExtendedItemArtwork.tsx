import React from 'react';
import { CoverPropId, ItemId } from '../data/sceneManifest';

const INK = '#2B1D14';
const CREAM = '#FDF6EC';
const AMBER = '#D96B27';
const OCHRE = '#E8A838';
const RUST = '#B84A27';
const SLATE = '#3E7B8C';
const SAGE = '#6F8E5D';
const WOOD = '#8C5632';
const TAN = '#C99259';

interface ExtendedItemArtworkProps {
  id: ItemId;
  inTray?: boolean;
}

/**
 * Hand-inked vector illustrations for all 11 extended dioramas (165 items).
 * Canonical coordinate space: centered at (0, 0), fits within [-28, 28] x [-28, 28].
 */
export const ExtendedItemArtwork: React.FC<ExtendedItemArtworkProps> = ({ id, inTray = false }) => {
  switch (id) {
    /* ==================== 1. AUTUMN HOMESTEAD FARM ==================== */
    case 'farm-rooster-vane':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <line x1="0" y1="-4" x2="0" y2="23" strokeWidth="2.2" />
          <line x1="-13" y1="12" x2="13" y2="12" strokeWidth="2" />
          <path d="M-9,18 L9,18" strokeWidth="2.2" />
          {/* Rooster silhouette */}
          <path d="M-8,2 C-8,-6 -2,-11 4,-10 C6,-13 10,-12 10,-8 C14,-6 14,1 8,4 L-4,4 C-9,4 -14,0 -17,-6 C-12,-5 -9,-2 -8,2 Z" fill={OCHRE} />
          <path d="M4,-10 C5,-15 9,-15 10,-10" fill={RUST} />
          <polygon points="10,-8 15,-6 10,-4" fill={AMBER} />
          <circle cx="7" cy="-7" r="1.2" fill={INK} stroke="none" />
        </g>
      );

    case 'farm-windmill':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {/* Timber tower */}
          <polygon points="-10,22 -5,-6 5,-6 10,22" fill={TAN} />
          <line x1="-8" y1="14" x2="8" y2="14" strokeWidth="1.5" />
          <line x1="-6" y1="5" x2="6" y2="5" strokeWidth="1.5" />
          <path d="M-7,-6 L0,-14 L7,-6 Z" fill={RUST} />
          {/* 4 Windmill sails */}
          <g transform="translate(0,-6)">
            {[25, 115, 205, 295].map((deg) => (
              <g key={deg} transform={`rotate(${deg})`}>
                <rect x="-2.2" y="-21" width="4.4" height="17" rx="1" fill={CREAM} />
                <line x1="0" y1="-21" x2="0" y2="0" strokeWidth="1.3" />
              </g>
            ))}
            <circle cx="0" cy="0" r="3" fill={OCHRE} />
          </g>
        </g>
      );

    case 'farm-tractor':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-18" y="-2" width="24" height="12" rx="3" fill={RUST} />
          <rect x="2" y="-14" width="14" height="14" rx="2.5" fill={AMBER} />
          <rect x="5" y="-11" width="8" height="7" rx="1" fill="#CBE2E6" />
          <path d="M-12,-2 L-12,-12 L-9,-12" fill="none" strokeWidth="2.4" />
          {/* Wheels */}
          <circle cx="9" cy="11" r="9.5" fill="#3B271D" />
          <circle cx="9" cy="11" r="4.2" fill={OCHRE} />
          <circle cx="-13" cy="14" r="6" fill="#3B271D" />
          <circle cx="-13" cy="14" r="2.4" fill={OCHRE} />
        </g>
      );

    case 'farm-sheep':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <line x1="-10" y1="10" x2="-10" y2="20" strokeWidth="2.6" />
          <line x1="-4" y1="11" x2="-4" y2="20" strokeWidth="2.6" />
          <line x1="6" y1="11" x2="6" y2="20" strokeWidth="2.6" />
          <line x1="12" y1="10" x2="12" y2="20" strokeWidth="2.6" />
          {/* Fluffy wool body */}
          <path d="M-16,4 C-20,-6 -11,-14 -2,-12 C4,-16 14,-13 16,-4 C21,2 17,12 8,12 L-10,12 C-17,12 -19,7 -16,4 Z" fill={CREAM} />
          {/* Dark face & floppy ears */}
          <ellipse cx="-14" cy="-2" rx="6.5" ry="7.5" fill="#4A3528" />
          <ellipse cx="-20" cy="-4" rx="3.5" ry="2" fill="#4A3528" transform="rotate(-25 -20 -4)" />
          <circle cx="-16" cy="-3.5" r="1.3" fill={CREAM} stroke="none" />
          <circle cx="-13" cy="-9" r="3.5" fill={CREAM} />
        </g>
      );

    case 'farm-cows':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-11,11 L-11,21 M-5,11 L-5,21 M7,11 L7,21 M13,11 L13,21" strokeWidth="2.4" />
          <rect x="-15" y="-5" width="30" height="18" rx="7" fill={CREAM} />
          <path d="M-3,-4 C2,-4 6,1 3,6 C0,9 -5,6 -3,-4 Z" fill="#4A3222" stroke="none" />
          <path d="M8,0 C12,0 14,5 12,10 L6,10 Z" fill="#4A3222" stroke="none" />
          <rect x="-15" y="-5" width="30" height="18" rx="7" fill="none" />
          {/* Head & horns */}
          <ellipse cx="-15" cy="-4" rx="7" ry="8" fill={CREAM} />
          <ellipse cx="-15" cy="1" rx="5.5" ry="4" fill="#F2C8B8" />
          <path d="M-20,-11 L-22,-16 M-10,-11 L-8,-16" stroke={OCHRE} strokeWidth="2.4" />
          <circle cx="-17" cy="-5" r="1.4" fill={INK} stroke="none" />
        </g>
      );

    case 'farm-scarecrow':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <line x1="0" y1="8" x2="0" y2="23" strokeWidth="2.6" />
          <line x1="-18" y1="-2" x2="18" y2="-2" strokeWidth="2.4" />
          {/* Shirt & overalls */}
          <path d="M-14,-5 L14,-5 L10,12 L-10,12 Z" fill={AMBER} />
          <rect x="-7" y="1" width="14" height="12" rx="2" fill={SLATE} />
          {/* Pumpkin/burlap head & straw hat */}
          <circle cx="0" cy="-12" r="7.5" fill="#F0D8B3" />
          <circle cx="-2.5" cy="-12.5" r="1.1" fill={INK} stroke="none" />
          <circle cx="2.5" cy="-12.5" r="1.1" fill={INK} stroke="none" />
          <path d="M-3,-9 Q0,-7 3,-9" fill="none" strokeWidth="1.2" />
          <ellipse cx="0" cy="-17" rx="13" ry="3.2" fill={OCHRE} />
          <path d="M-7,-17 L-5,-25 L5,-25 L7,-17 Z" fill={OCHRE} />
        </g>
      );

    case 'farm-wheelbarrow':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {/* Pumpkin & apples inside */}
          <ellipse cx="-2" cy="-5" rx="9" ry="7" fill={AMBER} />
          <circle cx="8" cy="-4" r="4.5" fill={RUST} />
          {/* Tray */}
          <path d="M-18,-2 L16,-4 L11,10 L-11,10 Z" fill={SLATE} />
          <path d="M-24,-3 L-16,-2 M-10,10 L-13,18 M11,9 L17,13" stroke={WOOD} strokeWidth="2.4" />
          <circle cx="17" cy="14" r="6.5" fill="#4A3222" />
          <circle cx="17" cy="14" r="2.5" fill={OCHRE} />
        </g>
      );

    case 'farm-pond-boat':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {inTray && <path d="M-22,15 Q0,20 22,15" fill="none" stroke={SLATE} strokeWidth="2.4" opacity="0.8" />}
          <path d="M-23,1 L23,1 C20,12 12,15 0,15 C-12,15 -20,12 -23,1 Z" fill={TAN} />
          <line x1="-17" y1="6" x2="17" y2="6" strokeWidth="1.3" />
          <rect x="-10" y="-2" width="20" height="4" rx="1.5" fill={WOOD} />
          <path d="M-8,-12 L8,10" stroke={RUST} strokeWidth="2.4" />
        </g>
      );

    case 'farm-coop-fox':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {/* Fluffy tail */}
          <path d="M8,10 C20,12 24,0 18,-6 C12,-10 7,-2 7,6 Z" fill={AMBER} />
          <path d="M16,-6 C20,-5 22,-1 19,2 C16,0 14,-3 16,-6 Z" fill={CREAM} stroke="none" />
          {/* Body */}
          <ellipse cx="-2" cy="8" rx="11" ry="9" fill={AMBER} />
          {/* Head & pointed ears */}
          <polygon points="-14,-10 -10,-20 -5,-12" fill={AMBER} />
          <polygon points="2,-12 6,-20 9,-10" fill={AMBER} />
          <ellipse cx="-3" cy="-5" rx="9" ry="7.5" fill={AMBER} />
          <path d="M-12,-4 C-9,-2 -6,0 -3,2 C0,0 3,-2 6,-4 C4,1 1,4 -3,4 C-7,4 -10,1 -12,-4 Z" fill={CREAM} />
          <circle cx="-6.5" cy="-6" r="1.4" fill={INK} stroke="none" />
          <circle cx="0.5" cy="-6" r="1.4" fill={INK} stroke="none" />
          <circle cx="-3" cy="1.5" r="1.8" fill={INK} stroke="none" />
        </g>
      );

    case 'farm-horseshoe':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M-13,-15 L-13,2 C-13,12 -7,19 0,19 C7,19 13,12 13,2 L13,-15 L7,-15 L7,2 C7,8 4,12 0,12 C-4,12 -7,8 -7,2 L-7,-15 Z"
            fill={OCHRE}
          />
          <circle cx="-10" cy="-7" r="1.3" fill={INK} stroke="none" />
          <circle cx="-10" cy="2" r="1.3" fill={INK} stroke="none" />
          <circle cx="10" cy="-7" r="1.3" fill={INK} stroke="none" />
          <circle cx="10" cy="2" r="1.3" fill={INK} stroke="none" />
          <circle cx="0" cy="15.5" r="1.3" fill={INK} stroke="none" />
        </g>
      );

    case 'farm-jam-jar':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-12" y="-8" width="24" height="27" rx="6" fill={RUST} />
          <rect x="-9" y="1" width="18" height="12" rx="2" fill={CREAM} />
          <circle cx="0" cy="7" r="4" fill={AMBER} strokeWidth="1.3" />
          {/* Checkered cloth lid */}
          <path d="M-14,-8 C-14,-16 14,-16 14,-8 L11,-4 L-11,-4 Z" fill={CREAM} />
          <path d="M-11,-5 L11,-5" stroke={RUST} strokeWidth="2.4" />
        </g>
      );

    case 'farm-speckled-egg':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          {!inTray && <ellipse cx="0" cy="18" rx="14" ry="4" fill="rgba(43,29,20,0.18)" stroke="none" />}
          <path d="M0,-19 C10,-19 15,-4 15,6 C15,15 8,19 0,19 C-8,19 -15,15 -15,6 C-15,-4 -10,-19 0,-19 Z" fill="#F2DEC1" />
          <circle cx="-5" cy="-4" r="2" fill={AMBER} stroke="none" />
          <circle cx="5" cy="2" r="2.4" fill={WOOD} stroke="none" />
          <circle cx="-3" cy="9" r="1.8" fill={WOOD} stroke="none" />
          <circle cx="3" cy="-9" r="1.5" fill={AMBER} stroke="none" />
          <circle cx="-8" cy="4" r="1.4" fill={AMBER} stroke="none" />
        </g>
      );

    case 'farm-brass-cowbell':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-8,-15 C-8,-21 8,-21 8,-15" fill="none" stroke={RUST} strokeWidth="3" />
          <path d="M-12,-12 L12,-12 L16,13 L-16,13 Z" fill={OCHRE} />
          <ellipse cx="0" cy="13" rx="16" ry="4" fill="#B87A1F" />
          <circle cx="0" cy="15" r="3.5" fill={WOOD} />
          <line x1="-7" y1="-6" x2="-9" y2="7" stroke={CREAM} strokeWidth="1.8" opacity="0.7" />
        </g>
      );

    case 'farm-watering-can':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4,-11 C15,-14 21,-5 19,8 C18,14 12,16 7,15" fill="none" strokeWidth="3.2" stroke={SLATE} />
          <path d="M-6,-4 L-20,-13 L-22,-9 L-8,6 Z" fill={SLATE} />
          <ellipse cx="-22" cy="-12" rx="3" ry="5" fill={OCHRE} transform="rotate(-35 -22 -12)" />
          <rect x="-10" y="-7" width="20" height="24" rx="4" fill={SLATE} />
          <ellipse cx="0" cy="-7" rx="10" ry="3.5" fill="#2A5B69" />
        </g>
      );

    case 'farm-corn-cob':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <g transform="rotate(15)">
            <ellipse cx="0" cy="-2" rx="8" ry="18" fill={OCHRE} />
            <path d="M-5,-10 L5,-10 M-7,-3 L7,-3 M-7,4 L7,4 M0,-17 L0,12" stroke="#B87A1F" strokeWidth="1.2" />
            <path d="M-8,2 C-15,6 -14,17 -4,21 C-6,13 -6,7 -8,2 Z" fill={SAGE} />
            <path d="M8,2 C15,6 14,17 4,21 C6,13 6,7 8,2 Z" fill={SAGE} />
          </g>
        </g>
      );

    /* ==================== 2. WOODLAND AUTUMN ZOO ==================== */
    case 'zoo-arch':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-20" y="-4" width="6" height="25" rx="1.5" fill={WOOD} />
          <rect x="14" y="-4" width="6" height="25" rx="1.5" fill={WOOD} />
          <path d="M-23,-4 C-16,-20 16,-20 23,-4 L19,4 C11,-9 -11,-9 -19,4 Z" fill={TAN} />
          <text x="0" y="-7" textAnchor="middle" fontSize="7.5" fontWeight="800" fill={INK} stroke="none">ZOO</text>
        </g>
      );

    case 'zoo-giraffe':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-6,4 L-6,22 M4,4 L4,22" strokeWidth="2.4" stroke={OCHRE} />
          <ellipse cx="0" cy="4" rx="10" ry="7" fill={OCHRE} />
          <path d="M4,-1 L8,-19 L13,-18 L8,3 Z" fill={OCHRE} />
          <ellipse cx="11" cy="-19" rx="5.5" ry="3.8" fill={OCHRE} />
          <line x1="8" y1="-22" x2="7" y2="-26" strokeWidth="1.8" />
          <line x1="11" y1="-22" x2="12" y2="-26" strokeWidth="1.8" />
          <circle cx="-3" cy="3" r="2.2" fill={AMBER} stroke="none" />
          <circle cx="3" cy="5" r="2" fill={AMBER} stroke="none" />
          <circle cx="8" cy="-8" r="1.8" fill={AMBER} stroke="none" />
          <circle cx="12" cy="-20" r="1.1" fill={INK} stroke="none" />
        </g>
      );

    case 'zoo-train':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-18" y="-3" width="24" height="14" rx="3" fill={SLATE} />
          <rect x="4" y="-12" width="13" height="23" rx="2.5" fill={RUST} />
          <rect x="7" y="-9" width="7" height="6" rx="1" fill={CREAM} />
          <path d="M-15,-3 L-17,-11 L-11,-11 L-12,-3 Z" fill={OCHRE} />
          <circle cx="-12" cy="14" r="5" fill="#3B271D" />
          <circle cx="-1" cy="14" r="5" fill="#3B271D" />
          <circle cx="11" cy="13" r="6" fill="#3B271D" />
          <circle cx="11" cy="13" r="2.5" fill={OCHRE} />
        </g>
      );

    case 'zoo-penguins':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="0" cy="2" rx="12" ry="16" fill="#2E3B46" />
          <ellipse cx="0" cy="5" rx="8" ry="12" fill={CREAM} />
          <circle cx="-4" cy="-7" r="1.4" fill={CREAM} stroke="none" />
          <circle cx="4" cy="-7" r="1.4" fill={CREAM} stroke="none" />
          <polygon points="-2.5,-5 2.5,-5 0,-1" fill={AMBER} />
          <ellipse cx="-6" cy="18" rx="4.5" ry="2.4" fill={AMBER} />
          <ellipse cx="6" cy="18" rx="4.5" ry="2.4" fill={AMBER} />
        </g>
      );

    case 'zoo-monkeys':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8,10 C18,12 22,0 16,-8" fill="none" stroke="#7D4C2B" strokeWidth="2.8" />
          <ellipse cx="0" cy="8" rx="9" ry="10" fill="#7D4C2B" />
          <circle cx="-11" cy="-7" r="4" fill="#7D4C2B" />
          <circle cx="11" cy="-7" r="4" fill="#7D4C2B" />
          <circle cx="0" cy="-6" r="10" fill="#7D4C2B" />
          <path d="M-7,-5 C-7,-10 7,-10 7,-5 C7,2 -7,2 -7,-5 Z" fill="#F0D0AD" stroke="none" />
          <circle cx="-3" cy="-7" r="1.3" fill={INK} stroke="none" />
          <circle cx="3" cy="-7" r="1.3" fill={INK} stroke="none" />
          <path d="M-3,-2 Q0,1 3,-2" fill="none" strokeWidth="1.3" />
        </g>
      );

    case 'zoo-elephants':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-12" y="8" width="6" height="11" rx="2" fill="#7C8E99" />
          <rect x="4" y="8" width="6" height="11" rx="2" fill="#7C8E99" />
          <ellipse cx="2" cy="1" rx="14" ry="12" fill="#8DA0AB" />
          <circle cx="-10" cy="-3" r="9.5" fill="#8DA0AB" />
          <ellipse cx="-2" cy="-3" rx="6.5" ry="8.5" fill="#738794" />
          {/* Trunk */}
          <path d="M-18,-2 C-24,4 -23,13 -16,13 C-14,13 -13,10 -15,9" fill="none" stroke="#8DA0AB" strokeWidth="4.2" />
          <path d="M-18,-2 C-24,4 -23,13 -16,13" fill="none" strokeWidth="1.6" />
          <circle cx="-13" cy="-5" r="1.4" fill={INK} stroke="none" />
        </g>
      );

    case 'zoo-brown-bears':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="-10" cy="-14" r="4" fill="#7A4C2C" />
          <circle cx="10" cy="-14" r="4" fill="#7A4C2C" />
          <ellipse cx="0" cy="8" rx="12" ry="11" fill="#7A4C2C" />
          <circle cx="0" cy="-6" r="10.5" fill="#7A4C2C" />
          <ellipse cx="0" cy="-3" rx="5" ry="4" fill="#E6C6A3" />
          <circle cx="0" cy="-4.5" r="1.8" fill={INK} stroke="none" />
          <circle cx="-4" cy="-8.5" r="1.4" fill={INK} stroke="none" />
          <circle cx="4" cy="-8.5" r="1.4" fill={INK} stroke="none" />
        </g>
      );

    case 'zoo-flamingos':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-1,6 L-1,21 M-1,13 L6,15 L2,19" fill="none" stroke={AMBER} strokeWidth="2.2" />
          <ellipse cx="2" cy="3" rx="11" ry="7" fill="#EC8A84" />
          <path d="M-6,1 C-12,-7 -1,-16 -6,-21" fill="none" stroke="#EC8A84" strokeWidth="4" />
          <path d="M-6,1 C-12,-7 -1,-16 -6,-21" fill="none" strokeWidth="1.5" />
          <circle cx="-7" cy="-21" r="3.8" fill="#EC8A84" />
          <path d="M-10,-21 L-15,-18 L-12,-15" fill={INK} />
        </g>
      );

    case 'zoo-souvenir-kiosk':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-17" y="-2" width="34" height="22" rx="2" fill={TAN} />
          <rect x="-13" y="1" width="26" height="9" fill="#5D3A21" />
          <path d="M-21,-2 L-16,-15 L16,-15 L21,-2 Z" fill={RUST} />
          <rect x="-8" y="-15" width="8" height="13" fill={CREAM} />
          <rect x="6" y="-15" width="7" height="13" fill={CREAM} />
          <rect x="-19" y="10" width="38" height="4" rx="1.5" fill={OCHRE} />
        </g>
      );

    case 'zoo-peanuts':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          <g transform="rotate(-15)">
            <path d="M-11,-9 C-11,-17 11,-17 11,-9 C11,-3 7,-1 7,2 C7,5 12,7 12,13 C12,20 -12,20 -12,13 C-12,7 -7,5 -7,2 C-7,-1 -11,-3 -11,-9 Z" fill="#D9A86C" />
            <path d="M-6,-10 L6,-3 M-6,-2 L6,5 M-6,6 L6,13" stroke="#9A6C38" strokeWidth="1.2" />
          </g>
        </g>
      );

    case 'zoo-silver-fish':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <g transform="rotate(-22)">
            <polygon points="12,0 23,-9 20,0 23,9" fill={SLATE} />
            <ellipse cx="-2" cy="0" rx="16" ry="9" fill="#B5CAD4" />
            <path d="M-8,-6 C-6,0 -6,3 -8,7" fill="none" strokeWidth="1.5" />
            <circle cx="-11" cy="-2" r="1.6" fill={INK} stroke="none" />
          </g>
        </g>
      );

    case 'zoo-binoculars':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-17" y="-12" width="12" height="26" rx="4" fill={WOOD} />
          <rect x="5" y="-12" width="12" height="26" rx="4" fill={WOOD} />
          <rect x="-6" y="-4" width="12" height="7" rx="2" fill={OCHRE} />
          <ellipse cx="-11" cy="14" rx="6" ry="3.2" fill="#8CC5D4" />
          <ellipse cx="11" cy="14" rx="6" ry="3.2" fill="#8CC5D4" />
        </g>
      );

    case 'zoo-ticket-stub':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <g transform="rotate(-12)">
            <path d="M-21,-11 L21,-11 L21,-4 C18,-4 18,4 21,4 L21,11 L-21,11 L-21,4 C-18,4 -18,-4 -21,-4 Z" fill={OCHRE} />
            <rect x="-15" y="-7" width="30" height="14" fill="none" strokeDasharray="3 2" strokeWidth="1.3" />
            <circle cx="0" cy="0" r="3.5" fill={RUST} strokeWidth="1.2" />
          </g>
        </g>
      );

    case 'zoo-plush-panda':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="-9" cy="-14" r="4" fill="#2E2622" />
          <circle cx="9" cy="-14" r="4" fill="#2E2622" />
          <ellipse cx="0" cy="9" rx="11" ry="10" fill={CREAM} />
          <path d="M-10,5 L10,5 L11,11 L-11,11 Z" fill="#2E2622" />
          <circle cx="0" cy="-6" r="10" fill={CREAM} />
          <ellipse cx="-4.2" cy="-7" rx="2.8" ry="3.4" fill="#2E2622" transform="rotate(-18 -4.2 -7)" />
          <ellipse cx="4.2" cy="-7" rx="2.8" ry="3.4" fill="#2E2622" transform="rotate(18 4.2 -7)" />
          <circle cx="-4" cy="-7" r="1" fill={CREAM} stroke="none" />
          <circle cx="4" cy="-7" r="1" fill={CREAM} stroke="none" />
          <circle cx="0" cy="-3" r="1.6" fill={INK} stroke="none" />
        </g>
      );

    case 'zoo-whistle':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="-13" cy="-9" r="4" fill="none" stroke={OCHRE} strokeWidth="2.4" />
          <path d="M-12,-4 L15,-4 L15,4 L2,4 C1,12 -6,15 -12,12 C-18,8 -18,-2 -12,-4 Z" fill={OCHRE} />
          <circle cx="-8" cy="4" r="3.5" fill="#B87A1F" />
        </g>
      );

    /* ==================== 3. COZY BISTRO TERRACE ==================== */
    case 'rest-pizza-oven':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-18,18 L-18,-2 C-18,-15 18,-15 18,-2 L18,18 Z" fill={RUST} />
          <path d="M-10,18 L-10,4 C-10,-4 10,-4 10,4 L10,18 Z" fill="#3B2114" />
          <path d="M-5,16 C-5,9 0,6 0,6 C0,6 5,9 5,16 Z" fill={OCHRE} stroke="none" />
          <rect x="-21" y="16" width="42" height="5" rx="2" fill={TAN} />
        </g>
      );

    case 'rest-pizza-toss':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="0" cy="-2" rx="19" ry="12" fill={OCHRE} />
          <ellipse cx="0" cy="-2" rx="14" ry="8" fill={RUST} strokeWidth="1.2" />
          <circle cx="-5" cy="-3" r="2.2" fill={CREAM} stroke="none" />
          <circle cx="5" cy="0" r="2.2" fill={CREAM} stroke="none" />
          <circle cx="1" cy="-5" r="2" fill={SAGE} stroke="none" />
          <path d="M-14,14 Q0,20 14,14" fill="none" stroke={SLATE} strokeWidth="2" />
        </g>
      );

    case 'rest-lanterns':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <line x1="0" y1="-22" x2="0" y2="-15" strokeWidth="2.2" />
          <rect x="-6" y="-15" width="12" height="4" rx="1" fill="#3B271D" />
          <ellipse cx="0" cy="0" rx="13" ry="15" fill={AMBER} />
          <ellipse cx="0" cy="0" rx="7" ry="15" fill={OCHRE} />
          <rect x="-5" y="15" width="10" height="4" rx="1" fill="#3B271D" />
          <line x1="0" y1="19" x2="0" y2="24" stroke={RUST} strokeWidth="2.2" />
        </g>
      );

    case 'rest-fountain':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="0" cy="14" rx="20" ry="7" fill="#D4C7B4" />
          <rect x="-4" y="-6" width="8" height="20" fill="#B5A692" />
          <ellipse cx="0" cy="-4" rx="12" ry="4.5" fill="#8AC2CF" />
          <path d="M0,-8 C-4,-15 -9,-15 -10,-8 M0,-8 C4,-15 9,-15 10,-8" fill="none" stroke={SLATE} strokeWidth="2" />
        </g>
      );

    case 'rest-croissant':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-21,6 C-16,-11 16,-11 21,6 C17,12 10,8 8,5 C4,8 -4,8 -8,5 C-10,8 -17,12 -21,6 Z" fill={OCHRE} />
          <path d="M-8,-6 L-6,5 M8,-6 L6,5 M0,-7 L0,6" stroke={AMBER} strokeWidth="1.7" />
        </g>
      );

    case 'rest-menu-board':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-12,20 L-9,-16 L9,-16 L12,20 M-10,12 L10,12" fill="none" stroke={WOOD} strokeWidth="3" />
          <rect x="-11" y="-14" width="22" height="25" rx="2" fill="#32403A" />
          <line x1="-6" y1="-8" x2="6" y2="-8" stroke={CREAM} strokeWidth="1.6" />
          <line x1="-6" y1="-2" x2="4" y2="-2" stroke={OCHRE} strokeWidth="1.6" />
          <line x1="-6" y1="4" x2="6" y2="4" stroke={CREAM} strokeWidth="1.6" />
        </g>
      );

    case 'rest-gelato-cart':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-15" y="-1" width="30" height="14" rx="2.5" fill={SAGE} />
          <path d="M-19,-10 L19,-10 L17,-4 L-17,-4 Z" fill={CREAM} />
          <rect x="-8" y="-10" width="6" height="6" fill={RUST} />
          <rect x="4" y="-10" width="6" height="6" fill={RUST} />
          <line x1="-13" y1="-4" x2="-13" y2="-1" strokeWidth="2" />
          <line x1="13" y1="-4" x2="13" y2="-1" strokeWidth="2" />
          <circle cx="-9" cy="15" r="5" fill={WOOD} />
          <circle cx="9" cy="15" r="5" fill={WOOD} />
        </g>
      );

    case 'rest-bicycle':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="-13" cy="10" r="8" fill="none" strokeWidth="2.4" />
          <circle cx="13" cy="10" r="8" fill="none" strokeWidth="2.4" />
          <path d="M-13,10 L-2,-3 L11,-3 L13,10 M-2,-3 L2,10 L-13,10 M11,-3 L10,-10 L15,-10" fill="none" stroke={SLATE} strokeWidth="2.4" />
          <rect x="-5" y="-6" width="6" height="3" rx="1" fill={WOOD} />
        </g>
      );

    case 'rest-tabby-cat':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10,8 C18,6 20,-4 15,-8" fill="none" stroke={AMBER} strokeWidth="3.2" />
          <ellipse cx="0" cy="7" rx="12" ry="8.5" fill={AMBER} />
          <polygon points="-13,-7 -11,-17 -5,-10" fill={AMBER} />
          <polygon points="-4,-10 0,-17 2,-7" fill={AMBER} />
          <circle cx="-7" cy="-4" r="7.5" fill={AMBER} />
          <circle cx="-10" cy="-5" r="1.2" fill={INK} stroke="none" />
          <circle cx="-5" cy="-5" r="1.2" fill={INK} stroke="none" />
          <path d="M-2,2 L2,5 M4,1 L7,5" stroke={RUST} strokeWidth="1.6" />
        </g>
      );

    case 'rest-berry-tart':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-18,4 L18,4 L13,15 L-13,15 Z" fill={OCHRE} />
          <ellipse cx="0" cy="4" rx="18" ry="5" fill={CREAM} />
          <circle cx="-6" cy="0" r="4" fill={RUST} />
          <circle cx="5" cy="0" r="4" fill={RUST} />
          <circle cx="0" cy="-4" r="4.2" fill="#7D3B5E" />
          <path d="M1,-8 Q7,-14 10,-8 Q5,-5 1,-8 Z" fill={SAGE} />
        </g>
      );

    case 'rest-espresso-cup':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="0" cy="14" rx="17" ry="4.5" fill={CREAM} />
          <path d="M-10,-4 L10,-4 L8,11 C8,14 -8,14 -8,11 Z" fill={CREAM} />
          <path d="M10,-1 C16,-1 16,7 9,7" fill="none" strokeWidth="2.4" />
          <ellipse cx="0" cy="-4" rx="10" ry="3" fill={WOOD} />
          <path d="M-3,-10 Q-5,-15 -2,-19 M3,-10 Q1,-15 4,-19" fill="none" stroke={AMBER} strokeWidth="1.6" />
        </g>
      );

    case 'rest-ramen-bowl':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-19,0 C-19,14 -9,18 0,18 C9,18 19,14 19,0 Z" fill={SLATE} />
          <ellipse cx="0" cy="0" rx="19" ry="5.5" fill={OCHRE} />
          <line x1="-14" y1="-11" x2="18" y2="-4" stroke={WOOD} strokeWidth="2.4" />
          <line x1="-12" y1="-16" x2="18" y2="-8" stroke={WOOD} strokeWidth="2.4" />
          <circle cx="-5" cy="-1" r="3.5" fill={CREAM} />
          <circle cx="5" cy="-1" r="3" fill={RUST} />
        </g>
      );

    case 'rest-pepper-mill':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-8" y="13" width="16" height="6" rx="2" fill={WOOD} />
          <path d="M-5,-7 L5,-7 L7,13 L-7,13 Z" fill={TAN} />
          <circle cx="0" cy="-12" r="6" fill={WOOD} />
          <circle cx="0" cy="-19" r="2.2" fill={OCHRE} />
        </g>
      );

    case 'rest-gelato-cone':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="-10,-1 10,-1 0,21" fill={OCHRE} />
          <line x1="-5" y1="5" x2="5" y2="5" strokeWidth="1.1" />
          <line x1="-2" y1="12" x2="3" y2="12" strokeWidth="1.1" />
          <circle cx="-5" cy="-4" r="6.5" fill={RUST} />
          <circle cx="5" cy="-4" r="6.5" fill={CREAM} />
          <circle cx="0" cy="-10" r="6.5" fill="#EC8A84" />
        </g>
      );

    case 'rest-bill-tray':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="0" cy="5" rx="20" ry="9" fill={OCHRE} />
          <ellipse cx="0" cy="5" rx="14" ry="5.5" fill="none" strokeWidth="1.2" />
          <rect x="-7" y="-11" width="14" height="17" rx="1.5" fill={CREAM} transform="rotate(-10)" />
          <circle cx="8" cy="5" r="3" fill={AMBER} />
        </g>
      );

    /* ==================== 4. STORYBOOK CLASSROOM ==================== */
    case 'cls-chalkboard':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-22" y="-14" width="44" height="28" rx="2.5" fill={WOOD} />
          <rect x="-18" y="-10" width="36" height="20" rx="1" fill="#3D594B" />
          <polygon points="-12,4 -6,-5 0,4" fill="none" stroke={CREAM} strokeWidth="1.5" />
          <circle cx="9" cy="-1" r="4.5" fill="none" stroke={OCHRE} strokeWidth="1.5" />
          <rect x="-15" y="12" width="30" height="4" rx="1" fill={TAN} />
        </g>
      );

    case 'cls-globe':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-9,20 L9,20 M0,13 L0,20" strokeWidth="2.4" stroke={WOOD} />
          <path d="M0,-16 A15,15 0 1,1 0,14" fill="none" stroke={OCHRE} strokeWidth="2.8" />
          <circle cx="0" cy="-1" r="11" fill={SLATE} />
          <path d="M-5,-7 C0,-9 6,-4 4,2 C1,4 -4,2 -5,-7 Z" fill={SAGE} strokeWidth="1.2" />
          <path d="M4,5 C7,4 9,8 6,10 Z" fill={SAGE} strokeWidth="1.2" />
        </g>
      );

    case 'cls-teacher':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="-10" cy="-14" r="4" fill={WOOD} />
          <circle cx="10" cy="-14" r="4" fill={WOOD} />
          <path d="M-12,18 C-12,6 12,6 12,18 Z" fill={RUST} />
          <circle cx="0" cy="-5" r="11" fill={WOOD} />
          <ellipse cx="0" cy="-1" rx="5" ry="4" fill={CREAM} />
          <circle cx="-4.5" cy="-7" r="3.5" fill="none" stroke={OCHRE} strokeWidth="1.8" />
          <circle cx="4.5" cy="-7" r="3.5" fill="none" stroke={OCHRE} strokeWidth="1.8" />
          <line x1="-1" y1="-7" x2="1" y2="-7" stroke={OCHRE} strokeWidth="1.8" />
        </g>
      );

    case 'cls-beanbags':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-19,12 C-22,2 -14,-11 -2,-11 C12,-11 21,2 18,12 C14,17 -15,17 -19,12 Z" fill={AMBER} />
          <path d="M-9,-9 C-6,0 -6,10 -9,15 M6,-9 C3,0 3,10 6,15" fill="none" strokeWidth="1.3" opacity="0.65" />
        </g>
      );

    case 'cls-easel':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-13,21 L0,-19 L13,21 M0,-19 L0,20" fill="none" stroke={WOOD} strokeWidth="2.5" />
          <rect x="-12" y="-12" width="24" height="20" rx="1.5" fill={CREAM} />
          <circle cx="0" cy="-4" r="5" fill={AMBER} strokeWidth="1.2" />
          <line x1="0" y1="1" x2="0" y2="6" stroke={WOOD} strokeWidth="2" />
        </g>
      );

    case 'cls-terrarium':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="-14,14 -14,-4 0,-15 14,-4 14,14" fill="#D4EBEE" />
          <rect x="-12" y="7" width="24" height="7" fill={WOOD} />
          <path d="M-6,7 Q-8,-2 -2,-5 M2,7 Q6,-3 9,1 M0,7 L0,-4" fill="none" stroke={SAGE} strokeWidth="2.4" />
        </g>
      );

    case 'cls-microscope':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-13" y="14" width="26" height="5" rx="2" fill={WOOD} />
          <path d="M6,14 C14,10 14,-6 5,-10" fill="none" stroke={OCHRE} strokeWidth="3.2" />
          <g transform="translate(-2,-4) rotate(-25)">
            <rect x="-4" y="-13" width="8" height="22" rx="2" fill={OCHRE} />
            <rect x="-5" y="-15" width="10" height="3" fill={INK} />
          </g>
          <rect x="-10" y="5" width="14" height="3" fill={SLATE} />
        </g>
      );

    case 'cls-magnifier':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          <g transform="rotate(-35)">
            <rect x="-2.5" y="4" width="5" height="17" rx="2.5" fill={WOOD} />
            <circle cx="0" cy="-7" r="12" fill={OCHRE} />
            <circle cx="0" cy="-7" r="8.5" fill="#DDF0F5" />
            <path d="M-4,-11 A5,5 0 0,1 3,-12" fill="none" stroke={CREAM} strokeWidth="2" />
          </g>
        </g>
      );

    case 'cls-red-apple':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          <path d="M0,-12 L2,-19" stroke={WOOD} strokeWidth="2.4" />
          <path d="M2,-16 Q9,-20 12,-14 Q6,-10 2,-16 Z" fill={SAGE} />
          <path d="M0,-11 C-8,-14 -16,-7 -15,3 C-14,12 -7,17 0,15 C7,17 14,12 15,3 C16,-7 8,-14 0,-11 Z" fill={RUST} />
          <path d="M-8,-5 A6,8 0 0,1 -4,-9" fill="none" stroke={CREAM} strokeWidth="2" opacity="0.7" />
        </g>
      );

    case 'cls-brass-compass':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="0" cy="-14" r="3" fill={OCHRE} />
          <line x1="0" y1="-19" x2="0" y2="-17" strokeWidth="2.2" />
          <line x1="-2" y1="-11" x2="-10" y2="16" stroke={OCHRE} strokeWidth="3.2" />
          <line x1="2" y1="-11" x2="10" y2="16" stroke={OCHRE} strokeWidth="3.2" />
          <path d="M-7,3 Q0,6 7,3" fill="none" strokeWidth="1.6" />
        </g>
      );

    case 'cls-paint-palette':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-16,-6 C-21,6 -12,17 4,16 C17,15 21,6 17,-2 C12,-7 6,-2 3,-9 C-2,-17 -12,-14 -16,-6 Z" fill={TAN} />
          <circle cx="8" cy="7" r="3" fill={CREAM} />
          <circle cx="-9" cy="-3" r="3" fill={RUST} strokeWidth="1.1" />
          <circle cx="-2" cy="-7" r="3" fill={OCHRE} strokeWidth="1.1" />
          <circle cx="-10" cy="6" r="3" fill={SLATE} strokeWidth="1.1" />
          <circle cx="-1" cy="9" r="3" fill={SAGE} strokeWidth="1.1" />
        </g>
      );

    case 'cls-fountain-pen':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <g transform="rotate(-40)">
            <rect x="-4" y="-14" width="8" height="24" rx="2.5" fill={SLATE} />
            <rect x="-4" y="2" width="8" height="4" fill={OCHRE} />
            <polygon points="-3.5,10 3.5,10 0,21" fill={OCHRE} />
            <line x1="0" y1="15" x2="0" y2="21" strokeWidth="1.4" />
          </g>
        </g>
      );

    case 'cls-set-square':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="-15,-16 -15,16 17,16" fill={TAN} />
          <polygon points="-10,-4 -10,11 5,11" fill={CREAM} />
          <line x1="-15" y1="-8" x2="-12" y2="-8" strokeWidth="1.2" />
          <line x1="-15" y1="0" x2="-12" y2="0" strokeWidth="1.2" />
          <line x1="-15" y1="8" x2="-12" y2="8" strokeWidth="1.2" />
        </g>
      );

    case 'cls-chalk-box':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-7" y="-15" width="4" height="12" rx="1" fill={CREAM} />
          <rect x="-2" y="-17" width="4" height="14" rx="1" fill={OCHRE} />
          <rect x="3" y="-14" width="4" height="11" rx="1" fill="#A8CED6" />
          <rect x="-12" y="-5" width="24" height="19" rx="2" fill={RUST} />
          <rect x="-8" y="0" width="16" height="9" rx="1" fill={CREAM} strokeWidth="1.2" />
        </g>
      );

    case 'cls-amber-fossil':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-12,-14 C-18,-4 -16,12 -3,16 C12,19 18,6 14,-8 C10,-16 -5,-19 -12,-14 Z" fill={OCHRE} />
          <path d="M0,-9 C4,-4 5,4 0,9 C-5,4 -4,-4 0,-9 Z" fill={AMBER} strokeWidth="1.4" />
          <line x1="0" y1="-9" x2="0" y2="11" strokeWidth="1.2" />
        </g>
      );

    /* ==================== 5. PINEWOOD LAKESIDE CAMP ==================== */
    case 'cmp-bell-tent':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <line x1="0" y1="-21" x2="0" y2="-13" strokeWidth="2" />
          <polygon points="0,-16 -21,8 -21,17 21,17 21,8" fill={CREAM} />
          <polygon points="0,-16 -5,17 5,17" fill="#4A3222" />
          <path d="M-13,-2 L-6,2 L0,-2 L6,2 L13,-2" fill="none" stroke={RUST} strokeWidth="2.2" />
        </g>
      );

    case 'cmp-lookout':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-11,22 L-6,-2 M11,22 L6,-2 M-9,10 L9,10 M-8,4 L8,18 M8,4 L-8,18" fill="none" stroke={WOOD} strokeWidth="2.2" />
          <rect x="-11" y="-11" width="22" height="10" rx="1" fill={TAN} />
          <rect x="-7" y="-9" width="14" height="5" fill="#C9E3EA" />
          <polygon points="-14,-11 0,-20 14,-11" fill={RUST} />
        </g>
      );

    case 'cmp-signpost':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-2.5" y="-19" width="5" height="40" rx="1.5" fill={WOOD} />
          <polygon points="-17,-14 10,-14 16,-9 10,-4 -17,-4" fill={TAN} />
          <polygon points="-16,0 13,0 13,10 -16,10 -21,5" fill={OCHRE} />
        </g>
      );

    case 'cmp-campfire':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-18,18 L0,-18 L18,18 M0,-18 L0,14" fill="none" stroke="#4A3222" strokeWidth="2.3" />
          <circle cx="0" cy="0" r="6.5" fill="#362A24" />
          <path d="M-7,17 C-7,9 -2,4 0,4 C2,4 7,9 7,17 Z" fill={AMBER} />
          <path d="M-3,17 C-3,12 0,9 0,9 C0,9 3,12 3,17 Z" fill={OCHRE} stroke="none" />
          <rect x="-11" y="16" width="22" height="5" rx="2" fill={WOOD} />
        </g>
      );

    case 'cmp-picnic-table':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <line x1="-12" y1="0" x2="-15" y2="16" strokeWidth="2.6" />
          <line x1="12" y1="0" x2="15" y2="16" strokeWidth="2.6" />
          <rect x="-20" y="7" width="40" height="4" rx="1.5" fill={TAN} />
          <rect x="-17" y="-3" width="34" height="5" rx="1.5" fill={WOOD} />
          <rect x="-4" y="-12" width="8" height="9" rx="1.5" fill={OCHRE} />
        </g>
      );

    case 'cmp-guitar':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <g transform="rotate(-32)">
            <rect x="-2.2" y="-22" width="4.4" height="19" rx="1" fill={WOOD} />
            <ellipse cx="0" cy="4" rx="8.5" ry="7.5" fill={AMBER} />
            <ellipse cx="0" cy="13" rx="11.5" ry="9" fill={AMBER} />
            <circle cx="0" cy="5" r="3" fill="#3B2114" />
            <rect x="-4" y="14" width="8" height="2.5" fill={INK} />
          </g>
        </g>
      );

    case 'cmp-stone-bridge':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {inTray && <path d="M-21,15 Q0,19 21,15" fill="none" stroke={SLATE} strokeWidth="2.5" />}
          <path d="M-20,14 L-20,0 C-10,-9 10,-9 20,0 L20,14 L10,14 C10,5 -10,5 -10,14 Z" fill="#B5A692" />
          <path d="M-20,-2 Q0,-12 20,-2" fill="none" stroke={WOOD} strokeWidth="2.4" />
        </g>
      );

    case 'cmp-red-canoe':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {inTray && <path d="M-22,14 Q0,18 22,14" fill="none" stroke={SLATE} strokeWidth="2.2" />}
          <path d="M-23,-1 C-12,13 12,13 23,-1 C14,-7 -14,-7 -23,-1 Z" fill={RUST} />
          <line x1="-10" y1="-4" x2="-10" y2="7" stroke={TAN} strokeWidth="2.4" />
          <line x1="10" y1="-4" x2="10" y2="7" stroke={TAN} strokeWidth="2.4" />
          <line x1="-14" y1="-10" x2="14" y2="10" stroke={OCHRE} strokeWidth="2.2" />
        </g>
      );

    case 'cmp-swing':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <line x1="-17" y1="-16" x2="17" y2="-16" stroke={WOOD} strokeWidth="3.5" />
          <line x1="-8" y1="-15" x2="-8" y2="11" stroke={TAN} strokeWidth="2" />
          <line x1="8" y1="-15" x2="8" y2="11" stroke={TAN} strokeWidth="2" />
          <rect x="-12" y="10" width="24" height="5" rx="2" fill={OCHRE} />
        </g>
      );

    case 'cmp-compass':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="0" cy="-19" r="3.5" fill="none" stroke={OCHRE} strokeWidth="2.2" />
          <circle cx="0" cy="2" r="15" fill={OCHRE} />
          <circle cx="0" cy="2" r="11" fill={CREAM} />
          <polygon points="0,-7 3,2 0,11 -3,2" fill={RUST} strokeWidth="1.2" />
          <polygon points="0,-7 3,2 -3,2" fill={SLATE} strokeWidth="1.2" />
        </g>
      );

    case 'cmp-flashlight':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <g transform="rotate(-35)">
            <rect x="-15" y="-5" width="21" height="10" rx="2" fill={OCHRE} />
            <polygon points="6,-5 16,-9 16,9 6,5" fill={RUST} />
            <ellipse cx="16" cy="0" rx="2.5" ry="8" fill="#FFF3B8" />
            <rect x="-3" y="-7" width="5" height="3" fill={INK} />
          </g>
        </g>
      );

    case 'cmp-marshmallow':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <g transform="rotate(-35)">
            <line x1="-22" y1="0" x2="12" y2="0" stroke={WOOD} strokeWidth="2.6" />
            <rect x="6" y="-8" width="13" height="16" rx="4" fill={CREAM} />
            <path d="M13,-7 C18,-5 19,5 13,7" fill="none" stroke={AMBER} strokeWidth="3" />
          </g>
        </g>
      );

    case 'cmp-thermos':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-8" y="-18" width="16" height="8" rx="2" fill={OCHRE} />
          <rect x="-9" y="-10" width="18" height="28" rx="3" fill={RUST} />
          <path d="M-9,0 L9,0 M-9,8 L9,8 M-3,-10 L-3,18 M3,-10 L3,18" stroke={SAGE} strokeWidth="1.6" />
          <rect x="-9" y="-10" width="18" height="28" rx="3" fill="none" />
        </g>
      );

    case 'cmp-pinecone-badge':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="0" cy="0" r="16" fill={SAGE} />
          <circle cx="0" cy="0" r="12.5" fill={CREAM} strokeWidth="1.3" />
          <ellipse cx="0" cy="0" rx="6.5" ry="9" fill={WOOD} />
          <path d="M-5,-3 L5,-3 M-6,1 L6,1 M-4,5 L4,5" stroke={OCHRE} strokeWidth="1.3" />
        </g>
      );

    case 'cmp-fishing-bobber':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <line x1="0" y1="-20" x2="0" y2="20" strokeWidth="2.2" />
          <path d="M-12,0 A12,12 0 0,1 12,0 Z" fill={RUST} />
          <path d="M-12,0 A12,12 0 0,0 12,0 Z" fill={CREAM} />
        </g>
      );

    /* ==================== 6. COUNTRY HEARTH KITCHEN ==================== */
    case 'kit-hearth-fire':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-18" y="-10" width="36" height="28" rx="2" fill={RUST} />
          <path d="M-11,18 L-11,2 C-11,-5 11,-5 11,2 L11,18 Z" fill="#3B2114" />
          <path d="M-6,16 C-6,8 0,4 0,4 C0,4 6,8 6,16 Z" fill={OCHRE} stroke="none" />
          <rect x="-21" y="-14" width="42" height="5" rx="1.5" fill={WOOD} />
        </g>
      );

    case 'kit-copper-rack':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <line x1="-19" y1="-12" x2="19" y2="-12" strokeWidth="2.6" />
          <line x1="-10" y1="-12" x2="-10" y2="-3" strokeWidth="1.8" />
          <line x1="8" y1="-12" x2="8" y2="-1" strokeWidth="1.8" />
          <circle cx="-10" cy="6" r="8" fill={AMBER} />
          <circle cx="8" cy="9" r="9.5" fill={RUST} />
          <circle cx="8" cy="9" r="5" fill={OCHRE} strokeWidth="1.2" />
        </g>
      );

    case 'kit-sink':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M0,-4 L0,-14 C0,-19 7,-19 7,-13" fill="none" stroke={OCHRE} strokeWidth="2.6" />
          <rect x="-18" y="-4" width="36" height="20" rx="3" fill={CREAM} />
          <rect x="-14" y="0" width="28" height="10" rx="2" fill="#B8DBE3" strokeWidth="1.3" />
        </g>
      );

    case 'kit-rolling-pin':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <g transform="rotate(-30)">
            <rect x="-22" y="-3" width="44" height="6" rx="3" fill={RUST} />
            <rect x="-14" y="-6.5" width="28" height="13" rx="3" fill={TAN} />
            <line x1="-10" y1="-3" x2="10" y2="-3" stroke={CREAM} strokeWidth="1.3" opacity="0.6" />
          </g>
        </g>
      );

    case 'kit-lattice-pie':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="0" cy="4" rx="20" ry="12" fill={SLATE} />
          <ellipse cx="0" cy="1" rx="16" ry="9" fill={OCHRE} />
          <path d="M-11,-3 L11,5 M-11,5 L11,-3 M0,-7 L0,9" stroke={AMBER} strokeWidth="2.4" />
          <ellipse cx="0" cy="1" rx="16" ry="9" fill="none" />
        </g>
      );

    case 'kit-whisk-bowl':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-17,2 C-17,15 -8,18 0,18 C8,18 17,15 17,2 Z" fill={SLATE} />
          <ellipse cx="0" cy="2" rx="17" ry="4.5" fill={CREAM} />
          <g transform="translate(6,-6) rotate(22)">
            <rect x="-2" y="-14" width="4" height="12" rx="1.5" fill={WOOD} />
            <ellipse cx="0" cy="3" rx="4.5" ry="7" fill="none" strokeWidth="1.5" />
          </g>
        </g>
      );

    case 'kit-teapot':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10,-4 C18,-5 19,8 10,9" fill="none" strokeWidth="2.6" />
          <path d="M-10,2 L-19,-6 L-15,-9 L-8,-3" fill={SLATE} />
          <ellipse cx="0" cy="4" rx="13" ry="11" fill={SLATE} />
          <path d="M-8,-6 C-6,-11 6,-11 8,-6 Z" fill={OCHRE} />
          <circle cx="0" cy="-12" r="2.5" fill={OCHRE} />
        </g>
      );

    case 'kit-muffins':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-12,2 L12,2 L9,17 L-9,17 Z" fill={RUST} />
          <line x1="-5" y1="2" x2="-4" y2="17" strokeWidth="1.3" />
          <line x1="5" y1="2" x2="4" y2="17" strokeWidth="1.3" />
          <path d="M-14,2 C-14,-11 14,-11 14,2 C10,5 -10,5 -14,2 Z" fill={OCHRE} />
          <circle cx="-4" cy="-3" r="1.5" fill={WOOD} stroke="none" />
          <circle cx="4" cy="-2" r="1.5" fill={WOOD} stroke="none" />
          <circle cx="0" cy="-6" r="1.5" fill={WOOD} stroke="none" />
        </g>
      );

    case 'kit-bear-baker':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="-8" cy="-12" r="3.5" fill={WOOD} />
          <circle cx="8" cy="-12" r="3.5" fill={WOOD} />
          <rect x="-10" y="3" width="20" height="16" rx="4" fill={CREAM} />
          <line x1="-4" y1="3" x2="-4" y2="19" stroke={SLATE} strokeWidth="2" />
          <line x1="4" y1="3" x2="4" y2="19" stroke={SLATE} strokeWidth="2" />
          <circle cx="0" cy="-5" r="9.5" fill={WOOD} />
          <path d="M-8,-13 C-10,-21 10,-21 8,-13 Z" fill={CREAM} />
          <circle cx="0" cy="-2" r="1.6" fill={INK} stroke="none" />
        </g>
      );

    case 'kit-cookie-cutters':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M0,-18 L4.5,-6 L17,-6 L7,2 L11,15 L0,7 L-11,15 L-7,2 L-17,-6 L-4.5,-6 Z"
            fill="none"
            stroke={OCHRE}
            strokeWidth="4"
          />
          <path
            d="M0,-18 L4.5,-6 L17,-6 L7,2 L11,15 L0,7 L-11,15 L-7,2 L-17,-6 L-4.5,-6 Z"
            fill="none"
            strokeWidth="1.5"
          />
        </g>
      );

    case 'kit-oven-mitt':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <g transform="rotate(-12)">
            <path d="M-9,-15 C-9,-21 9,-21 9,-15 L9,2 C14,0 17,5 12,10 L9,14 L-9,14 Z" fill={RUST} />
            <rect x="-10" y="10" width="20" height="6" rx="2" fill={CREAM} />
            <path d="M-5,-8 L5,2 M5,-8 L-5,2" stroke={OCHRE} strokeWidth="1.3" />
          </g>
        </g>
      );

    case 'kit-spice-jar':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-10" y="-8" width="20" height="25" rx="4" fill="#F2DEC1" />
          <rect x="-7" y="0" width="14" height="10" rx="1.5" fill={CREAM} />
          <rect x="-8" y="-15" width="16" height="7" rx="2" fill={WOOD} />
          <line x1="-4" y1="5" x2="4" y2="5" stroke={RUST} strokeWidth="2.2" />
        </g>
      );

    case 'kit-wooden-spoons':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <g transform="rotate(-28)">
            <rect x="-2" y="-18" width="4" height="20" rx="2" fill={AMBER} />
            <ellipse cx="0" cy="9" rx="7" ry="9" fill={OCHRE} />
            <ellipse cx="0" cy="9" rx="4" ry="5.5" fill={AMBER} />
          </g>
        </g>
      );

    case 'kit-honey-jar':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="0" cy="5" rx="14" ry="13" fill={OCHRE} />
          <rect x="-8" y="-12" width="16" height="6" rx="2" fill={CREAM} />
          <path d="M-10,-3 Q-3,3 4,-2 Q9,2 12,-3" fill="none" stroke={CREAM} strokeWidth="2.4" />
        </g>
      );

    case 'kit-egg-timer':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-11" y="-18" width="22" height="4" rx="1.5" fill={OCHRE} />
          <rect x="-11" y="14" width="22" height="4" rx="1.5" fill={OCHRE} />
          <path d="M-9,-14 L9,-14 L2,0 L9,14 L-9,14 L-2,0 Z" fill="#E3F2F5" />
          <polygon points="-6,14 6,14 0,6" fill={AMBER} stroke="none" />
        </g>
      );

    /* ==================== 7. GOLDEN LEAF PARK ==================== */
    case 'prk-gazebo':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="-21,-4 0,-18 21,-4" fill={RUST} />
          <line x1="-14" y1="-4" x2="-14" y2="14" strokeWidth="2.4" />
          <line x1="14" y1="-4" x2="14" y2="14" strokeWidth="2.4" />
          <line x1="0" y1="-4" x2="0" y2="14" strokeWidth="2" />
          <rect x="-19" y="14" width="38" height="5" rx="1.5" fill={TAN} />
        </g>
      );

    case 'prk-swings':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-19,17 L-12,-14 L12,-14 L19,17" fill="none" stroke={WOOD} strokeWidth="2.6" />
          <line x1="-5" y1="-14" x2="-5" y2="9" strokeWidth="1.6" />
          <line x1="5" y1="-14" x2="5" y2="9" strokeWidth="1.6" />
          <rect x="-8" y="8" width="16" height="4" rx="1.5" fill={AMBER} />
        </g>
      );

    case 'prk-slide':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-14,16 L-14,-14 M-18,-8 L-10,-8 M-18,0 L-10,0 M-18,8 L-10,8" stroke={WOOD} strokeWidth="2.2" />
          <path d="M-12,-12 C-2,-12 4,14 19,14 L19,17 C2,17 -4,-7 -12,-7 Z" fill={OCHRE} />
        </g>
      );

    case 'prk-fountain':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="0" cy="13" rx="20" ry="7" fill="#D0C2AE" />
          <rect x="-3.5" y="-5" width="7" height="18" fill="#B5A692" />
          <ellipse cx="0" cy="-3" rx="11" ry="4" fill="#89C2CE" />
          <path d="M0,-7 C-4,-15 -9,-13 -10,-7 M0,-7 C4,-15 9,-13 10,-7" fill="none" stroke={SLATE} strokeWidth="2" />
        </g>
      );

    case 'prk-picnic':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="-20,12 -11,-10 17,-10 20,12" fill={CREAM} />
          <path d="M-15,0 L18,0 M-17,6 L19,6 M-3,-10 L-4,12 M7,-10 L8,12" stroke={RUST} strokeWidth="2.2" />
          <polygon points="-20,12 -11,-10 17,-10 20,12" fill="none" />
          <circle cx="-4" cy="-3" r="4" fill={OCHRE} />
        </g>
      );

    case 'prk-chestnut-cart':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-15" y="-1" width="28" height="14" rx="2" fill={WOOD} />
          <path d="M-18,-10 L16,-10 L14,-4 L-16,-4 Z" fill={AMBER} />
          <line x1="-12" y1="-4" x2="-12" y2="-1" strokeWidth="2" />
          <line x1="10" y1="-4" x2="10" y2="-1" strokeWidth="2" />
          <circle cx="-8" cy="15" r="5" fill={TAN} />
          <circle cx="8" cy="15" r="5" fill={TAN} />
        </g>
      );

    case 'prk-swans':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {inTray && <path d="M-21,15 Q0,18 21,15" fill="none" stroke={SLATE} strokeWidth="2" />}
          <path d="M-16,10 C-16,2 -6,0 4,2 C10,3 14,9 12,12 L-14,12 Z" fill={CREAM} />
          <path d="M-12,3 C-16,-6 -6,-14 -12,-18" fill="none" stroke={CREAM} strokeWidth="4.5" />
          <path d="M-12,3 C-16,-6 -6,-14 -12,-18" fill="none" strokeWidth="1.6" />
          <circle cx="-13" cy="-18" r="3.5" fill={CREAM} />
          <polygon points="-16,-18 -21,-16 -16,-15" fill={AMBER} />
        </g>
      );

    case 'prk-footbridge':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-22,12 Q0,-6 22,12 L22,18 Q0,2 -22,18 Z" fill={TAN} />
          <path d="M-21,2 Q0,-16 21,2" fill="none" stroke={WOOD} strokeWidth="2.4" />
          <line x1="-14" y1="-1" x2="-14" y2="8" strokeWidth="1.8" />
          <line x1="0" y1="-6" x2="0" y2="4" strokeWidth="1.8" />
          <line x1="14" y1="-1" x2="14" y2="8" strokeWidth="1.8" />
        </g>
      );

    case 'prk-diamond-kite':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="0,-20 13,-4 0,10 -13,-4" fill={AMBER} />
          <polygon points="0,-20 13,-4 0,-4" fill={OCHRE} />
          <polygon points="0,-4 -13,-4 0,10" fill={SLATE} />
          <line x1="0" y1="-20" x2="0" y2="10" strokeWidth="1.4" />
          <line x1="-13" y1="-4" x2="13" y2="-4" strokeWidth="1.4" />
          <path d="M0,10 Q6,15 1,20" fill="none" stroke={RUST} strokeWidth="1.8" />
        </g>
      );

    case 'prk-sandwich-box':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-15" y="-10" width="30" height="22" rx="4" fill={CREAM} />
          <path d="M-15,-2 L15,-2 M-15,5 L15,5 M-5,-10 L-5,12 M5,-10 L5,12" stroke={RUST} strokeWidth="2.2" />
          <rect x="-15" y="-10" width="30" height="22" rx="4" fill="none" />
          <path d="M-6,-10 C-6,-16 6,-16 6,-10" fill="none" stroke={WOOD} strokeWidth="2.4" />
        </g>
      );

    case 'prk-brass-whistle':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-4" y="-16" width="8" height="32" rx="3.5" fill={OCHRE} />
          <circle cx="0" cy="-19" r="3" fill="none" stroke={OCHRE} strokeWidth="2" />
          <line x1="-4" y1="3" x2="4" y2="3" strokeWidth="1.5" />
        </g>
      );

    case 'prk-toy-sailboat':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <line x1="-1" y1="-19" x2="-1" y2="8" strokeWidth="2.2" />
          <polygon points="-1,-17 14,4 -1,4" fill={CREAM} />
          <polygon points="-1,-13 -12,4 -1,4" fill={OCHRE} />
          <path d="M-18,7 L18,7 L12,17 L-12,17 Z" fill={SLATE} />
        </g>
      );

    case 'prk-frisbee':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="0" cy="0" rx="18" ry="9" fill={SLATE} />
          <ellipse cx="0" cy="-1.5" rx="12" ry="5" fill="none" stroke={CREAM} strokeWidth="1.5" />
        </g>
      );

    case 'prk-tennis-ball':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="0" cy="0" r="14" fill="#C9D94C" />
          <path d="M-9,-10 C-3,-4 -3,4 -9,10 M9,-10 C3,-4 3,4 9,10" fill="none" stroke={CREAM} strokeWidth="2.2" />
          <circle cx="0" cy="0" r="14" fill="none" />
        </g>
      );

    case 'prk-oak-brooch':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M0,-18 C5,-13 11,-11 9,-4 C14,-2 13,6 7,7 C10,12 4,15 0,12 C-4,15 -10,12 -7,7 C-13,6 -14,-2 -9,-4 C-11,-11 -5,-13 0,-18 Z" fill={OCHRE} />
          <line x1="0" y1="-12" x2="0" y2="19" strokeWidth="1.8" />
        </g>
      );

    /* ==================== 8. AUTUMN FOOTBALL STADIUM ==================== */
    case 'std-scoreboard':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <line x1="-10" y1="10" x2="-10" y2="20" strokeWidth="2.8" />
          <line x1="10" y1="10" x2="10" y2="20" strokeWidth="2.8" />
          <rect x="-20" y="-14" width="40" height="24" rx="2.5" fill="#2B3338" />
          <text x="0" y="3" textAnchor="middle" fontSize="13" fontWeight="800" fill={OCHRE} stroke="none">2 - 1</text>
        </g>
      );

    case 'std-floodlight':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <line x1="0" y1="-3" x2="0" y2="22" strokeWidth="3" />
          <rect x="-17" y="-17" width="34" height="14" rx="2" fill="#3B4248" />
          <circle cx="-10" cy="-10" r="3" fill="#FFF2A6" />
          <circle cx="0" cy="-10" r="3" fill="#FFF2A6" />
          <circle cx="10" cy="-10" r="3" fill="#FFF2A6" />
        </g>
      );

    case 'std-goalkeeper':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-8" y="-1" width="16" height="14" rx="3" fill={OCHRE} />
          <circle cx="0" cy="-10" r="8" fill={WOOD} />
          <circle cx="-6" cy="-16" r="3" fill={WOOD} />
          <circle cx="6" cy="-16" r="3" fill={WOOD} />
          <circle cx="-13" cy="0" r="4.2" fill={CREAM} />
          <circle cx="13" cy="0" r="4.2" fill={CREAM} />
          <line x1="-4" y1="13" x2="-5" y2="21" strokeWidth="2.6" />
          <line x1="4" y1="13" x2="5" y2="21" strokeWidth="2.6" />
        </g>
      );

    case 'std-kickoff-ball':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="0" cy="0" r="16" fill={CREAM} />
          <polygon points="0,-6 6,-1 4,6 -4,6 -6,-1" fill={INK} />
          <path d="M0,-6 L0,-15 M6,-1 L14,-4 M4,6 L10,12 M-4,6 L-10,12 M-6,-1 L-14,-4" strokeWidth="1.5" />
        </g>
      );

    case 'std-left-goal':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-19,14 L-19,-10 L19,-10 L19,14" fill="none" stroke={CREAM} strokeWidth="3.2" />
          <path d="M-19,14 L-19,-10 L19,-10 L19,14" fill="none" strokeWidth="1.4" />
          <path d="M-12,-10 L-12,14 M-4,-10 L-4,14 M4,-10 L4,14 M12,-10 L12,14 M-19,-2 L19,-2 M-19,6 L19,6" stroke="#8CA0A8" strokeWidth="1.2" />
        </g>
      );

    case 'std-dugout':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-20,14 L-20,-6 C-20,-13 20,-13 20,-6 L20,14 Z" fill={SLATE} />
          <rect x="-16" y="4" width="32" height="6" rx="1.5" fill={TAN} />
        </g>
      );

    case 'std-trophy':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-11,-12 C-17,-12 -17,0 -10,0 M11,-12 C17,-12 17,0 10,0" fill="none" stroke={OCHRE} strokeWidth="2.8" />
          <path d="M-11,-15 L11,-15 C11,0 5,6 0,6 C-5,6 -11,0 -11,-15 Z" fill={OCHRE} />
          <rect x="-2.5" y="6" width="5" height="9" fill={OCHRE} />
          <rect x="-9" y="15" width="18" height="5" rx="1.5" fill={WOOD} />
        </g>
      );

    case 'std-pretzel-stall':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-16" y="-2" width="32" height="20" rx="2" fill={TAN} />
          <path d="M-20,-2 L-15,-14 L15,-14 L20,-2 Z" fill={RUST} />
          <rect x="-6" y="-14" width="12" height="12" fill={CREAM} />
          <circle cx="0" cy="7" r="4.5" fill="none" stroke={OCHRE} strokeWidth="2.6" />
        </g>
      );

    case 'std-souvenir-stall':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-17" y="-2" width="34" height="20" rx="2" fill={SLATE} />
          <path d="M-20,-2 L-16,-14 L16,-14 L20,-2 Z" fill={OCHRE} />
          <polygon points="-9,1 -3,1 -6,9" fill={RUST} />
          <polygon points="3,1 9,1 6,9" fill={CREAM} />
        </g>
      );

    case 'std-cleat-boot':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-16,-12 L-4,-12 L2,0 L16,3 C20,4 20,12 14,12 L-16,12 Z" fill={WOOD} />
          <line x1="-12" y1="12" x2="-12" y2="16" strokeWidth="2.5" />
          <line x1="-3" y1="12" x2="-3" y2="16" strokeWidth="2.5" />
          <line x1="6" y1="12" x2="6" y2="16" strokeWidth="2.5" />
          <line x1="14" y1="12" x2="14" y2="16" strokeWidth="2.5" />
        </g>
      );

    case 'std-referee-whistle':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="-13" cy="-8" r="4" fill="none" stroke={OCHRE} strokeWidth="2.4" />
          <path d="M-12,-4 L15,-4 L15,4 L2,4 C1,12 -6,15 -12,12 C-18,8 -18,-2 -12,-4 Z" fill="#C9D2D6" />
        </g>
      );

    case 'std-team-scarf':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-16,-12 L16,-12 L16,-2 L-16,-2 Z" fill={RUST} />
          <rect x="-8" y="-12" width="6" height="10" fill={OCHRE} />
          <rect x="4" y="-12" width="6" height="10" fill={OCHRE} />
          <rect x="4" y="-2" width="9" height="19" rx="2" fill={RUST} />
          <rect x="4" y="6" width="9" height="5" fill={OCHRE} />
        </g>
      );

    case 'std-corner-flag':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <line x1="-8" y1="-19" x2="-8" y2="20" stroke={CREAM} strokeWidth="3" />
          <line x1="-8" y1="-19" x2="-8" y2="20" strokeWidth="1.4" />
          <polygon points="-7,-18 17,-11 -7,-4" fill={AMBER} />
        </g>
      );

    case 'std-golden-ticket':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <g transform="rotate(-12)">
            <rect x="-20" y="-11" width="40" height="22" rx="3" fill={OCHRE} />
            <rect x="-15" y="-6" width="30" height="12" fill="none" strokeDasharray="3 2" strokeWidth="1.3" />
            <text x="0" y="3" textAnchor="middle" fontSize="8" fontWeight="800" fill={INK} stroke="none">VIP</text>
          </g>
        </g>
      );

    case 'std-megaphone':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-12" y="4" width="5" height="13" rx="2" fill={WOOD} />
          <polygon points="-17,-4 15,-15 15,11 -17,4" fill={OCHRE} />
          <ellipse cx="15" cy="-2" rx="3.5" ry="13" fill={RUST} />
        </g>
      );

    /* ==================== 9. STORYBOOK TOY & BOOK SHOP ==================== */
    case 'shp-rocking-horse':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-20,12 Q0,22 20,12" fill="none" stroke={WOOD} strokeWidth="3" />
          <line x1="-10" y1="4" x2="-12" y2="15" strokeWidth="2.4" />
          <line x1="10" y1="4" x2="12" y2="15" strokeWidth="2.4" />
          <ellipse cx="0" cy="0" rx="13" ry="6.5" fill={TAN} />
          <path d="M7,-2 L13,-14 L19,-10 L13,-4 L11,2 Z" fill={TAN} />
          <rect x="-4" y="-7" width="8" height="4" rx="1" fill={RUST} />
        </g>
      );

    case 'shp-teddy-bears':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="-9" cy="-14" r="3.8" fill={TAN} />
          <circle cx="9" cy="-14" r="3.8" fill={TAN} />
          <ellipse cx="0" cy="8" rx="11" ry="10" fill={TAN} />
          <circle cx="0" cy="-6" r="9.5" fill={TAN} />
          <ellipse cx="0" cy="-3" rx="4.5" ry="3.5" fill={CREAM} />
          <circle cx="0" cy="-4.5" r="1.5" fill={INK} stroke="none" />
          <path d="M-5,2 L5,6 M5,2 L-5,6" stroke={RUST} strokeWidth="2.2" />
        </g>
      );

    case 'shp-wooden-train':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-17" y="-2" width="22" height="12" rx="2" fill={AMBER} />
          <rect x="3" y="-11" width="13" height="21" rx="2" fill={RUST} />
          <rect x="6" y="-8" width="7" height="6" fill={CREAM} />
          <rect x="-14" y="-10" width="5" height="8" fill={SLATE} />
          <circle cx="-11" cy="13" r="4.5" fill={OCHRE} />
          <circle cx="1" cy="13" r="4.5" fill={OCHRE} />
          <circle cx="11" cy="13" r="4.5" fill={OCHRE} />
        </g>
      );

    case 'shp-cash-register':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-17" y="7" width="34" height="11" rx="2" fill={WOOD} />
          <path d="M-13,7 L-11,-11 L11,-11 L13,7 Z" fill={OCHRE} />
          <rect x="-7" y="-17" width="14" height="6" rx="1.5" fill={CREAM} />
          <circle cx="0" cy="12" r="2" fill={OCHRE} />
        </g>
      );

    case 'shp-shopkeeper':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="-8" cy="-12" r="3.5" fill={WOOD} />
          <circle cx="8" cy="-12" r="3.5" fill={WOOD} />
          <path d="M-12,18 L-10,2 L10,2 L12,18 Z" fill={SLATE} />
          <polygon points="-4,2 4,2 0,12" fill={CREAM} />
          <circle cx="0" cy="-5" r="9" fill={WOOD} />
          <circle cx="0" cy="-2" r="1.6" fill={INK} stroke="none" />
        </g>
      );

    case 'shp-postcard-rack':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <line x1="0" y1="-19" x2="0" y2="20" strokeWidth="2.4" />
          <line x1="-10" y1="20" x2="10" y2="20" strokeWidth="2.6" />
          <rect x="-12" y="-14" width="11" height="14" rx="1" fill={CREAM} />
          <rect x="1" y="-14" width="11" height="14" rx="1" fill={OCHRE} />
          <rect x="-12" y="2" width="11" height="12" rx="1" fill={SLATE} />
          <rect x="1" y="2" width="11" height="12" rx="1" fill={AMBER} />
        </g>
      );

    case 'shp-snowglobe':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="0" cy="-3" r="14" fill="#CBE4EC" />
          <polygon points="-7,4 0,-6 7,4" fill={RUST} />
          <rect x="-5" y="4" width="10" height="5" fill={CREAM} />
          <rect x="-12" y="9" width="24" height="9" rx="3" fill={WOOD} />
          <circle cx="-5" cy="-9" r="1.2" fill={CREAM} stroke="none" />
          <circle cx="6" cy="-7" r="1.2" fill={CREAM} stroke="none" />
        </g>
      );

    case 'shp-candy-jars':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-11" y="-8" width="22" height="26" rx="5" fill="#E3F0F4" />
          <rect x="-8" y="-15" width="16" height="7" rx="2" fill={OCHRE} />
          <circle cx="-4" cy="7" r="4" fill={RUST} />
          <circle cx="4" cy="10" r="4" fill={AMBER} />
          <circle cx="2" cy="1" r="4" fill={CREAM} />
        </g>
      );

    case 'shp-open-storybook':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-21,-10 C-11,-14 -2,-11 0,-7 C2,-11 11,-14 21,-10 L21,12 C11,8 2,11 0,14 C-2,11 -11,8 -21,12 Z" fill={CREAM} />
          <line x1="0" y1="-7" x2="0" y2="14" strokeWidth="1.6" />
          <line x1="-15" y1="-4" x2="-5" y2="-4" stroke={AMBER} strokeWidth="1.6" />
          <line x1="-15" y1="2" x2="-5" y2="2" strokeWidth="1.4" />
          <circle cx="10" cy="0" r="4" fill={OCHRE} />
        </g>
      );

    case 'shp-tin-duck':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="-2" cy="6" rx="13" ry="9" fill={OCHRE} />
          <circle cx="8" cy="-6" r="7" fill={OCHRE} />
          <polygon points="14,-7 21,-4 14,-2" fill={RUST} />
          <circle cx="10" cy="-7" r="1.3" fill={INK} stroke="none" />
          <path d="M-18,3 C-22,-1 -22,7 -18,5 L-15,5" fill="none" stroke={SLATE} strokeWidth="2.2" />
        </g>
      );

    case 'shp-porcelain-tea':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10,-4 C17,-5 17,7 10,8" fill="none" strokeWidth="2.4" />
          <path d="M-10,2 L-18,-5 L-15,-8 L-8,-2" fill={CREAM} />
          <ellipse cx="0" cy="4" rx="12" ry="10" fill={CREAM} />
          <circle cx="0" cy="4" r="3.5" fill={RUST} stroke="none" />
          <circle cx="0" cy="-9" r="2.2" fill={OCHRE} />
        </g>
      );

    case 'shp-spinning-top':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-2" y="-18" width="4" height="7" rx="1.5" fill={WOOD} />
          <path d="M-16,-6 C-16,-12 16,-12 16,-6 L2,15 C1,18 -1,18 -2,15 Z" fill={RUST} />
          <path d="M-13,-2 L13,-2 L9,5 L-9,5 Z" fill={OCHRE} />
        </g>
      );

    case 'shp-kaleidoscope':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <g transform="rotate(-35)">
            <rect x="-18" y="-6" width="36" height="12" rx="2.5" fill={SLATE} />
            <rect x="-14" y="-6" width="6" height="12" fill={OCHRE} />
            <rect x="8" y="-6" width="6" height="12" fill={OCHRE} />
          </g>
        </g>
      );

    case 'shp-wax-seal':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="0" cy="6" r="14" fill={RUST} />
          <circle cx="0" cy="6" r="9.5" fill="#9E3A1C" strokeWidth="1.3" />
          <rect x="-3.5" y="-17" width="7" height="18" rx="3" fill={WOOD} />
        </g>
      );

    case 'shp-coin-purse':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="-4" cy="-12" r="2.5" fill={OCHRE} />
          <circle cx="4" cy="-12" r="2.5" fill={OCHRE} />
          <path d="M-11,-7 L11,-7 L16,10 C16,16 -16,16 -16,10 Z" fill={AMBER} />
          <circle cx="0" cy="5" r="4" fill={OCHRE} strokeWidth="1.2" />
        </g>
      );

    /* ==================== 10. CONSERVATORY MUSIC ROOM ==================== */
    case 'mus-chimes':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <line x1="-16" y1="-13" x2="16" y2="-13" stroke={WOOD} strokeWidth="3" />
          <rect x="-11" y="-11" width="4" height="24" rx="1.5" fill={OCHRE} />
          <rect x="-4" y="-11" width="4" height="29" rx="1.5" fill={OCHRE} />
          <rect x="3" y="-11" width="4" height="22" rx="1.5" fill={OCHRE} />
          <rect x="10" y="-11" width="4" height="26" rx="1.5" fill={OCHRE} />
        </g>
      );

    case 'mus-grand-piano':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-19,4 L-19,-14 C-19,-18 -6,-18 -2,-11 C2,-4 19,-4 19,6 L-19,6 Z" fill={WOOD} />
          <rect x="-19" y="4" width="26" height="6" fill={CREAM} />
          <line x1="-15" y1="10" x2="-15" y2="20" strokeWidth="2.4" />
          <line x1="14" y1="10" x2="14" y2="20" strokeWidth="2.4" />
        </g>
      );

    case 'mus-owl':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="0" cy="3" rx="12" ry="14" fill={WOOD} />
          <ellipse cx="0" cy="6" rx="7" ry="9" fill={CREAM} />
          <circle cx="-5" cy="-4" r="4.2" fill={CREAM} />
          <circle cx="5" cy="-4" r="4.2" fill={CREAM} />
          <circle cx="-5" cy="-4" r="1.6" fill={INK} stroke="none" />
          <circle cx="5" cy="-4" r="1.6" fill={INK} stroke="none" />
          <polygon points="-2,-1 2,-1 0,3" fill={OCHRE} />
        </g>
      );

    case 'mus-violin-fox':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <g transform="rotate(24)">
            <rect x="-2" y="-21" width="4" height="17" rx="1" fill={WOOD} />
            <ellipse cx="0" cy="3" rx="7.5" ry="6.5" fill={AMBER} />
            <ellipse cx="0" cy="11" rx="10" ry="8" fill={AMBER} />
            <line x1="-14" y1="5" x2="14" y2="2" stroke={CREAM} strokeWidth="2" />
          </g>
        </g>
      );

    case 'mus-cello-bear':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-2" y="-20" width="4" height="15" fill={WOOD} />
          <ellipse cx="0" cy="-1" rx="8.5" ry="7.5" fill={RUST} />
          <ellipse cx="0" cy="9" rx="12" ry="10" fill={RUST} />
          <line x1="0" y1="19" x2="0" y2="23" strokeWidth="2" />
        </g>
      );

    case 'mus-french-horn':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="-2" cy="0" r="12" fill="none" stroke={OCHRE} strokeWidth="4.2" />
          <circle cx="-2" cy="0" r="12" fill="none" strokeWidth="1.5" />
          <path d="M5,8 L18,16 L18,2 Z" fill={OCHRE} />
        </g>
      );

    case 'mus-gramophone':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-15" y="7" width="30" height="12" rx="2" fill={WOOD} />
          <path d="M-8,7 C-8,-6 4,-16 17,-16 L17,-2 C9,-2 2,1 -3,7 Z" fill={OCHRE} />
          <ellipse cx="17" cy="-9" rx="3.5" ry="7" fill={AMBER} />
        </g>
      );

    case 'mus-metronome':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="-13,18 -6,-16 6,-16 13,18" fill={WOOD} />
          <polygon points="-6,14 -3,-11 3,-11 6,14" fill={TAN} />
          <line x1="0" y1="12" x2="10" y2="-13" stroke={OCHRE} strokeWidth="2.4" />
        </g>
      );

    case 'mus-guitar':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-2.2" y="-21" width="4.4" height="19" rx="1" fill={WOOD} />
          <ellipse cx="0" cy="4" rx="8.5" ry="7.5" fill={TAN} />
          <ellipse cx="0" cy="13" rx="11.5" ry="9" fill={TAN} />
          <circle cx="0" cy="5" r="3" fill="#3B2114" />
        </g>
      );

    case 'mus-tuning-fork':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-8,-17 L-8,0 C-8,6 8,6 8,0 L8,-17" fill="none" stroke="#B5CAD4" strokeWidth="4" />
          <path d="M-8,-17 L-8,0 C-8,6 8,6 8,0 L8,-17" fill="none" strokeWidth="1.4" />
          <line x1="0" y1="5" x2="0" y2="19" stroke="#B5CAD4" strokeWidth="4" />
          <line x1="0" y1="5" x2="0" y2="19" strokeWidth="1.4" />
        </g>
      );

    case 'mus-brass-trumpet':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <g transform="rotate(-18)">
            <rect x="-17" y="-3" width="24" height="6" rx="2" fill={OCHRE} />
            <polygon points="7,-3 20,-10 20,10 7,3" fill={OCHRE} />
            <line x1="-6" y1="-9" x2="-6" y2="-3" strokeWidth="2.4" />
            <line x1="-1" y1="-9" x2="-1" y2="-3" strokeWidth="2.4" />
            <line x1="4" y1="-9" x2="4" y2="-3" strokeWidth="2.4" />
          </g>
        </g>
      );

    case 'mus-violin-rosin':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="0" cy="0" r="14" fill={CREAM} />
          <circle cx="0" cy="0" r="10" fill={AMBER} />
          <path d="M-4,-4 A5,5 0 0,1 3,-5" fill="none" stroke={CREAM} strokeWidth="2" opacity="0.7" />
        </g>
      );

    case 'mus-clarinet':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <g transform="rotate(-35)">
            <rect x="-3" y="-19" width="6" height="32" rx="2" fill="#2E2622" />
            <polygon points="-3,13 3,13 7,20 -7,20" fill="#2E2622" />
            <circle cx="0" cy="-7" r="1.6" fill={OCHRE} stroke="none" />
            <circle cx="0" cy="0" r="1.6" fill={OCHRE} stroke="none" />
            <circle cx="0" cy="7" r="1.6" fill={OCHRE} stroke="none" />
          </g>
        </g>
      );

    case 'mus-hand-bell':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-3" y="-19" width="6" height="12" rx="3" fill={WOOD} />
          <path d="M-9,-7 L9,-7 L14,12 L-14,12 Z" fill={OCHRE} />
          <circle cx="0" cy="14" r="3" fill={RUST} />
        </g>
      );

    case 'mus-treble-pin':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="0" cy="0" r="16" fill={SLATE} />
          <path d="M-4,7 C-4,12 4,13 4,8 L4,-11 C4,-15 -2,-15 -2,-10 C-2,-4 7,-2 7,3 C7,8 -6,7 -6,2 C-6,-2 -1,-4 3,-3" fill="none" stroke={OCHRE} strokeWidth="2.8" />
        </g>
      );

    /* ==================== 11. GRAND ATRIUM SHOPPING CENTRE ==================== */
    case 'mal-skylight-banner':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-20,-12 L20,-12 L20,10 L0,17 L-20,10 Z" fill={OCHRE} />
          <rect x="-15" y="-7" width="30" height="13" fill={CREAM} strokeWidth="1.2" />
          <path d="M-6,0 L0,-5 L6,0 L0,5 Z" fill={AMBER} />
        </g>
      );

    case 'mal-toybox-sign':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-18" y="-12" width="36" height="24" rx="3" fill={SLATE} />
          <rect x="-13" y="-7" width="26" height="14" rx="2" fill={CREAM} strokeWidth="1.2" />
          <circle cx="0" cy="0" r="4" fill={RUST} />
        </g>
      );

    case 'mal-booknook':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-18" y="-14" width="36" height="28" rx="2" fill={WOOD} />
          <rect x="-14" y="-10" width="7" height="20" fill={RUST} />
          <rect x="-6" y="-8" width="7" height="18" fill={OCHRE} />
          <rect x="2" y="-11" width="7" height="21" fill={SLATE} />
          <rect x="10" y="-7" width="5" height="17" fill={SAGE} />
        </g>
      );

    case 'mal-escalator':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-19,14 L-9,14 L12,-10 L20,-10 L20,-3 L15,-3 L-5,19 L-19,19 Z" fill={OCHRE} />
          <path d="M-19,7 L-10,7 L10,-16 L20,-16" fill="none" stroke={WOOD} strokeWidth="3" />
        </g>
      );

    case 'mal-clocktower':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-8" y="-16" width="16" height="36" rx="2" fill={WOOD} />
          <circle cx="0" cy="-6" r="8" fill={CREAM} />
          <line x1="0" y1="-6" x2="0" y2="-11" strokeWidth="1.8" />
          <line x1="0" y1="-6" x2="4" y2="-4" strokeWidth="1.8" />
        </g>
      );

    case 'mal-flower-kiosk':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-15" y="0" width="30" height="18" rx="2" fill={TAN} />
          <path d="M-19,0 L-14,-12 L14,-12 L19,0 Z" fill={SAGE} />
          <circle cx="-7" cy="4" r="4" fill={OCHRE} />
          <circle cx="0" cy="3" r="4" fill={RUST} />
          <circle cx="7" cy="4" r="4" fill={OCHRE} />
        </g>
      );

    case 'mal-fountain':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="0" cy="12" rx="20" ry="7" fill="#E3D7C4" />
          <rect x="-3.5" y="-5" width="7" height="17" fill="#C9BCAA" />
          <ellipse cx="0" cy="-3" rx="11" ry="4" fill="#89C2CE" />
          <path d="M0,-7 C-4,-15 -9,-13 -10,-7 M0,-7 C4,-15 9,-13 10,-7" fill="none" stroke={SLATE} strokeWidth="2" />
        </g>
      );

    case 'mal-pastry-parlour':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-13" y="4" width="26" height="11" rx="2" fill={CREAM} />
          <rect x="-10" y="-5" width="20" height="9" rx="2" fill="#EC8A84" />
          <circle cx="0" cy="-9" r="3.5" fill={RUST} />
          <rect x="-16" y="15" width="32" height="4" rx="1.5" fill={OCHRE} />
        </g>
      );

    case 'mal-stroller':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-14,-14 L-9,2 L13,2 L17,-7 C10,-12 0,-12 -6,-5" fill={SAGE} />
          <circle cx="-8" cy="11" r="5" fill={WOOD} />
          <circle cx="11" cy="11" r="5" fill={WOOD} />
        </g>
      );

    case 'mal-snowglobe-gift':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="0" cy="-3" r="14" fill="#D5EDF2" />
          <circle cx="0" cy="-2" r="5" fill={AMBER} />
          <rect x="-11" y="9" width="22" height="9" rx="2.5" fill={OCHRE} />
        </g>
      );

    case 'mal-dried-bouquet':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="-14,-5 14,-5 6,16 -6,16" fill={TAN} />
          <circle cx="-5" cy="-10" r="4.5" fill={RUST} />
          <circle cx="5" cy="-9" r="4.5" fill={OCHRE} />
          <circle cx="0" cy="-14" r="4.5" fill={AMBER} />
        </g>
      );

    case 'mal-macaron-box':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="0" cy="-5" rx="15" ry="6" fill="#EC8A84" />
          <rect x="-14" y="-1" width="28" height="4" rx="2" fill={CREAM} />
          <ellipse cx="0" cy="6" rx="15" ry="6" fill="#EC8A84" />
        </g>
      );

    case 'mal-brass-compass':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="0" cy="0" r="16" fill={OCHRE} />
          <circle cx="0" cy="0" r="11" fill={CREAM} />
          <polygon points="0,-9 3,0 0,9 -3,0" fill={RUST} strokeWidth="1.2" />
        </g>
      );

    case 'mal-gold-coin':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="0" cy="0" r="15" fill={OCHRE} />
          <circle cx="0" cy="0" r="11" fill="#F2C85B" strokeWidth="1.3" />
          <path d="M0,-6 L2,-1 L6,0 L2,1 L0,6 L-2,1 L-6,0 L-2,-1 Z" fill={AMBER} strokeWidth="1" />
        </g>
      );

    case 'mal-mini-teddy':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="-8" cy="-13" r="3.5" fill={AMBER} />
          <circle cx="8" cy="-13" r="3.5" fill={AMBER} />
          <ellipse cx="0" cy="8" rx="10" ry="9" fill={AMBER} />
          <circle cx="0" cy="-5" r="9" fill={AMBER} />
          <ellipse cx="0" cy="-2" rx="4" ry="3" fill={CREAM} />
          <circle cx="0" cy="-3.5" r="1.4" fill={INK} stroke="none" />
        </g>
      );

    case 'roam-brass-button':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="0" cy="0" r="14" fill={OCHRE} />
          <circle cx="0" cy="0" r="10.5" fill="#F0BA52" strokeWidth="1.2" />
          <circle cx="-3.5" cy="-3.5" r="1.7" fill={INK} stroke="none" />
          <circle cx="3.5" cy="-3.5" r="1.7" fill={INK} stroke="none" />
          <circle cx="-3.5" cy="3.5" r="1.7" fill={INK} stroke="none" />
          <circle cx="3.5" cy="3.5" r="1.7" fill={INK} stroke="none" />
          <path d="M-3.5,-3.5 L3.5,3.5 M3.5,-3.5 L-3.5,3.5" stroke={RUST} strokeWidth="1.5" />
        </g>
      );

    case 'roam-tiny-key':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <g transform="rotate(-35)">
            <circle cx="-11" cy="0" r="7" fill="none" stroke={OCHRE} strokeWidth="3.2" />
            <circle cx="-11" cy="0" r="7" fill="none" strokeWidth="1.3" />
            <rect x="-4" y="-2" width="21" height="4" rx="1.5" fill={OCHRE} />
            <rect x="9" y="2" width="3.5" height="6" rx="1" fill={OCHRE} />
            <rect x="14" y="2" width="3.5" height="5" rx="1" fill={OCHRE} />
          </g>
        </g>
      );

    case 'roam-pinecone':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="0" cy="1" rx="12" ry="16" fill={WOOD} />
          <path d="M-7,-7 Q0,-3 7,-7 M-9,-1 Q0,3 9,-1 M-9,5 Q0,9 9,5 M-6,11 Q0,14 6,11" fill="none" stroke={OCHRE} strokeWidth="1.6" />
          <line x1="0" y1="-15" x2="0" y2="-19" strokeWidth="2.2" />
        </g>
      );

    case 'roam-acorn-cap':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-11,-1 C-11,13 0,18 0,18 C0,18 11,13 11,-1 Z" fill={AMBER} />
          <path d="M-13,-1 C-13,-10 13,-10 13,-1 Z" fill={WOOD} />
          <path d="M-7,-6 L-3,-2 M0,-7 L4,-2 M-2,-2 L2,-7" stroke="#57341D" strokeWidth="1.3" />
          <path d="M0,-9 C0,-14 4,-16 6,-13" fill="none" strokeWidth="2.2" />
        </g>
      );

    case 'roam-origami-crane':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="-2,4 0,-13 10,2" fill={CREAM} />
          <polygon points="-14,-4 -2,4 8,4 19,-6 8,9 -4,9" fill="#F2E4CE" />
          <polygon points="-14,-4 -9,-12 -18,-10" fill={CREAM} />
          <polygon points="8,4 19,-13 15,2" fill={OCHRE} />
        </g>
      );

    case 'roam-beetle':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-11,-3 L-17,-6 M-12,4 L-18,6 M-10,11 L-15,15 M11,-3 L17,-6 M12,4 L18,6 M10,11 L15,15" strokeWidth="1.6" />
          <path d="M-4,-13 L-8,-19 M4,-13 L8,-19" strokeWidth="1.6" />
          <ellipse cx="0" cy="-9" rx="7" ry="5" fill="#2E4A52" />
          <ellipse cx="0" cy="4" rx="12" ry="13" fill={SLATE} />
          <line x1="0" y1="-8" x2="0" y2="17" strokeWidth="1.8" />
          <circle cx="-5" cy="1" r="2" fill={OCHRE} stroke="none" />
          <circle cx="5" cy="6" r="2" fill={OCHRE} stroke="none" />
        </g>
      );

    default:
      return null;
  }
};

interface ExtendedCoverPropArtworkProps {
  id: CoverPropId;
  isOpened: boolean;
}

/**
 * Interactive Phase 2 cover props for all 11 extended dioramas (33 props).
 */
export const ExtendedCoverPropArtwork: React.FC<ExtendedCoverPropArtworkProps> = ({
  id,
  isOpened,
}) => {
  switch (id) {
    /* Haystacks & Leaf Piles */
    case 'cover-farm-hay':
    case 'cover-prk-leaves':
      if (isOpened) {
        return (
          <g stroke={INK} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <ellipse cx="0" cy="6" rx="28" ry="12" fill="#C99A4E" opacity="0.45" stroke="none" />
            <path d="M-36,-10 Q-26,-18 -18,-8 Q-28,-2 -36,-10 Z" fill={OCHRE} />
            <path d="M36,-10 Q26,-18 18,-8 Q28,-2 36,-10 Z" fill={AMBER} />
          </g>
        );
      }
      return (
        <g className="anim-cover-wiggle" stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="0" cy="18" rx="38" ry="10" fill="rgba(43,29,20,0.22)" stroke="none" />
          <path d="M-36,14 C-32,-10 -12,-22 0,-20 C14,-22 32,-8 36,14 C20,20 -20,20 -36,14 Z" fill={id === 'cover-farm-hay' ? OCHRE : RUST} />
          <path d="M-24,10 C-18,-6 -4,-12 8,-9 C18,-7 24,4 22,12 Z" fill={AMBER} />
        </g>
      );

    /* Crates, Pantry Tins, Gift Boxes & Luggage Trunks */
    case 'cover-farm-crate':
    case 'cover-zoo-trunk':
    case 'cover-cls-paintbox':
    case 'cover-cmp-coolbox':
    case 'cover-kit-pantrytin':
    case 'cover-std-kitbag':
    case 'cover-shp-giftbox':
    case 'cover-mal-pastrybox': {
      const boxFill =
        id === 'cover-shp-giftbox'
          ? SLATE
          : id === 'cover-kit-pantrytin'
          ? RUST
          : id === 'cover-mal-pastrybox'
          ? '#F0C7C2'
          : WOOD;
      const trimFill =
        id === 'cover-shp-giftbox' || id === 'cover-mal-pastrybox' ? OCHRE : TAN;
      if (isOpened) {
        return (
          <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="-30" y="-12" width="60" height="32" rx="4" fill="#3B2314" />
            <path d="M-30,-12 L-36,-32 L36,-32 L30,-12 Z" fill={boxFill} />
            <rect x="-30" y="4" width="60" height="16" rx="3" fill={boxFill} />
          </g>
        );
      }
      return (
        <g className="anim-cover-wiggle" stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="0" cy="22" rx="36" ry="9" fill="rgba(43,29,20,0.22)" stroke="none" />
          <rect x="-30" y="-14" width="60" height="34" rx="4" fill={boxFill} />
          <rect x="-32" y="-16" width="64" height="11" rx="3" fill={trimFill} />
          <rect x="-6" y="-8" width="12" height="9" rx="2" fill={OCHRE} />
        </g>
      );
    }

    /* Wicker Hampers & Souvenir Crates */
    case 'cover-prk-picnic':
    case 'cover-std-program':
    case 'cover-shp-basket':
      if (isOpened) {
        return (
          <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <ellipse cx="0" cy="2" rx="28" ry="12" fill="#5D3A21" />
            <g transform="translate(28, -14) rotate(24)">
              <ellipse cx="0" cy="0" rx="22" ry="9" fill="#D5A060" />
            </g>
          </g>
        );
      }
      return (
        <g className="anim-cover-wiggle" stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="0" cy="12" rx="34" ry="9" fill="rgba(43,29,20,0.2)" stroke="none" />
          <rect x="-30" y="-8" width="60" height="22" rx="4" fill="#D5A060" />
          <line x1="-28" y1="3" x2="28" y2="3" strokeWidth="1.3" opacity="0.6" />
          <path d="M-10,-8 C-10,-16 10,-16 10,-8" fill="none" stroke={RUST} strokeWidth="2.8" />
        </g>
      );

    /* Silver Cloche & Ice Bucket */
    case 'cover-rest-cloche':
    case 'cover-zoo-icebox':
      if (isOpened) {
        return (
          <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <ellipse cx="0" cy="10" rx="30" ry="10" fill="#B5C4CA" />
            <g transform="translate(28, -12) rotate(22)">
              <path d="M-20,6 C-20,-14 20,-14 20,6 Z" fill="#D4E0E5" />
            </g>
          </g>
        );
      }
      return (
        <g className="anim-cover-wiggle" stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="0" cy="12" rx="32" ry="10" fill="#B5C4CA" />
          <path d="M-26,8 C-26,-16 26,-16 26,8 Z" fill="#D4E0E5" />
          <circle cx="0" cy="-12" r="4" fill={OCHRE} />
        </g>
      );

    /* Leather Satchel, Menus, Folios & Book Stacks */
    case 'cover-cls-satchel':
    case 'cover-cls-bookpile':
    case 'cover-rest-menu':
    case 'cover-mus-recordcrate':
    case 'cover-mus-sheetfolder':
    case 'cover-shp-parcel':
      if (isOpened) {
        return (
          <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <g transform="translate(-32, 8) rotate(-14)">
              <rect x="-18" y="-8" width="36" height="16" rx="3" fill={RUST} />
            </g>
            <g transform="translate(32, 8) rotate(14)">
              <rect x="-18" y="-8" width="36" height="16" rx="3" fill={SLATE} />
            </g>
          </g>
        );
      }
      return (
        <g className="anim-cover-wiggle" stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="0" cy="18" rx="36" ry="9" fill="rgba(43,29,20,0.22)" stroke="none" />
          <rect x="-30" y="-12" width="60" height="28" rx="4" fill={id === 'cover-shp-parcel' ? TAN : RUST} />
          <rect x="-30" y="-12" width="60" height="12" rx="3" fill={OCHRE} />
          <rect x="-5" y="-4" width="10" height="10" rx="2" fill={CREAM} />
        </g>
      );

    /* Cloth Covers, Feed Sacks, Bedrolls, Totes & Tarps */
    case 'cover-farm-coop':
    case 'cover-zoo-feedbag':
    case 'cover-rest-basket':
    case 'cover-cmp-knapsack':
    case 'cover-cmp-sleepingbag':
    case 'cover-kit-floursack':
    case 'cover-kit-teatowel':
    case 'cover-prk-boatcover':
    case 'cover-std-towel':
    case 'cover-mus-pianocloth':
    case 'cover-mal-bag-left':
    case 'cover-mal-florist': {
      const clothColor =
        id === 'cover-cmp-sleepingbag' || id === 'cover-mal-florist'
          ? SAGE
          : id === 'cover-std-towel' || id === 'cover-mus-pianocloth'
          ? SLATE
          : id === 'cover-mal-bag-left'
          ? RUST
          : CREAM;
      if (isOpened) {
        return (
          <g stroke={INK} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <g transform="translate(-32, -8) rotate(-20)">
              <rect x="-16" y="-10" width="32" height="20" rx="5" fill={clothColor} />
            </g>
          </g>
        );
      }
      return (
        <g className="anim-cover-wiggle" stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="0" cy="15" rx="34" ry="9" fill="rgba(43,29,20,0.2)" stroke="none" />
          <path d="M-32,10 C-28,-14 -12,-18 0,-18 C12,-18 28,-14 32,10 C18,17 -18,17 -32,10 Z" fill={clothColor} />
          <path d="M-18,-6 Q0,2 18,-6" fill="none" stroke={OCHRE} strokeWidth="2.6" />
        </g>
      );
    }

    default:
      return null;
  }
};

export type ExpertDecoyKind =
  | 'leaf'
  | 'pebble'
  | 'mushroom'
  | 'twig'
  | 'berry'
  | 'ribbon'
  | 'clover'
  | 'star';

export const ExpertDecoyArtwork: React.FC<{ kind: ExpertDecoyKind }> = ({ kind }) => {
  switch (kind) {
    case 'leaf':
      return (
        <g stroke={INK} strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-12,2 Q0,-12 13,0 Q0,11 -12,2 Z" fill={AMBER} />
          <line x1="-10" y1="2" x2="10" y2="0" strokeWidth="1.2" />
        </g>
      );
    case 'pebble':
      return (
        <g stroke={INK} strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="-2" cy="2" rx="11" ry="7" fill="#A69784" />
          <ellipse cx="6" cy="-4" rx="5.5" ry="4" fill="#BFB19E" />
        </g>
      );
    case 'mushroom':
      return (
        <g stroke={INK} strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-3.5" y="1" width="7" height="10" rx="2" fill={CREAM} />
          <path d="M-12,2 C-11,-10 11,-10 12,2 Z" fill={RUST} />
          <circle cx="-4" cy="-3" r="1.5" fill={CREAM} stroke="none" />
          <circle cx="4" cy="-2" r="1.5" fill={CREAM} stroke="none" />
        </g>
      );
    case 'twig':
      return (
        <g stroke={INK} strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-14,6 L14,-4 M-2,2 L-7,-7 M5,-1 L10,6" fill="none" stroke={WOOD} strokeWidth="3.2" />
          <path d="M-14,6 L14,-4" fill="none" strokeWidth="1.3" />
        </g>
      );
    case 'berry':
      return (
        <g stroke={INK} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-8,-6 Q0,-12 8,-6" fill="none" stroke={SAGE} strokeWidth="2.4" />
          <circle cx="-4" cy="2" r="4.5" fill={RUST} />
          <circle cx="4" cy="3" r="4.5" fill={AMBER} />
          <circle cx="0" cy="-2" r="4" fill={RUST} />
        </g>
      );
    case 'ribbon':
      return (
        <g stroke={INK} strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-12,-4 Q-4,6 0,0 Q4,-6 12,4" fill="none" stroke={SLATE} strokeWidth="3.6" />
          <path d="M-12,-4 Q-4,6 0,0 Q4,-6 12,4" fill="none" strokeWidth="1.2" />
        </g>
      );
    case 'clover':
      return (
        <g stroke={INK} strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="-4.5" cy="-4" r="4.5" fill={SAGE} />
          <circle cx="4.5" cy="-4" r="4.5" fill={SAGE} />
          <circle cx="0" cy="3.5" r="4.5" fill={SAGE} />
          <line x1="0" y1="6" x2="2" y2="13" strokeWidth="1.8" />
        </g>
      );
    case 'star':
      return (
        <g stroke={INK} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M0,-10 L2.8,-2.8 L10,0 L2.8,2.8 L0,10 L-2.8,2.8 L-10,0 L-2.8,-2.8 Z" fill={OCHRE} />
        </g>
      );
  }
};
