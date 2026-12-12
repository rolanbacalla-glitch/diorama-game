import React from 'react';
import { SceneIconKind } from '../data/sceneManifest';

const INK = '#2B1D14';
const CREAM = '#FDF6EC';

interface SceneCrestIconProps {
  kind: SceneIconKind;
  accentColor?: string;
}

/**
 * Hand-inked 28x28 storybook crest emblems for all 15 dioramas.
 */
export const SceneCrestIcon: React.FC<SceneCrestIconProps> = ({
  kind,
  accentColor = '#E8A838',
}) => {
  switch (kind) {
    case 'leaf':
      return (
        <>
          <path
            d="M14,3 C17,8 22,9 23,14 C23,19 18,22 14,22 C10,22 5,19 5,14 C6,9 11,8 14,3 Z"
            fill={CREAM}
            stroke={INK}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            d="M14,8 L14,25 M14,14 L18,11 M14,17 L10,14"
            stroke={INK}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </>
      );
    case 'ferris':
      return (
        <>
          <circle cx="14" cy="12.5" r="8" fill={CREAM} stroke={INK} strokeWidth="1.9" />
          <path
            d="M14,4.5 L14,20.5 M6,12.5 L22,12.5 M8.5,7 L19.5,18 M19.5,7 L8.5,18 M10,24 L14,14 L18,24"
            stroke={INK}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="14" cy="12.5" r="2.2" fill={accentColor} stroke={INK} strokeWidth="1.4" />
        </>
      );
    case 'awning':
      return (
        <>
          <path
            d="M4,12 L7,5 L21,5 L24,12 Z"
            fill={CREAM}
            stroke={INK}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M4,12 C4,15 8,15 9,12 C10,15 13,15 14,12 C15,15 18,15 19,12 C20,15 24,15 24,12"
            fill={CREAM}
            stroke={INK}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M7,14 L7,23 L21,23 L21,14 M5,23 L23,23"
            fill="none"
            stroke={INK}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </>
      );
    case 'barn':
      return (
        <>
          <polygon
            points="5,13 14,5 23,13 23,23 5,23"
            fill={CREAM}
            stroke={INK}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <rect x="10" y="15" width="8" height="8" fill={accentColor} stroke={INK} strokeWidth="1.5" />
          <path d="M10,15 L18,23 M18,15 L10,23" stroke={INK} strokeWidth="1.3" />
        </>
      );
    case 'paw':
      return (
        <>
          <ellipse cx="14" cy="17.5" rx="5.5" ry="4.5" fill={CREAM} stroke={INK} strokeWidth="1.8" />
          <circle cx="7" cy="11.5" r="2.2" fill={CREAM} stroke={INK} strokeWidth="1.6" />
          <circle cx="11.5" cy="8" r="2.2" fill={CREAM} stroke={INK} strokeWidth="1.6" />
          <circle cx="16.5" cy="8" r="2.2" fill={CREAM} stroke={INK} strokeWidth="1.6" />
          <circle cx="21" cy="11.5" r="2.2" fill={CREAM} stroke={INK} strokeWidth="1.6" />
        </>
      );
    case 'utensils':
      return (
        <>
          <path
            d="M9,5 L9,23 M6.5,5 L6.5,11 C6.5,13 11.5,13 11.5,11 L11.5,5"
            fill="none"
            stroke={INK}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M19,5 L19,23 M19,5 C16,7 16,13 19,14"
            fill={CREAM}
            stroke={INK}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </>
      );
    case 'book':
      return (
        <>
          <path
            d="M4,8 C9,6 13,7 14,9 C15,7 19,6 24,8 L24,21 C19,19 15,20 14,22 C13,20 9,19 4,21 Z"
            fill={CREAM}
            stroke={INK}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <line x1="14" y1="9" x2="14" y2="22" stroke={INK} strokeWidth="1.6" />
        </>
      );
    case 'tent':
      return (
        <>
          <polygon
            points="14,5 4,22 24,22"
            fill={CREAM}
            stroke={INK}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <polygon points="14,13 10.5,22 17.5,22" fill={INK} />
        </>
      );
    case 'pot':
      return (
        <>
          <path
            d="M6,11 L22,11 L20,22 L8,22 Z"
            fill={CREAM}
            stroke={INK}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M5,11 L23,11 M12,8 C12,6 16,6 16,8" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        </>
      );
    case 'tree':
      return (
        <>
          <rect x="12.5" y="17" width="3" height="7" fill={INK} />
          <circle cx="14" cy="12" r="7.5" fill={CREAM} stroke={INK} strokeWidth="1.8" />
        </>
      );
    case 'ball':
      return (
        <>
          <circle cx="14" cy="14" r="9" fill={CREAM} stroke={INK} strokeWidth="1.8" />
          <polygon points="14,10 17.5,12.8 16.2,17 11.8,17 10.5,12.8" fill={INK} />
        </>
      );
    case 'tag':
      return (
        <>
          <path
            d="M6,6 L14,6 L23,15 L15,23 L6,14 Z"
            fill={CREAM}
            stroke={INK}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="10.5" cy="10.5" r="1.7" fill={INK} />
        </>
      );
    case 'note':
      return (
        <>
          <path
            d="M11,19 L11,7 L21,5 L21,17"
            fill="none"
            stroke={INK}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="8.5" cy="19.5" r="2.8" fill={CREAM} stroke={INK} strokeWidth="1.7" />
          <circle cx="18.5" cy="17.5" r="2.8" fill={CREAM} stroke={INK} strokeWidth="1.7" />
        </>
      );
    case 'bag':
      return (
        <>
          <rect
            x="6.5"
            y="10"
            width="15"
            height="13"
            rx="2"
            fill={CREAM}
            stroke={INK}
            strokeWidth="1.8"
          />
          <path
            d="M10.5,10 C10.5,5.5 17.5,5.5 17.5,10"
            fill="none"
            stroke={INK}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </>
      );
    case 'star':
    default:
      return (
        <path
          d="M14,3 L17,11 L25,14 L17,17 L14,25 L11,17 L3,14 L11,11 Z"
          fill={CREAM}
          stroke={INK}
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
      );
  }
};
