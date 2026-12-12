import React from 'react';
import { CoverPropId, ItemId } from '../data/sceneManifest';
import { ExtendedCoverPropArtwork, ExtendedItemArtwork } from './ExtendedItemArtwork';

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
    /* 1. Acorn Sign Emblem (hanging acorn sign on The Cozy Nook café wall) */
    case 'acorn-sign':
      return (
        <g stroke={INK} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          {/* Wrought-iron hanging rings */}
          <line x1="-11" y1="-22" x2="-11" y2="-16" strokeWidth="2.4" />
          <line x1="11" y1="-22" x2="11" y2="-16" strokeWidth="2.4" />
          <line x1="-18" y1="-22" x2="18" y2="-22" strokeWidth="2.4" />
          {/* Wooden sign plaque */}
          <rect x="-20" y="-16" width="40" height="38" rx="6" fill="#C99259" />
          <rect x="-15" y="-11" width="30" height="28" rx="3.5" fill={CREAM} strokeWidth="1.4" />
          {/* Carved acorn emblem */}
          <path d="M-8,1 C-8,11 0,14 0,14 C0,14 8,11 8,1 Z" fill={AMBER} />
          <path d="M-10,1 C-10,-7 10,-7 10,1 Z" fill="#6E4427" />
          <line x1="0" y1="-6" x2="1.5" y2="-9" strokeWidth="2" />
        </g>
      );

    /* 2. Wooden Rowing Oar (oar resting beside the wooden rowing boat) */
    case 'rowing-oar':
      return (
        <g stroke={INK} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          {inTray && (
            <path d="M-20,16 Q-4,20 18,14" fill="none" stroke={SLATE} strokeWidth="2.4" opacity="0.65" />
          )}
          <g transform="rotate(-38)">
            {/* Oar handle & shaft */}
            <rect x="-25" y="-2.5" width="34" height="5" rx="2.5" fill="#B87E4E" />
            <rect x="-25" y="-3.2" width="8" height="6.4" rx="2" fill={RUST} />
            {/* Collar leather wrap */}
            <rect x="-4" y="-3.6" width="5" height="7.2" rx="1.5" fill={OCHRE} />
            {/* Carved paddle blade */}
            <path
              d="M6,-2.8 L22,-8 C26,-8 28,-4 28,0 C28,4 26,8 22,8 L6,2.8 Z"
              fill="#D49A64"
            />
            <line x1="8" y1="0" x2="24" y2="0" strokeWidth="1.3" opacity="0.7" />
          </g>
        </g>
      );

    /* 3. Carved Pumpkin Boat (jack-o'-lantern pumpkin nestled inside small floating boat) */
    case 'pumpkin-boat':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {inTray && (
            <path d="M-24,17 Q0,22 24,17" fill="none" stroke={SLATE} strokeWidth="2.6" opacity="0.85" />
          )}
          {/* Small orange boat shell */}
          <path d="M-25,2 C-16,13 16,15 25,2 C24,14 14,19 -2,18 C-16,18 -25,12 -25,2 Z" fill={AMBER} />
          {/* Carved smiling autumn pumpkin inside */}
          <ellipse cx="0" cy="-1" rx="17" ry="12.5" fill="#EA8129" />
          <ellipse cx="0" cy="-1" rx="9" ry="12.5" fill="#F49D3B" />
          {/* Curly vine stem */}
          <path d="M-1,-13 C-1,-19 4,-20 6,-16" fill="none" stroke="#536340" strokeWidth="2.8" />
          {/* Happy carved jack-o'-lantern face */}
          <polygon points="-7,-3 -3,-7 -2,-1" fill="#3F1E0E" stroke="none" />
          <polygon points="7,-3 3,-7 2,-1" fill="#3F1E0E" stroke="none" />
          <path d="M-7,2 Q0,8 7,2 Q3,4 0,5 Q-3,4 -7,2 Z" fill="#3F1E0E" stroke="none" />
        </g>
      );

    /* 4. Garden Rake (wooden rake held by villager tending autumn leaves) */
    case 'garden-rake':
      return (
        <g stroke={INK} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <g transform="rotate(-32)">
            {/* Long wooden rake handle */}
            <rect x="-2.4" y="-24" width="4.8" height="32" rx="2.4" fill="#B57B4C" />
            {/* Fan-shaped rake tine head */}
            <path d="M-2,6 L-14,20 M-1,6 L-7,21 M0,6 L0,22 M1,6 L7,21 M2,6 L14,20" strokeWidth="2" />
            <path d="M-14,17 Q0,20 14,17" fill="none" stroke={RUST} strokeWidth="2.8" />
            {/* Tiny autumn leaf caught on tine */}
            <path d="M7,16 Q13,11 17,17 Q12,22 7,16 Z" fill={OCHRE} strokeWidth="1.4" />
          </g>
        </g>
      );

    /* 5. Cyclist Basket (wicker basket mounted on front of bicycle) */
    case 'cyclist-basket':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          {!inTray && <ellipse cx="0" cy="18" rx="18" ry="4" fill="rgba(43,29,20,0.18)" stroke="none" />}
          {/* Cozy autumn goodies peeking out (loaf & apple/leaf) */}
          <ellipse cx="-6" cy="-10" rx="8" ry="5.5" fill={OCHRE} />
          <circle cx="8" cy="-9" r="5.5" fill={RUST} />
          <path d="M8,-14 L9,-17" stroke="#536340" strokeWidth="2" />
          {/* Tapered woven wicker basket */}
          <path d="M-20,-8 L-15,15 C-8,17 8,17 15,15 L20,-8 Z" fill="#D5A060" />
          {/* Cross-hatched wicker weave */}
          <line x1="-18" y1="0" x2="18" y2="0" strokeWidth="1.2" opacity="0.65" />
          <line x1="-16" y1="8" x2="16" y2="8" strokeWidth="1.2" opacity="0.65" />
          <line x1="-9" y1="-7" x2="-7" y2="16" strokeWidth="1.2" opacity="0.6" />
          <line x1="0" y1="-7" x2="0" y2="16" strokeWidth="1.2" opacity="0.6" />
          <line x1="9" y1="-7" x2="7" y2="16" strokeWidth="1.2" opacity="0.6" />
          {/* Rim & leather handlebar straps */}
          <rect x="-21.5" y="-10" width="43" height="5" rx="2.5" fill="#B98245" />
          <rect x="-12" y="-12" width="4.5" height="9" rx="1.5" fill={RUST} />
          <rect x="7.5" y="-12" width="4.5" height="9" rx="1.5" fill={RUST} />
        </g>
      );

    /* 6. Cluster of Toadstools (group of spotted mushrooms in lower-left grass) */
    case 'toadstool-cluster':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          {!inTray && <ellipse cx="0" cy="18" rx="24" ry="5" fill="rgba(43,29,20,0.18)" stroke="none" />}
          {/* Tall center-left toadstool */}
          <rect x="-13" y="-3" width="10" height="20" rx="4" fill={CREAM} />
          <path d="M-24,-1 C-24,-17 8,-17 8,-1 Z" fill={RUST} />
          <circle cx="-14" cy="-8" r="2.4" fill={CREAM} stroke="none" />
          <circle cx="-4" cy="-10" r="2" fill={CREAM} stroke="none" />
          <circle cx="-8" cy="-4" r="1.6" fill={CREAM} stroke="none" />
          {/* Right medium amber toadstool */}
          <rect x="6" y="1" width="9" height="16" rx="3.5" fill={CREAM} />
          <path d="M-3,3 C-3,-11 23,-11 23,3 Z" fill={AMBER} />
          <circle cx="7" cy="-3" r="2" fill={CREAM} stroke="none" />
          <circle cx="15" cy="-1" r="1.7" fill={CREAM} stroke="none" />
          {/* Small foreground baby toadstool */}
          <rect x="-2" y="9" width="6.5" height="10" rx="2.5" fill={CREAM} />
          <path d="M-10,11 C-10,2 12,2 12,11 Z" fill={RUST} />
          <circle cx="1" cy="7" r="1.5" fill={CREAM} stroke="none" />
        </g>
      );

    /* 7. Large Harvest Pumpkin (plump orange pumpkin near left riverbank trees) */
    case 'harvest-pumpkin':
      return (
        <g stroke={INK} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          {!inTray && <ellipse cx="0" cy="17" rx="22" ry="5" fill="rgba(43,29,20,0.2)" stroke="none" />}
          {/* Curly stem & tiny leaf */}
          <path d="M-2,-13 C-2,-22 5,-23 8,-18" fill="none" stroke="#536340" strokeWidth="3.8" />
          <path d="M4,-15 Q13,-20 15,-12 Q9,-9 4,-15 Z" fill="#6F8956" strokeWidth="1.4" />
          {/* Plump ribbed harvest pumpkin */}
          <ellipse cx="-10" cy="3" rx="13" ry="15" fill={AMBER} />
          <ellipse cx="10" cy="3" rx="13" ry="15" fill={AMBER} />
          <ellipse cx="0" cy="3" rx="11" ry="16" fill="#EB842E" />
          {/* Sunlit ochre highlight rib */}
          <ellipse cx="0" cy="3" rx="5.5" ry="15.5" fill={OCHRE} opacity="0.65" stroke="none" />
          <ellipse cx="0" cy="3" rx="11" ry="16" fill="none" />
        </g>
      );

    /* 8. Jetty Post (timber dock post beside riverside characters) */
    case 'jetty-post':
      return (
        <g stroke={INK} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          {inTray && (
            <path d="M-20,17 Q-8,21 0,18 Q10,21 20,17" fill="none" stroke={SLATE} strokeWidth="2.8" />
          )}
          {/* Sturdy weathered timber dock bollard post */}
          <rect x="-10" y="-18" width="20" height="36" rx="4" fill="#9A623A" />
          {/* Wood grain hatch lines */}
          <line x1="-4" y1="-12" x2="-4" y2="12" strokeWidth="1.2" opacity="0.55" />
          <line x1="4" y1="-10" x2="4" y2="14" strokeWidth="1.2" opacity="0.55" />
          {/* Top cut-end ellipse */}
          <ellipse cx="0" cy="-17" rx="10" ry="3.8" fill="#C48C5A" />
          {/* Coiled hemp mooring rope wrapped around post */}
          <path d="M-12,-4 Q0,1 12,-4" fill="none" stroke="#E8CE9F" strokeWidth="4.4" />
          <path d="M-12,-4 Q0,1 12,-4" fill="none" stroke={INK} strokeWidth="1.4" />
          <path d="M-12,2 Q0,7 12,2" fill="none" stroke="#E8CE9F" strokeWidth="4.4" />
          <path d="M-12,2 Q0,7 12,2" fill="none" stroke={INK} strokeWidth="1.4" />
        </g>
      );

    /* 9. Café Teacup (warm steaming mug outside The Cozy Nook) */
    case 'cafe-teacup':
      return (
        <g stroke={INK} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          {!inTray && <ellipse cx="-1" cy="17" rx="17" ry="4.5" fill="rgba(43,29,20,0.2)" stroke="none" />}
          {/* Rising warm steam wisps */}
          <path d="M-6,-11 Q-9,-17 -5,-21" fill="none" stroke={AMBER} strokeWidth="1.8" opacity="0.8" />
          <path d="M2,-12 Q-1,-18 3,-23" fill="none" stroke={AMBER} strokeWidth="1.8" opacity="0.8" />
          {/* Ceramic saucer */}
          <ellipse cx="-1" cy="15" rx="19" ry="5" fill={OCHRE} />
          {/* Handle */}
          <path d="M11,-2 C20,-2 20,10 10,10" fill="none" stroke={INK} strokeWidth="4.2" />
          <path d="M11,-2 C18,-2 18,10 10,10" fill="none" stroke={CREAM} strokeWidth="2.1" />
          {/* Warm cream mug body */}
          <path d="M-14,-6 L12,-6 L10,12 C8,15 -10,15 -12,12 Z" fill={CREAM} />
          {/* Terracotta heart/stripe detail */}
          <path d="M-12,3 L10,3" stroke={RUST} strokeWidth="3.2" />
          {/* Steaming tea rim */}
          <ellipse cx="-1" cy="-6" rx="13" ry="3.6" fill="#C46B2B" />
        </g>
      );

    /* 10. Folded Market Awning (striped awning over village market stall) */
    case 'market-awning':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          {/* Slanted market canopy trapezoid */}
          <polygon points="-20,-12 20,-12 25,6 -25,6" fill={OCHRE} />
          {/* Striped terracotta & cream panels */}
          <polygon points="-12,-12 -4,-12 -5,6 -15,6" fill={RUST} />
          <polygon points="4,-12 12,-12 15,6 5,6" fill={RUST} />
          <polygon points="-4,-12 4,-12 5,6 -5,6" fill={CREAM} />
          {/* Scalloped valance hanging edge */}
          <path
            d="M-25,6 Q-20,15 -15,6 Q-10,15 -5,6 Q0,15 5,6 Q10,15 15,6 Q20,15 25,6"
            fill={RUST}
          />
          <polygon points="-20,-12 20,-12 25,6 -25,6" fill="none" />
          {/* Timber mounting bar */}
          <rect x="-22" y="-15" width="44" height="4" rx="2" fill="#7A4C2E" />
        </g>
      );

    /* 11. Chimney Smoke Puff (curving smoke plume rising from cottage chimney) */
    case 'chimney-smoke':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {/* Tiny brick chimney pot base (shown in tray for crystal-clear silhouette) */}
          {inTray && (
            <g>
              <rect x="-12" y="10" width="24" height="12" rx="2" fill="#BFA892" />
              <rect x="-15" y="7" width="30" height="5" rx="1.5" fill="#9E8975" />
            </g>
          )}
          {/* Curving storybook woodsmoke puffs */}
          <path
            d="M-3,7 C-10,1 -6,-8 2,-7 C-2,-15 8,-22 16,-16 C22,-12 20,-2 11,-2 C15,4 6,10 -3,7 Z"
            fill="#FFFDF8"
          />
          <circle cx="-11" cy="-14" r="5" fill="#FFFDF8" />
          <circle cx="17" cy="-21" r="3.5" fill="#FFFDF8" />
        </g>
      );

    /* 12. Stepping Stone (smooth river stone along shoreline edge) */
    case 'stepping-stone':
      return (
        <g stroke={INK} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          {inTray && (
            <path d="M-24,14 Q0,20 24,14" fill="none" stroke={SLATE} strokeWidth="2.6" opacity="0.8" />
          )}
          {/* Smooth rounded river stones */}
          <path
            d="M-23,8 C-23,-4 -12,-11 2,-10 C15,-9 23,-2 22,9 C21,15 10,17 -2,17 C-14,17 -23,14 -23,8 Z"
            fill="#B5ADA0"
          />
          {/* Sunlit stone top highlight */}
          <path
            d="M-15,0 C-10,-6 6,-7 14,-2 C8,2 -8,3 -15,0 Z"
            fill="#D9D2C5"
            stroke="none"
          />
          {/* Companion mossy pebble & tiny grass tuft */}
          <ellipse cx="14" cy="12" rx="9" ry="5" fill="#999184" />
          <path d="M-14,13 L-18,6 M-12,13 L-13,5" stroke="#5B7351" strokeWidth="1.8" />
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

    /* ==================== AUTUMN FUN FAIR ITEMS ==================== */

    /* F1. Ticket Booth Sign */
    case 'ticket-sign':
      return (
        <g stroke={INK} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-23" y="-13" width="46" height="26" rx="4" fill="#C48B50" />
          <rect x="-19" y="-9" width="38" height="18" rx="2.5" fill={CREAM} strokeWidth="1.4" />
          <path d="M-12,-3 L-8,-3 M-10,-3 L-10,4 M-4,-3 L-4,4 M3,-3 Q-1,-3 -1,0.5 Q-1,4 3,4 M7,-3 L7,4 M7,0.5 L12,-3 M7,0.5 L12,4" fill="none" strokeWidth="1.7" />
          <circle cx="-15" cy="-16" r="2.2" fill={OCHRE} />
          <circle cx="15" cy="-16" r="2.2" fill={OCHRE} />
        </g>
      );

    /* F2. Painted Carousel Horse */
    case 'carousel-horse':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          {/* Brass carousel pole */}
          <line x1="0" y1="-24" x2="0" y2="23" stroke={OCHRE} strokeWidth="3.6" />
          <line x1="0" y1="-24" x2="0" y2="23" stroke={INK} strokeWidth="1.2" />
          {/* Wooden steed body */}
          <path
            d="M-16,4 C-16,-5 -4,-7 4,-5 C9,-4 15,-12 19,-13 C22,-13 24,-9 21,-5 L16,-2 C15,4 11,9 6,9 L-11,9 C-16,9 -18,7 -16,4 Z"
            fill="#C99259"
          />
          {/* Flowing mane & tail */}
          <path d="M7,-6 C8,-12 13,-15 16,-14" fill="none" stroke={RUST} strokeWidth="3" />
          <path d="M-16,2 C-22,4 -24,11 -19,14" fill="none" stroke={RUST} strokeWidth="3.2" />
          {/* Saddle */}
          <path d="M-6,-6 Q0,-2 6,-6 L4,2 Q0,4 -4,2 Z" fill={SLATE} />
          {/* Prancing legs */}
          <path d="M-11,9 L-17,18 M-6,9 L-5,20 M6,9 L15,15 M10,8 L18,9" strokeWidth="2.4" />
          <circle cx="18" cy="-10" r="1.2" fill={INK} stroke="none" />
        </g>
      );

    /* F3. Glazed Caramel Apple */
    case 'caramel-apple':
      return (
        <g stroke={INK} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          {!inTray && <ellipse cx="0" cy="20" rx="14" ry="4" fill="rgba(43,29,20,0.2)" stroke="none" />}
          {/* Wooden candy stick */}
          <rect x="-2.2" y="-23" width="4.4" height="16" rx="2" fill="#D5A060" />
          {/* Ribbons around stick */}
          <path d="M-2,-11 Q-8,-14 -7,-8 Z" fill={OCHRE} />
          <path d="M2,-11 Q8,-14 7,-8 Z" fill={OCHRE} />
          {/* Plump glazed red-amber apple */}
          <path
            d="M0,-9 C-11,-12 -18,-3 -16,8 C-14,17 -6,21 0,19 C6,21 14,17 16,8 C18,-3 11,-12 0,-9 Z"
            fill={RUST}
          />
          {/* Caramel drip & glossy highlight */}
          <path
            d="M-15,5 C-11,11 -6,7 -2,11 C3,14 8,8 14,9 C11,16 5,19 0,18 C-6,19 -13,15 -15,5 Z"
            fill={OCHRE}
            stroke="none"
          />
          <path
            d="M0,-9 C-11,-12 -18,-3 -16,8 C-14,17 -6,21 0,19 C6,21 14,17 16,8 C18,-3 11,-12 0,-9 Z"
            fill="none"
          />
          <path d="M-9,-3 C-10,1 -9,4 -6,6" fill="none" stroke="#FFF8EC" strokeWidth="2.2" />
        </g>
      );

    /* F4. Overflowing Popcorn Tub */
    case 'popcorn-bucket':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          {!inTray && <ellipse cx="0" cy="21" rx="18" ry="4" fill="rgba(43,29,20,0.2)" stroke="none" />}
          {/* Puffy popped corn mound */}
          <circle cx="-11" cy="-7" r="6.5" fill={CREAM} />
          <circle cx="11" cy="-7" r="6.5" fill={CREAM} />
          <circle cx="-3" cy="-12" r="7.5" fill="#FFFDF8" />
          <circle cx="6" cy="-11" r="6.8" fill={OCHRE} />
          <circle cx="0" cy="-6" r="7" fill={CREAM} />
          {/* Striped tapered popcorn tub */}
          <polygon points="-17,-4 17,-4 13,20 -13,20" fill={CREAM} />
          <polygon points="-10,-4 -4,-4 -3,20 -8,20" fill={RUST} />
          <polygon points="4,-4 10,-4 8,20 3,20" fill={RUST} />
          <polygon points="-17,-4 17,-4 13,20 -13,20" fill="none" />
          {/* Rim */}
          <rect x="-18.5" y="-6" width="37" height="4.5" rx="2" fill={OCHRE} />
        </g>
      );

    /* F5. Ring Toss Bottles */
    case 'ring-toss-bottle':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          {!inTray && <ellipse cx="0" cy="21" rx="19" ry="4" fill="rgba(43,29,20,0.2)" stroke="none" />}
          {/* Glass fairground target bottle */}
          <path
            d="M-4,-20 L4,-20 L4,-10 L10,-2 L10,19 C10,20.5 -10,20.5 -10,19 L-10,-2 L-4,-10 Z"
            fill="#9BD0DD"
          />
          <path d="M-6,1 L-6,15" fill="none" stroke="#FFFFFF" strokeWidth="2.2" opacity="0.75" />
          <rect x="-5.5" y="-22" width="11" height="3.5" rx="1.5" fill={CREAM} />
          {/* Tossed terracotta ring encircling bottle neck */}
          <ellipse cx="0" cy="-7" rx="16" ry="5" fill="none" stroke={INK} strokeWidth="5.2" />
          <ellipse cx="0" cy="-7" rx="16" ry="5" fill="none" stroke={AMBER} strokeWidth="2.8" />
        </g>
      );

    /* F6. Fairground Balloons */
    case 'balloon-cluster':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {/* Strings */}
          <path d="M-9,-3 Q-3,12 0,24 M9,-2 Q3,12 0,24 M0,-7 L0,24" fill="none" strokeWidth="1.5" />
          {/* Back slate-teal balloon */}
          <ellipse cx="-10" cy="-8" rx="10" ry="12.5" fill={SLATE} />
          {/* Back ochre balloon */}
          <ellipse cx="10" cy="-6" rx="10" ry="12.5" fill={OCHRE} />
          {/* Front burnt amber balloon */}
          <ellipse cx="0" cy="-12" rx="10.5" ry="13" fill={AMBER} />
          <path d="M-4,-18 C-6,-15 -6,-11 -4,-9" fill="none" stroke="#FFF9DF" strokeWidth="2" opacity="0.8" />
          <polygon points="0,1 -3,4 3,4" fill={AMBER} />
        </g>
      );

    /* F7. Ferris Wheel Gondola */
    case 'ferris-gondola':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          {/* Suspension struts */}
          <circle cx="0" cy="-21" r="3" fill={OCHRE} />
          <path d="M0,-18 L-13,-3 M0,-18 L13,-3" strokeWidth="1.8" />
          {/* Gondola canopy roof */}
          <path d="M-16,-3 Q0,-11 16,-3 Z" fill={RUST} />
          {/* Open sides & hanging gondola basket */}
          <line x1="-13" y1="-3" x2="-13" y2="6" />
          <line x1="13" y1="-3" x2="13" y2="6" />
          <path d="M-16,6 L16,6 L12,18 C6,20 -6,20 -12,18 Z" fill={OCHRE} />
          <line x1="-14" y1="11" x2="14" y2="11" strokeWidth="1.3" opacity="0.7" />
        </g>
      );

    /* F8. Carved Midway Pumpkin */
    case 'jack-o-lantern':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          {!inTray && <ellipse cx="0" cy="18" rx="20" ry="4.5" fill="rgba(43,29,20,0.2)" stroke="none" />}
          <path d="M-1,-14 C-1,-21 4,-22 6,-17" fill="none" stroke="#536340" strokeWidth="3.4" />
          <ellipse cx="-8" cy="2" rx="12" ry="14.5" fill={AMBER} />
          <ellipse cx="8" cy="2" rx="12" ry="14.5" fill={AMBER} />
          <ellipse cx="0" cy="2" rx="10" ry="15" fill="#EE8A2D" />
          <polygon points="-7,-3 -3,-7 -1,-1" fill="#3F1E0E" stroke="none" />
          <polygon points="7,-3 3,-7 1,-1" fill="#3F1E0E" stroke="none" />
          <path d="M-7,4 Q0,11 7,4 Q3,6 0,7 Q-3,6 -7,4 Z" fill="#3F1E0E" stroke="none" />
        </g>
      );

    /* F9. Autumn Pinwheel */
    case 'pinwheel-toy':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-2" y="-2" width="4" height="25" rx="2" fill="#C48B50" />
          {/* 4 colorful pinwheel sails */}
          <path d="M0,-6 L-4,-22 C4,-24 10,-16 0,-6 Z" fill={RUST} />
          <path d="M0,-6 L16,-10 C18,-2 10,4 0,-6 Z" fill={OCHRE} />
          <path d="M0,-6 L4,10 C-4,12 -10,4 0,-6 Z" fill={SLATE} />
          <path d="M0,-6 L-16,-2 C-18,-10 -10,-16 0,-6 Z" fill={AMBER} />
          <circle cx="0" cy="-6" r="3.4" fill={CREAM} />
        </g>
      );

    /* F10. Plush Teddy Bear Prize */
    case 'fair-prize-bear':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          {!inTray && <ellipse cx="0" cy="20" rx="17" ry="4.2" fill="rgba(43,29,20,0.22)" stroke="none" />}
          {/* Round bear ears */}
          <circle cx="-11" cy="-14" r="5" fill="#C48B50" />
          <circle cx="11" cy="-14" r="5" fill="#C48B50" />
          {/* Teddy body */}
          <ellipse cx="0" cy="8" rx="12" ry="11.5" fill="#C48B50" />
          <ellipse cx="0" cy="9" rx="7" ry="7.5" fill={CREAM} strokeWidth="1.2" />
          {/* Arms & legs */}
          <ellipse cx="-13" cy="5" rx="4.5" ry="6" transform="rotate(20 -13 5)" fill="#C48B50" />
          <ellipse cx="13" cy="5" rx="4.5" ry="6" transform="rotate(-20 13 5)" fill="#C48B50" />
          <ellipse cx="-8" cy="17" rx="5.5" ry="4" fill="#B57A40" />
          <ellipse cx="8" cy="17" rx="5.5" ry="4" fill="#B57A40" />
          {/* Bear head & snout */}
          <circle cx="0" cy="-7" r="11" fill="#C48B50" />
          <ellipse cx="0" cy="-4.5" rx="5.5" ry="4" fill={CREAM} strokeWidth="1.2" />
          <circle cx="-4" cy="-9" r="1.4" fill={INK} stroke="none" />
          <circle cx="4" cy="-9" r="1.4" fill={INK} stroke="none" />
          <circle cx="0" cy="-5.5" r="1.8" fill={INK} stroke="none" />
          {/* Terracotta prize bow tie */}
          <path d="M0,1 L-6,-2 L-6,4 Z M0,1 L6,-2 L6,4 Z" fill={RUST} />
        </g>
      );

    /* F11. Golden Fairground Ticket */
    case 'golden-ticket':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="0" cy="0" r="21" fill={OCHRE} opacity={inTray ? '0.18' : '0.32'} stroke="none" />
          <g transform="rotate(-14)">
            <path
              d="M-22,-11 L22,-11 L22,-5 C18,-5 18,5 22,5 L22,11 L-22,11 L-22,5 C-18,5 -18,-5 -22,-5 Z"
              fill={OCHRE}
            />
            <rect x="-15" y="-7" width="30" height="14" rx="1.5" fill="#FFF8DC" strokeWidth="1.2" />
            <path
              d="M0,-4.5 L1.5,-1.2 L5,-0.8 L2.3,1.5 L3.1,4.8 L0,3 L-3.1,4.8 L-2.3,1.5 L-5,-0.8 L-1.5,-1.2 Z"
              fill={AMBER}
              strokeWidth="1.1"
            />
          </g>
        </g>
      );

    /* F12. Brass Fairground Bell */
    case 'brass-bell':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          {!inTray && <ellipse cx="0" cy="20" rx="16" ry="4" fill="rgba(43,29,20,0.22)" stroke="none" />}
          <rect x="-3.5" y="-23" width="7" height="14" rx="3" fill={RUST} />
          <path
            d="M-9,-9 C-9,-14 9,-14 9,-9 L15,12 C16,15 11,17 0,17 C-11,17 -16,15 -15,12 Z"
            fill={OCHRE}
          />
          <path d="M-5,-5 L-9,10" stroke="#FFF8DC" strokeWidth="2.2" opacity="0.85" />
          <ellipse cx="0" cy="14" rx="14.5" ry="3.2" fill="#C98A24" />
          <circle cx="0" cy="17.5" r="3" fill={AMBER} />
        </g>
      );

    /* F13. Spun Cotton Candy */
    case 'candy-floss':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          {!inTray && <ellipse cx="0" cy="22" rx="11" ry="3.2" fill="rgba(43,29,20,0.2)" stroke="none" />}
          {/* Paper cone */}
          <polygon points="-5,2 5,2 0,22" fill={CREAM} />
          {/* Fluffy spun sugar puffs */}
          <circle cx="-8" cy="-4" r="8.5" fill="#F4C7B8" />
          <circle cx="8" cy="-4" r="8.5" fill="#F4C7B8" />
          <circle cx="0" cy="-12" r="10" fill="#F8DDD2" />
          <circle cx="-4" cy="-2" r="7.5" fill="#F8DDD2" stroke="none" />
          <path d="M-11,-9 C-8,-16 4,-18 10,-12" fill="none" stroke="#FFFFFF" strokeWidth="2" opacity="0.75" />
        </g>
      );

    /* F14. Brass Announcer Megaphone */
    case 'brass-megaphone':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          <g transform="rotate(-18)">
            <path d="M-17,-4 L13,-15 L13,15 L-17,4 Z" fill={OCHRE} />
            <ellipse cx="13" cy="0" rx="5.5" ry="15" fill={RUST} />
            <rect x="-21" y="-4.5" width="6" height="9" rx="2" fill={RUST} />
            <path d="M-6,6 L-4,15 L2,15 L0,7" fill={AMBER} />
            <line x1="-10" y1="-4" x2="6" y2="-10" stroke="#FFF8DC" strokeWidth="2" opacity="0.75" />
          </g>
        </g>
      );

    /* F15. Golden Star Pennant */
    case 'star-bunting':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-22,-16 Q0,-10 22,-16" fill="none" strokeWidth="2" />
          <polygon points="-14,-13 14,-13 0,18" fill={OCHRE} />
          <path
            d="M0,-7 L2,-2 L7,-1.5 L3.3,1.8 L4.3,6.8 L0,4.2 L-4.3,6.8 L-3.3,1.8 L-7,-1.5 L-2,-2 Z"
            fill="#FFFDF8"
            strokeWidth="1.3"
          />
        </g>
      );

    /* ==================== AUTUMN STREET MARKET ITEMS ==================== */

    /* S1. Golden Baguettes */
    case 'bakery-baguettes':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          <g transform="rotate(-16) translate(-9, 1)">
            <rect x="-5.5" y="-21" width="11" height="42" rx="5.5" fill={OCHRE} />
            <path d="M-3,-12 L3,-8 M-3,-2 L3,2 M-3,8 L3,12" strokeWidth="1.4" />
          </g>
          <g transform="rotate(0) translate(0, -2)">
            <rect x="-5.8" y="-22" width="11.6" height="44" rx="5.8" fill={AMBER} />
            <path d="M-3,-12 L3,-8 M-3,-2 L3,2 M-3,8 L3,12" strokeWidth="1.4" />
          </g>
          <g transform="rotate(14) translate(9, 2)">
            <rect x="-5.5" y="-20" width="11" height="40" rx="5.5" fill={OCHRE} />
            <path d="M-3,-11 L3,-7 M-3,-1 L3,3 M-3,9 L3,13" strokeWidth="1.4" />
          </g>
        </g>
      );

    /* S2. Wrought-Iron Street Clock */
    case 'street-clock':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-3" y="13" width="6" height="11" rx="2" fill="#5D6466" />
          <circle cx="0" cy="-3" r="18" fill="#5D6466" />
          <circle cx="0" cy="-3" r="14" fill={CREAM} />
          {/* Clock ticks */}
          <line x1="0" y1="-14" x2="0" y2="-11.5" strokeWidth="1.5" />
          <line x1="0" y1="8" x2="0" y2="5.5" strokeWidth="1.5" />
          <line x1="-11" y1="-3" x2="-8.5" y2="-3" strokeWidth="1.5" />
          <line x1="11" y1="-3" x2="8.5" y2="-3" strokeWidth="1.5" />
          {/* Clock hands */}
          <line x1="0" y1="-3" x2="-6" y2="-8" strokeWidth="2.1" />
          <line x1="0" y1="-3" x2="0" y2="-11" strokeWidth="1.8" />
          <circle cx="0" cy="-3" r="2" fill={OCHRE} />
        </g>
      );

    /* S3. Vintage Market Bicycle */
    case 'market-bicycle':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {/* Wheels */}
          <circle cx="-15" cy="9" r="9.5" fill="none" strokeWidth="2.3" />
          <circle cx="15" cy="9" r="9.5" fill="none" strokeWidth="2.3" />
          <circle cx="-15" cy="9" r="2" fill={OCHRE} />
          <circle cx="15" cy="9" r="2" fill={OCHRE} />
          {/* Frame */}
          <path d="M-15,9 L-5,-5 L11,-4 L15,9 M-5,-5 L2,9 L15,9" fill="none" stroke={RUST} strokeWidth="2.4" />
          {/* Handlebar & saddle */}
          <path d="M-7,-12 L-1,-11 L-5,-5" fill="none" strokeWidth="2" />
          <path d="M8,-7 L15,-7" strokeWidth="2.6" />
          {/* Front wicker basket */}
          <path d="M-21,-13 L-9,-13 L-11,-3 L-19,-3 Z" fill={OCHRE} />
        </g>
      );

    /* S4. Hanging Brass Scale */
    case 'brass-scale':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="0" cy="-19" r="3.2" fill={OCHRE} />
          <line x1="0" y1="-15.8" x2="0" y2="-11" strokeWidth="2" />
          {/* Chains */}
          <line x1="0" y1="-11" x2="-15" y2="8" strokeWidth="1.7" />
          <line x1="0" y1="-11" x2="0" y2="8" strokeWidth="1.5" />
          <line x1="0" y1="-11" x2="15" y2="8" strokeWidth="1.7" />
          {/* Brass weighing pan */}
          <path d="M-19,8 C-16,19 16,19 19,8 Z" fill={OCHRE} />
          <ellipse cx="0" cy="8" rx="19" ry="4" fill="#F2C864" />
        </g>
      );

    /* S5. Artisan Cheese Wheel */
    case 'cheese-wheel':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          {!inTray && <ellipse cx="0" cy="16" rx="22" ry="5" fill="rgba(43,29,20,0.18)" stroke="none" />}
          {/* Back cheese wheel body */}
          <path d="M-21,-2 L-21,10 C-21,16 21,16 21,10 L21,-2 Z" fill={AMBER} />
          <ellipse cx="0" cy="-2" rx="21" ry="10" fill={OCHRE} />
          {/* Cut wedge missing / slice accent */}
          <path d="M0,-2 L16,-9 L16,5 L0,11 Z" fill="#F6D572" />
          {/* Cheese holes */}
          <circle cx="-9" cy="6" r="2.2" fill={AMBER} strokeWidth="1.2" />
          <circle cx="7" cy="4" r="1.9" fill={AMBER} strokeWidth="1.2" />
          <circle cx="-6" cy="-4" r="1.7" fill={AMBER} strokeWidth="1.2" />
        </g>
      );

    /* S6. Napping Tabby Cat */
    case 'sleeping-tabby':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          {/* Curled ginger body */}
          <ellipse cx="2" cy="6" rx="20" ry="12" fill={AMBER} />
          {/* Tabby stripes */}
          <path d="M-2,-4 Q4,2 0,8 M6,-5 Q12,2 8,9 M13,-2 Q17,3 14,8" fill="none" stroke={RUST} strokeWidth="2.2" />
          {/* Curled tail */}
          <path d="M18,12 C23,16 14,20 4,18" fill="none" stroke={AMBER} strokeWidth="4.5" />
          <path d="M18,12 C23,16 14,20 4,18" fill="none" stroke={INK} strokeWidth="1.7" />
          {/* Cat head & ears */}
          <circle cx="-11" cy="3" r="10.5" fill="#EA8D3B" />
          <polygon points="-19,-3 -17,-12 -11,-6" fill="#EA8D3B" />
          <polygon points="-3,-3 -5,-12 -11,-6" fill="#EA8D3B" />
          {/* Sleeping closed eyes & tiny smile */}
          <path d="M-16,3 Q-14,5 -12,3 M-9,3 Q-7,5 -5,3" fill="none" strokeWidth="1.6" />
          <ellipse cx="-11" cy="7.5" rx="4.5" ry="2.5" fill={CREAM} stroke="none" />
        </g>
      );

    /* S7. Ceramic Story Teapot */
    case 'books-teapot':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          {/* Spout */}
          <path d="M-14,4 C-22,2 -23,-6 -19,-9 C-16,-7 -16,-2 -12,-1 Z" fill={CREAM} />
          {/* Handle */}
          <path d="M13,-5 C23,-6 23,10 12,10" fill="none" strokeWidth="3.6" />
          <path d="M13,-5 C23,-6 23,10 12,10" fill="none" stroke={CREAM} strokeWidth="1.4" />
          {/* Teapot belly */}
          <ellipse cx="0" cy="4" rx="15" ry="13" fill={CREAM} />
          <path d="M-13,4 Q0,9 13,4" fill="none" stroke={SLATE} strokeWidth="1.8" />
          {/* Lid & finial knob */}
          <ellipse cx="0" cy="-8" rx="9" ry="3.5" fill="#EFE4D2" />
          <circle cx="0" cy="-13" r="3" fill={OCHRE} />
        </g>
      );

    /* S8. Steaming Copper Kettle */
    case 'copper-kettle':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          {/* Warm steam curls */}
          <path d="M-18,-13 Q-22,-19 -17,-23 M-13,-16 Q-15,-21 -11,-24" fill="none" stroke={CREAM} strokeWidth="2.2" />
          {/* Arched handle */}
          <path d="M-11,-5 C-11,-20 11,-20 11,-5" fill="none" strokeWidth="3" />
          {/* Spout */}
          <path d="M-14,4 C-22,1 -22,-7 -18,-9 C-16,-6 -15,-2 -12,0 Z" fill={AMBER} />
          {/* Kettle body */}
          <path d="M-15,12 C-17,-2 -10,-9 0,-9 C10,-9 17,-2 15,12 C10,16 -10,16 -15,12 Z" fill={AMBER} />
          <path d="M-7,1 C-7,-4 -2,-6 2,-5" fill="none" stroke="#F6C88A" strokeWidth="2" />
          {/* Lid knob */}
          <ellipse cx="0" cy="-9" rx="7" ry="2.8" fill={RUST} />
          <circle cx="0" cy="-13" r="2.5" fill={OCHRE} />
        </g>
      );

    /* S9. Tied Lavender Bundle */
    case 'lavender-sprig':
      return (
        <g stroke={INK} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          {!inTray && <ellipse cx="0" cy="18" rx="15" ry="4" fill="rgba(43,29,20,0.18)" stroke="none" />}
          {/* Stems */}
          <line x1="-8" y1="18" x2="5" y2="-15" stroke="#536340" strokeWidth="2.2" />
          <line x1="-2" y1="19" x2="0" y2="-17" stroke="#536340" strokeWidth="2.2" />
          <line x1="5" y1="18" x2="-6" y2="-14" stroke="#536340" strokeWidth="2.2" />
          {/* Lavender blossom clusters */}
          <ellipse cx="-6" cy="-12" rx="4.5" ry="8" fill="#8C74A3" transform="rotate(-15 -6 -12)" />
          <ellipse cx="0" cy="-15" rx="4.5" ry="8.5" fill="#9D85B5" />
          <ellipse cx="6" cy="-11" rx="4.5" ry="8" fill="#7C6494" transform="rotate(16 6 -11)" />
          {/* Terracotta twine bow */}
          <rect x="-7" y="4" width="14" height="5" rx="2" fill={RUST} />
        </g>
      );

    /* S10. Warm Bakery Pretzel */
    case 'golden-pretzel':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          {!inTray && <ellipse cx="0" cy="17" rx="18" ry="4.5" fill="rgba(43,29,20,0.2)" stroke="none" />}
          {/* Outer braided pretzel loop */}
          <path
            d="M0,-16 C-16,-16 -22,-4 -15,7 C-10,14 0,14 0,14 C0,14 10,14 15,7 C22,-4 16,-16 0,-16 Z"
            fill="none"
            stroke={INK}
            strokeWidth="10"
          />
          <path
            d="M0,-16 C-16,-16 -22,-4 -15,7 C-10,14 0,14 0,14 C0,14 10,14 15,7 C22,-4 16,-16 0,-16 Z"
            fill="none"
            stroke={AMBER}
            strokeWidth="6.2"
          />
          {/* Crossed twist arms */}
          <path d="M-12,9 L11,-9 M12,9 L-11,-9" stroke={INK} strokeWidth="8.5" />
          <path d="M-12,9 L11,-9 M12,9 L-11,-9" stroke={OCHRE} strokeWidth="4.8" />
          {/* Coarse sea salt crystals */}
          <circle cx="-11" cy="-7" r="1.4" fill={CREAM} stroke="none" />
          <circle cx="11" cy="-6" r="1.4" fill={CREAM} stroke="none" />
          <circle cx="0" cy="12" r="1.5" fill={CREAM} stroke="none" />
        </g>
      );

    /* S11. Wooden Honey Dipper */
    case 'honey-dipper':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          <g transform="rotate(-38)">
            {/* Long turned wooden handle */}
            <rect x="-24" y="-2.6" width="32" height="5.2" rx="2.6" fill="#C48B50" />
            {/* Ribbed honey dipper head */}
            <ellipse cx="13" cy="0" rx="10" ry="7.5" fill="#B57B42" />
            <line x1="8" y1="-6.5" x2="8" y2="6.5" strokeWidth="1.6" />
            <line x1="13" y1="-7.3" x2="13" y2="7.3" strokeWidth="1.6" />
            <line x1="18" y1="-6.5" x2="18" y2="6.5" strokeWidth="1.6" />
            {/* Dripping golden honey drop */}
            <path d="M12,6 C12,13 15,17 17,17 C19,17 21,13 18,6 Z" fill={OCHRE} />
          </g>
        </g>
      );

    /* S12. Market Coin Pouch */
    case 'coin-pouch':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          {!inTray && <ellipse cx="0" cy="18" rx="16" ry="4" fill="rgba(43,29,20,0.2)" stroke="none" />}
          {/* Ruffled drawstring top */}
          <path d="M-8,-17 L-5,-9 L5,-9 L8,-17 L3,-14 L0,-18 L-3,-14 Z" fill={RUST} />
          {/* Plump stitched leather pouch body */}
          <path d="M-7,-9 C-18,-2 -19,15 -9,17 L9,17 C19,15 18,-2 7,-9 Z" fill={RUST} />
          {/* Drawstring cord */}
          <rect x="-9" y="-10" width="18" height="4" rx="2" fill={OCHRE} />
          {/* Gleaming brass market coin emblem */}
          <circle cx="0" cy="5" r="6" fill={OCHRE} />
          <circle cx="0" cy="5" r="3" fill="none" strokeWidth="1.2" />
        </g>
      );

    /* S13. Golden Sunflower Brooch */
    case 'sunflower-brooch':
      return (
        <g stroke={INK} strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
          {/* Petals */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy="-12"
              rx="4.5"
              ry="7.5"
              fill={OCHRE}
              transform={`rotate(${deg})`}
            />
          ))}
          {/* Center seed disk */}
          <circle cx="0" cy="0" r="8" fill="#6E4427" />
          <circle cx="-2.5" cy="-2" r="1.2" fill={OCHRE} stroke="none" />
          <circle cx="2.5" cy="-1.5" r="1.2" fill={OCHRE} stroke="none" />
          <circle cx="0" cy="2.5" r="1.2" fill={OCHRE} stroke="none" />
        </g>
      );

    /* S14. Spiced Cinnamon Sticks */
    case 'cinnamon-bundle':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <g transform="rotate(-24)">
            <rect x="-17" y="-8.5" width="34" height="6" rx="3" fill="#9A5430" />
            <rect x="-19" y="-3" width="38" height="6.5" rx="3.2" fill="#B5683D" />
            <rect x="-16" y="3" width="33" height="6" rx="3" fill="#8C4927" />
            {/* Cream butcher twine tie */}
            <rect x="-4" y="-9.5" width="8" height="19.5" rx="2" fill={CREAM} />
            <path d="M-2,-9.5 L-7,-15 M2,-9.5 L7,-15" stroke={RUST} strokeWidth="2.1" />
          </g>
        </g>
      );

    /* S15. Gilded Tassel Bookmark */
    case 'feather-bookmark':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <g transform="rotate(14)">
            {/* Bookmark ribbon card */}
            <path d="M-9,-18 L9,-18 L9,14 L0,8 L-9,14 Z" fill={SLATE} />
            <rect x="-5.5" y="-14" width="11" height="20" rx="1.5" fill="none" stroke={OCHRE} strokeWidth="1.4" />
            <path d="M0,-8 L1.8,-4 L6,-3.5 L2.8,-0.8 L3.6,3.2 L0,1.2 L-3.6,3.2 L-2.8,-0.8 L-6,-3.5 L-1.8,-4 Z" fill={OCHRE} strokeWidth="1" />
            {/* Silky tassel cord */}
            <circle cx="0" cy="-18" r="2.2" fill={OCHRE} />
            <path d="M0,-20 C2,-25 9,-24 10,-18" fill="none" stroke={AMBER} strokeWidth="2" />
            <path d="M8,-18 L12,-18 L14,-11 L6,-11 Z" fill={AMBER} />
          </g>
        </g>
      );

    /* ==================== UNIVERSAL ROAMING KEEPSAKES & CRITTERS ==================== */

    /* R1. Chestnut Hedgehog */
    case 'roam-hedgehog':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          {!inTray && <ellipse cx="0" cy="14" rx="20" ry="4.5" fill="rgba(43,29,20,0.2)" stroke="none" />}
          {/* Spiky chestnut coat */}
          <path
            d="M-20,10 C-22,-4 -12,-15 2,-14 C14,-13 21,-3 20,10 C12,14 -12,14 -20,10 Z"
            fill="#7D4C2B"
          />
          <path
            d="M-15,-4 L-11,-9 M-7,-9 L-3,-13 M2,-10 L6,-13 M10,-6 L14,-9 M-12,3 L-8,-1 M0,2 L4,-2 M10,3 L14,-1"
            stroke="#4A2A15"
            strokeWidth="1.7"
          />
          {/* Cozy cream face snout */}
          <path d="M-21,9 C-18,1 -10,0 -5,6 C-3,10 -6,13 -13,13 C-18,13 -21,11 -21,9 Z" fill="#F2DEC1" />
          <circle cx="-13" cy="6" r="1.7" fill={INK} stroke="none" />
          <circle cx="-21" cy="8.5" r="2.2" fill={INK} stroke="none" />
          {/* Tiny round ear & paws */}
          <circle cx="-6" cy="2" r="3" fill="#D9B38C" />
          <ellipse cx="-10" cy="13" rx="3" ry="2" fill="#6E4427" />
          <ellipse cx="9" cy="13" rx="3" ry="2" fill="#6E4427" />
        </g>
      );

    /* R2. Acorn Squirrel */
    case 'roam-squirrel':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {!inTray && <ellipse cx="0" cy="19" rx="17" ry="4" fill="rgba(43,29,20,0.18)" stroke="none" />}
          {/* Big fluffy curled tail */}
          <path
            d="M4,12 C18,12 24,-2 17,-14 C12,-22 1,-19 3,-11 C5,-5 12,-6 11,1 C10,6 5,7 3,8 Z"
            fill={AMBER}
          />
          {/* Plump body */}
          <ellipse cx="-3" cy="8" rx="9.5" ry="10.5" fill={RUST} />
          <ellipse cx="-6" cy="9" rx="5.5" ry="7.5" fill="#F5DFC2" stroke="none" />
          {/* Head & ears */}
          <circle cx="-6" cy="-6" r="8" fill={AMBER} />
          <ellipse cx="-11" cy="-14" rx="2.5" ry="4" fill={RUST} />
          <ellipse cx="-3" cy="-14" rx="2.5" ry="4" fill={RUST} />
          <circle cx="-9.5" cy="-6.5" r="1.5" fill={INK} stroke="none" />
          <circle cx="-13.5" cy="-4.5" r="1.4" fill={INK} stroke="none" />
          {/* Tiny golden acorn clutched in paws */}
          <ellipse cx="-13" cy="5" rx="4.2" ry="4.5" fill={OCHRE} />
          <path d="M-17,3 C-17,-1 -9,-1 -9,3 Z" fill="#6E4427" />
        </g>
      );

    /* R3. Lucky Ladybug */
    case 'roam-ladybug':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          {!inTray && <ellipse cx="0" cy="16" rx="16" ry="4" fill="rgba(43,29,20,0.18)" stroke="none" />}
          {/* Little legs & antennae */}
          <path d="M-14,-4 L-20,-7 M-15,4 L-21,6 M-12,11 L-17,15 M14,-4 L20,-7 M15,4 L21,6 M12,11 L17,15" strokeWidth="1.8" />
          <path d="M-4,-15 C-6,-21 -10,-22 -11,-19 M4,-15 C6,-21 10,-22 11,-19" fill="none" strokeWidth="1.6" />
          {/* Dark head */}
          <path d="M-9,-8 C-9,-17 9,-17 9,-8 Z" fill="#3B271D" />
          {/* Bright terracotta shell */}
          <ellipse cx="0" cy="4" rx="15" ry="14" fill="#D44A2A" />
          <line x1="0" y1="-9" x2="0" y2="18" strokeWidth="2" />
          {/* Classic ink polka dots */}
          <circle cx="-7" cy="0" r="2.6" fill={INK} stroke="none" />
          <circle cx="7" cy="0" r="2.6" fill={INK} stroke="none" />
          <circle cx="-8.5" cy="9" r="2.3" fill={INK} stroke="none" />
          <circle cx="8.5" cy="9" r="2.3" fill={INK} stroke="none" />
          <circle cx="-4" cy="-3" r="1.4" fill={CREAM} stroke="none" opacity="0.7" />
        </g>
      );

    /* R4. Autumn Robin */
    case 'roam-robin':
      return (
        <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {/* Thin legs */}
          <path d="M-3,13 L-4,20 M4,13 L5,20 M-7,20 L-1,20 M2,20 L8,20" strokeWidth="1.7" />
          {/* Tail feathers */}
          <path d="M10,3 L22,-5 L20,4 L10,9 Z" fill="#6E4A32" />
          {/* Plump songbird body */}
          <ellipse cx="0" cy="4" rx="14" ry="11" fill="#8C6245" />
          {/* Warm burnt-amber robin breast */}
          <path d="M-13,2 C-12,13 -2,15 4,12 C2,4 -4,-1 -13,2 Z" fill={AMBER} stroke="none" />
          <ellipse cx="0" cy="4" rx="14" ry="11" fill="none" />
          {/* Wing */}
          <path d="M-1,2 C6,0 13,4 11,10 C6,12 -1,9 -1,2 Z" fill="#6E4A32" />
          {/* Head, eye & ochre beak */}
          <circle cx="-10" cy="-6" r="7.5" fill="#8C6245" />
          <polygon points="-17,-7 -24,-4 -17,-2" fill={OCHRE} />
          <circle cx="-12.5" cy="-7" r="1.7" fill={INK} stroke="none" />
          <circle cx="-13" cy="-7.6" r="0.6" fill={CREAM} stroke="none" />
        </g>
      );

    /* R5. Heirloom Pocket Watch */
    case 'roam-pocket-watch':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          {/* Top crown loop & chain */}
          <circle cx="0" cy="-19" r="4" fill="none" stroke={OCHRE} strokeWidth="2.4" />
          <circle cx="0" cy="-19" r="4" fill="none" strokeWidth="1.3" />
          <rect x="-3.5" y="-15" width="7" height="4" rx="1.5" fill={OCHRE} />
          {/* Brass watch casing */}
          <circle cx="0" cy="4" r="16" fill={OCHRE} />
          <circle cx="0" cy="4" r="12" fill={CREAM} />
          {/* Dial marks & hands */}
          <line x1="0" y1="-5.5" x2="0" y2="-3.5" strokeWidth="1.4" />
          <line x1="0" y1="13.5" x2="0" y2="11.5" strokeWidth="1.4" />
          <line x1="-9.5" y1="4" x2="-7.5" y2="4" strokeWidth="1.4" />
          <line x1="9.5" y1="4" x2="7.5" y2="4" strokeWidth="1.4" />
          <line x1="0" y1="4" x2="0" y2="-2.5" strokeWidth="2" />
          <line x1="0" y1="4" x2="5.5" y2="6.5" strokeWidth="1.8" />
          <circle cx="0" cy="4" r="1.8" fill={RUST} />
        </g>
      );

    /* R6. Folded Paper Boat */
    case 'roam-paper-boat':
      return (
        <g stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          {inTray && (
            <path d="M-21,16 Q0,20 21,16" fill="none" stroke={SLATE} strokeWidth="2.2" opacity="0.7" />
          )}
          {/* Crisp origami sail peak */}
          <polygon points="0,-17 -11,4 11,4" fill={CREAM} />
          <line x1="0" y1="-17" x2="0" y2="4" strokeWidth="1.3" opacity="0.5" />
          {/* Folded hull */}
          <polygon points="-22,3 22,3 14,14 -14,14" fill="#F2E4CE" />
          <polygon points="-22,3 0,8 22,3 14,14 -14,14" fill={CREAM} />
          {/* Tiny painted lakeside-slate stripe */}
          <line x1="-13" y1="10.5" x2="13" y2="10.5" stroke={SLATE} strokeWidth="2" />
        </g>
      );

    default:
      return <ExtendedItemArtwork id={id} inTray={inTray} />;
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

    /* 2. Market Crate Bundle -> opens on tap to reveal Brass Pocket Compass */
    case 'cover-market-crate':
      if (isOpened) {
        return (
          <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <ellipse cx="0" cy="22" rx="36" ry="9" fill="rgba(43,29,20,0.22)" stroke="none" />
            {/* Slanted open wooden crate lid leaned behind */}
            <path d="M-30,-8 L-36,-30 L28,-32 L32,-10 Z" fill="#B57E48" />
            <line x1="-22" y1="-29" x2="-18" y2="-9" strokeWidth="1.4" opacity="0.65" />
            <line x1="2" y1="-30" x2="5" y2="-10" strokeWidth="1.4" opacity="0.65" />
            {/* Open wooden market crate box framing the Brass Pocket Compass */}
            <rect x="-32" y="-8" width="64" height="28" rx="3" fill="#5D3A21" />
            <rect x="-32" y="2" width="64" height="20" rx="3" fill="#C48B50" />
            <line x1="-32" y1="12" x2="32" y2="12" strokeWidth="1.5" />
          </g>
        );
      }
      return (
        <g className="anim-cover-wiggle" stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="0" cy="22" rx="36" ry="9" fill="rgba(43,29,20,0.22)" stroke="none" />
          {/* Bundled wooden market crate with burlap cloth & rope */}
          <rect x="-32" y="-12" width="64" height="34" rx="3" fill="#C48B50" />
          <line x1="-32" y1="-1" x2="32" y2="-1" strokeWidth="1.5" />
          <line x1="-32" y1="10" x2="32" y2="10" strokeWidth="1.5" />
          <rect x="-32" y="-12" width="8" height="34" fill="#A66F3B" />
          <rect x="24" y="-12" width="8" height="34" fill="#A66F3B" />
          {/* Draped cream burlap bundle cover tied with terracotta twine */}
          <path d="M-34,-11 C-24,-22 24,-22 34,-11 L30,-2 C12,3 -12,3 -30,-2 Z" fill={CREAM} />
          <path d="M-16,-19 L-16,22 M16,-19 L16,22" stroke={RUST} strokeWidth="2.8" />
          <circle cx="0" cy="-11" r="4" fill={OCHRE} />
        </g>
      );

    /* 3. Boat Mooring Stern -> shifts aside on tap to reveal Yellow Rubber Duckling */
    case 'cover-boat-stern':
      if (isOpened) {
        return (
          <g stroke={INK} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            {/* Shifted mooring canvas & coiled rope pushed left toward the bow */}
            <path d="M-48,-6 C-44,-16 -26,-18 -22,-6 C-20,6 -24,18 -36,18 C-48,16 -50,4 -48,-6 Z" fill="#EFE4D2" />
            <path d="M-40,-12 C-34,-4 -32,6 -38,16" fill="none" strokeWidth="1.4" />
            <path d="M-46,2 Q-34,7 -22,1" fill="none" stroke={RUST} strokeWidth="2.4" />
          </g>
        );
      }
      return (
        <g className="anim-cover-wiggle" stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {/* Boat mooring stern cover & coiled dock rope */}
          <path
            d="M-38,-4 C-22,-22 14,-22 36,-4 C40,6 32,18 14,19 C-6,21 -26,18 -36,10 C-40,5 -40,0 -38,-4 Z"
            fill="#EFE4D2"
          />
          <path d="M-35,6 C-16,14 14,15 33,6" fill="none" stroke={SLATE} strokeWidth="3.2" opacity="0.7" />
          {/* Coiled hemp mooring rope resting atop stern cover */}
          <ellipse cx="4" cy="-2" rx="14" ry="8" fill="none" stroke="#C48B50" strokeWidth="4.2" />
          <ellipse cx="4" cy="-2" rx="14" ry="8" fill="none" stroke={INK} strokeWidth="1.4" />
          <ellipse cx="4" cy="-2" rx="8" ry="4.5" fill="none" stroke="#E0B67D" strokeWidth="3.2" />
          <circle cx="-26" cy="5" r="2.2" fill={OCHRE} />
          <circle cx="24" cy="4" r="2.2" fill={OCHRE} />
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

    /* ==================== AUTUMN FUN FAIR COVER PROPS ==================== */

    /* F-Cover 1. Striped Tent Curtain -> parts open to reveal Plush Teddy Bear Prize */
    case 'cover-prize-tent':
      if (isOpened) {
        return (
          <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            {/* Dark cozy booth interior behind parted curtains */}
            <rect x="-32" y="-26" width="64" height="50" rx="4" fill="#5D3A21" />
            {/* Left tied-back striped drape */}
            <path d="M-34,-28 L-14,-28 C-16,-6 -22,12 -32,24 L-36,24 Z" fill={RUST} />
            <path d="M-36,2 Q-26,6 -20,2" fill="none" stroke={OCHRE} strokeWidth="3" />
            {/* Right tied-back striped drape */}
            <path d="M14,-28 L34,-28 L36,24 L32,24 C22,12 16,-6 14,-28 Z" fill={CREAM} />
            <path d="M20,2 Q26,6 36,2" fill="none" stroke={OCHRE} strokeWidth="3" />
          </g>
        );
      }
      return (
        <g className="anim-cover-wiggle" stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          <rect x="-34" y="-28" width="68" height="54" rx="3" fill={CREAM} />
          <rect x="-34" y="-28" width="14" height="54" fill={RUST} />
          <rect x="-6" y="-28" width="12" height="54" fill={RUST} />
          <rect x="20" y="-28" width="14" height="54" fill={RUST} />
          <rect x="-34" y="-28" width="68" height="54" rx="3" fill="none" />
          <line x1="0" y1="-28" x2="0" y2="26" strokeWidth="2.2" />
          {/* Golden curtain tieback tassels */}
          <circle cx="-3" cy="2" r="3" fill={OCHRE} />
          <circle cx="3" cy="2" r="3" fill={OCHRE} />
        </g>
      );

    /* F-Cover 2. Wooden Barrel Lid -> lifts open to reveal Golden Fairground Ticket */
    case 'cover-ring-barrel':
      if (isOpened) {
        return (
          <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            {/* Barrel rim opening */}
            <ellipse cx="0" cy="-2" rx="28" ry="12" fill="#4A2E1A" />
            <ellipse cx="0" cy="-2" rx="22" ry="8" fill="#6E4427" strokeWidth="1.2" />
            {/* Round wooden lid propped to the side */}
            <g transform="translate(-30, -14) rotate(-28)">
              <ellipse cx="0" cy="0" rx="22" ry="9" fill="#C48B50" />
              <rect x="-5" y="-4" width="10" height="4" rx="1.5" fill={RUST} />
            </g>
          </g>
        );
      }
      return (
        <g className="anim-cover-wiggle" stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="0" cy="0" rx="29" ry="13" fill="#B87E4E" />
          <line x1="-18" y1="-9" x2="-18" y2="9" strokeWidth="1.3" opacity="0.65" />
          <line x1="0" y1="-12" x2="0" y2="12" strokeWidth="1.3" opacity="0.65" />
          <line x1="18" y1="-9" x2="18" y2="9" strokeWidth="1.3" opacity="0.65" />
          {/* Wooden handle bar */}
          <rect x="-9" y="-4" width="18" height="6" rx="2" fill={RUST} />
        </g>
      );

    /* F-Cover 3. Loose Golden Hay Mound -> scatters aside to reveal Brass Fairground Bell */
    case 'cover-hay-bundle':
      if (isOpened) {
        return (
          <g stroke={INK} strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
            <ellipse cx="0" cy="6" rx="28" ry="12" fill="#C99A4E" opacity="0.45" stroke="none" />
            <g transform="translate(-32, -10) rotate(-20)">
              <path d="M-14,4 L14,-4 M-12,8 L12,2 M-10,0 L10,-8" stroke={OCHRE} strokeWidth="3.5" />
              <path d="M-14,4 L14,-4 M-12,8 L12,2" stroke={INK} strokeWidth="1.2" />
            </g>
            <g transform="translate(32, -8) rotate(24)">
              <path d="M-14,4 L14,-4 M-12,8 L12,2 M-10,0 L10,-8" stroke={OCHRE} strokeWidth="3.5" />
              <path d="M-14,4 L14,-4 M-12,8 L12,2" stroke={INK} strokeWidth="1.2" />
            </g>
          </g>
        );
      }
      return (
        <g className="anim-cover-wiggle" stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="0" cy="18" rx="42" ry="11" fill="rgba(43,29,20,0.2)" stroke="none" />
          <path d="M-40,14 C-36,-10 -14,-22 0,-20 C16,-22 36,-8 40,14 C22,20 -22,20 -40,14 Z" fill={OCHRE} />
          <path d="M-28,8 L-10,-8 M-14,12 L4,-10 M2,10 L18,-6 M14,12 L28,-2 M-22,2 L22,2" fill="none" stroke={RUST} strokeWidth="1.8" />
          <path d="M-4,-19 Q3,-26 10,-19 Q3,-14 -4,-19 Z" fill={AMBER} />
        </g>
      );

    /* ==================== AUTUMN STREET MARKET COVER PROPS ==================== */

    /* S-Cover 1. Checkered Bakery Cloth -> folds back to reveal Warm Bakery Pretzel */
    case 'cover-bread-cloth':
      if (isOpened) {
        return (
          <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            {/* Open shallow bread tray */}
            <ellipse cx="0" cy="4" rx="30" ry="14" fill="#C48B50" />
            <ellipse cx="0" cy="4" rx="24" ry="10" fill="#8C592E" strokeWidth="1.3" />
            {/* Folded checkered cloth tucked to the side */}
            <g transform="translate(-28, -14) rotate(-22)">
              <rect x="-15" y="-9" width="30" height="18" rx="3" fill={CREAM} />
              <path d="M-15,-3 L15,-3 M-15,3 L15,3 M-5,-9 L-5,9 M5,-9 L5,9" stroke={RUST} strokeWidth="2.2" />
              <rect x="-15" y="-9" width="30" height="18" rx="3" fill="none" />
            </g>
          </g>
        );
      }
      return (
        <g className="anim-cover-wiggle" stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="0" cy="14" rx="34" ry="10" fill="rgba(43,29,20,0.2)" stroke="none" />
          {/* Draped warm checkered cloth over basket */}
          <path d="M-32,8 C-28,-14 -14,-18 0,-18 C14,-18 28,-14 32,8 C18,16 -18,16 -32,8 Z" fill={CREAM} />
          <path d="M-24,-6 L24,-6 M-28,2 L28,2 M-14,-16 L-16,12 M0,-18 L0,14 M14,-16 L16,12" stroke={RUST} strokeWidth="2.6" />
          <path d="M-32,8 C-28,-14 -14,-18 0,-18 C14,-18 28,-14 32,8 C18,16 -18,16 -32,8 Z" fill="none" />
        </g>
      );

    /* S-Cover 2. Woven Basket Lid -> lifts open to reveal Wooden Honey Dipper */
    case 'cover-wicker-lid':
      if (isOpened) {
        return (
          <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <ellipse cx="0" cy="2" rx="28" ry="12" fill="#5D3A21" />
            <g transform="translate(28, -14) rotate(26)">
              <ellipse cx="0" cy="0" rx="22" ry="9" fill="#D5A060" />
              <path d="M-14,0 L14,0 M-8,-6 L-8,6 M8,-6 L8,6" strokeWidth="1.2" opacity="0.65" />
              <circle cx="0" cy="-2" r="3" fill={RUST} />
            </g>
          </g>
        );
      }
      return (
        <g className="anim-cover-wiggle" stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="0" cy="2" rx="30" ry="13" fill="#D5A060" />
          <ellipse cx="0" cy="1" rx="22" ry="8.5" fill="none" strokeWidth="1.3" opacity="0.65" />
          <line x1="-26" y1="2" x2="26" y2="2" strokeWidth="1.3" opacity="0.6" />
          <line x1="0" y1="-10" x2="0" y2="14" strokeWidth="1.3" opacity="0.6" />
          {/* Woven loop pull */}
          <path d="M-6,-2 C-6,-9 6,-9 6,-2" fill="none" stroke={RUST} strokeWidth="2.8" />
        </g>
      );

    /* S-Cover 3. Twine-Tied Market Parcel -> opens to reveal Market Coin Pouch */
    case 'cover-market-parcel':
      if (isOpened) {
        return (
          <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            {/* Unfolded brown kraft paper flaps */}
            <path d="M-34,-8 L-10,-20 L12,-18 L34,-6 L26,18 L-28,18 Z" fill="#C99660" />
            <path d="M-22,-6 L22,-6 L18,12 L-18,12 Z" fill="#A67442" strokeWidth="1.3" />
          </g>
        );
      }
      return (
        <g className="anim-cover-wiggle" stroke={INK} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="0" cy="18" rx="36" ry="9" fill="rgba(43,29,20,0.22)" stroke="none" />
          {/* Wrapped brown craft paper parcel */}
          <rect x="-30" y="-14" width="60" height="30" rx="5" fill="#D49E66" />
          <line x1="-30" y1="1" x2="30" y2="1" stroke={SLATE} strokeWidth="3.2" />
          <line x1="0" y1="-14" x2="0" y2="16" stroke={SLATE} strokeWidth="3.2" />
          {/* Bow & paper tag */}
          <ellipse cx="-6" cy="-2" rx="5" ry="3" fill={OCHRE} transform="rotate(-20 -6 -2)" />
          <ellipse cx="6" cy="-2" rx="5" ry="3" fill={OCHRE} transform="rotate(20 6 -2)" />
          <circle cx="0" cy="0" r="2.6" fill={RUST} />
        </g>
      );

    default:
      return <ExtendedCoverPropArtwork id={id} isOpened={isOpened} />;
  }
};
