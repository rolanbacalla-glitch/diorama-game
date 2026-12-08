import React from 'react';
import { SceneId } from '../data/sceneManifest';

interface LivingDioramaLayerProps {
  sceneId: SceneId;
  enabled: boolean;
}

const INK = '#2B1D14';
const CREAM = '#FDF6EC';
const AMBER = '#D96B27';
const OCHRE = '#E8A838';
const RUST = '#B84A27';
const SLATE = '#3E7B8C';

/**
 * Isolated HTML-wrapped GPU-composited Living Diorama animation layer.
 * Uses strictly translate3d / scale / rotate / skew / opacity on lightweight HTML wrappers
 * so the 2688x3600 Sharp-YUV diorama image & interactive SVG stay 100% repaint-free.
 * Returns null when toggled OFF for zero DOM/GPU overhead.
 */
export const LivingDioramaLayer: React.FC<LivingDioramaLayerProps> = React.memo(
  ({ sceneId, enabled }) => {
    if (!enabled) return null;

    const renderClouds = (
      clouds: Array<{ x: number; y: number; scale: number; dur: string; delay: string }>
    ) =>
      clouds.map((c, i) => (
        <div
          key={`cloud-${i}`}
          className="gpu-sprite anim-cloud-drift"
          style={
            {
              left: c.x,
              top: c.y,
              '--dur': c.dur,
              '--delay': c.delay,
            } as React.CSSProperties
          }
        >
          <svg width={154 * c.scale} height={60 * c.scale} viewBox="0 0 154 60" aria-hidden="true">
            <path
              d="M24,48 C11,48 4,40 8,31 C11,24 19,20 26,22 C31,10 45,4 62,6 C74,7 84,14 88,22 C96,16 111,17 118,26 C130,25 142,32 142,41 C142,46 134,48 124,48 Z"
              fill={CREAM}
              fillOpacity="0.78"
            />
          </svg>
        </div>
      ));

    const renderBirds = (
      birds: Array<{ x: number; y: number; scale: number; dur: string; delay: string }>
    ) =>
      birds.map((b, i) => (
        <div
          key={`bird-${i}`}
          className="gpu-sprite anim-bird-glide"
          style={
            {
              left: b.x,
              top: b.y,
              '--dur': b.dur,
              '--delay': b.delay,
            } as React.CSSProperties
          }
        >
          <div className="anim-bird-wing">
            <svg width={44 * b.scale} height={24 * b.scale} viewBox="0 0 44 24" aria-hidden="true">
              <path
                d="M3,15 Q12,3 22,12 Q32,3 41,15"
                fill="none"
                stroke={INK}
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.82"
              />
            </svg>
          </div>
        </div>
      ));

    const renderSmokePlumes = (
      plumes: Array<{ x: number; y: number; size: number; dur: string; delay: string }>
    ) =>
      plumes.map((w, i) => (
        <div
          key={`wisp-${i}`}
          className="gpu-sprite anim-wisp-rise rounded-full"
          style={
            {
              left: w.x - w.size / 2,
              top: w.y - w.size / 2,
              width: w.size,
              height: w.size,
              background:
                'radial-gradient(circle, rgba(253,246,236,0.88) 0%, rgba(253,246,236,0.45) 45%, rgba(253,246,236,0) 75%)',
              '--dur': w.dur,
              '--delay': w.delay,
            } as React.CSSProperties
          }
        />
      ));

    const renderSteamCurls = (
      steams: Array<{ x: number; y: number; scale?: number; dur: string; delay: string }>
    ) =>
      steams.map((s, i) => {
        const sc = s.scale ?? 1;
        return (
          <div
            key={`steam-${i}`}
            className="gpu-sprite anim-steam-curl"
            style={
              {
                left: s.x - 16 * sc,
                top: s.y - 42 * sc,
                '--dur': s.dur,
                '--delay': s.delay,
              } as React.CSSProperties
            }
          >
            <svg width={32 * sc} height={54 * sc} viewBox="0 0 32 54" aria-hidden="true">
              <path
                d="M16,50 C8,40 24,30 14,18 C9,11 15,6 19,2"
                fill="none"
                stroke={CREAM}
                strokeWidth="4.2"
                strokeLinecap="round"
                opacity="0.85"
              />
            </svg>
          </div>
        );
      });

    const renderGlows = (
      glows: Array<{ x: number; y: number; size: number; color?: string; dur: string; delay: string }>
    ) =>
      glows.map((g, i) => (
        <div
          key={`glow-${i}`}
          className="gpu-sprite anim-glow-breathe rounded-full"
          style={
            {
              left: g.x - g.size / 2,
              top: g.y - g.size / 2,
              width: g.size,
              height: g.size,
              background:
                g.color ??
                'radial-gradient(circle, rgba(255,247,204,0.88) 0%, rgba(255,196,82,0.42) 44%, rgba(232,168,56,0) 74%)',
              '--dur': g.dur,
              '--delay': g.delay,
            } as React.CSSProperties
          }
        />
      ));

    const renderFlames = (
      flames: Array<{ x: number; y: number; scale: number; dur: string; delay: string }>
    ) =>
      flames.map((f, i) => (
        <div
          key={`flame-${i}`}
          className="gpu-sprite anim-flame-dance"
          style={
            {
              left: f.x - 18 * f.scale,
              top: f.y - 38 * f.scale,
              '--dur': f.dur,
              '--delay': f.delay,
            } as React.CSSProperties
          }
        >
          <svg width={36 * f.scale} height={44 * f.scale} viewBox="0 0 36 44" aria-hidden="true">
            <path
              d="M18,2 C25,13 32,20 30,31 C28,39 23,43 18,43 C13,43 8,39 6,31 C4,20 11,13 18,2 Z"
              fill="#FF9838"
              fillOpacity="0.9"
            />
            <path
              d="M18,12 C22,19 26,24 24,32 C23,37 21,40 18,40 C15,40 13,37 12,32 C10,24 14,19 18,12 Z"
              fill="#FFE47A"
              fillOpacity="0.96"
            />
            <ellipse cx="18" cy="33" rx="3.8" ry="5.5" fill="#FFFDF0" />
          </svg>
        </div>
      ));

    const renderWavingFlags = (
      flags: Array<{ x: number; y: number; scale: number; color: string; dur: string; delay: string }>
    ) =>
      flags.map((fl, i) => (
        <div
          key={`flag-${i}`}
          className="gpu-sprite anim-flag-wave"
          style={
            {
              left: fl.x,
              top: fl.y,
              '--dur': fl.dur,
              '--delay': fl.delay,
            } as React.CSSProperties
          }
        >
          <svg width={88 * fl.scale} height={36 * fl.scale} viewBox="0 0 88 36" aria-hidden="true">
            <path
              d="M2,8 Q24,2 44,10 Q64,17 84,8 L72,18 L84,28 Q62,21 44,26 Q24,31 2,25 Z"
              fill={fl.color}
              stroke={INK}
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            <path
              d="M14,14 Q38,10 62,17"
              fill="none"
              stroke={CREAM}
              strokeWidth="2.4"
              strokeLinecap="round"
              opacity="0.72"
            />
          </svg>
        </div>
      ));

    const renderBuntingPennants = (
      pennants: Array<{ x: number; y: number; color: string; rot?: number; dur: string; delay: string }>
    ) =>
      pennants.map((p, i) => (
        <div
          key={`bunt-${i}`}
          className="gpu-sprite anim-bunting-sway"
          style={
            {
              left: p.x - 16,
              top: p.y,
              '--dur': p.dur,
              '--delay': p.delay,
            } as React.CSSProperties
          }
        >
          <svg
            width="32"
            height="34"
            viewBox="0 0 32 34"
            style={{ transform: p.rot ? `rotate(${p.rot}deg)` : undefined }}
            aria-hidden="true"
          >
            <polygon
              points="3,2 29,2 16,30"
              fill={p.color}
              stroke={INK}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <circle cx="16" cy="12" r="2.6" fill={CREAM} opacity="0.8" />
          </svg>
        </div>
      ));

    const renderSparkles = (
      sparkles: Array<{ x: number; y: number; size: number; color?: string; dur: string; delay: string }>
    ) =>
      sparkles.map((sp, i) => (
        <div
          key={`sp-${i}`}
          className="gpu-sprite anim-sparkle-twinkle"
          style={
            {
              left: sp.x - sp.size / 2,
              top: sp.y - sp.size / 2,
              '--dur': sp.dur,
              '--delay': sp.delay,
            } as React.CSSProperties
          }
        >
          <svg width={sp.size} height={sp.size} viewBox="0 0 28 28" aria-hidden="true">
            <path
              d="M14,1 L17,11 L27,14 L17,17 L14,27 L11,17 L1,14 L11,11 Z"
              fill={sp.color ?? '#FFF6C4'}
              stroke={INK}
              strokeWidth="0.9"
              strokeOpacity="0.35"
            />
          </svg>
        </div>
      ));

    const renderButterflies = (
      butterflies: Array<{ x: number; y: number; color: string; dur: string; delay: string }>
    ) =>
      butterflies.map((bf, i) => (
        <div
          key={`bf-${i}`}
          className="gpu-sprite anim-butterfly"
          style={
            {
              left: bf.x,
              top: bf.y,
              '--dur': bf.dur,
              '--delay': bf.delay,
            } as React.CSSProperties
          }
        >
          <div className="anim-butterfly-wing">
            <svg width="36" height="30" viewBox="-18 -15 36 30" aria-hidden="true">
              <path
                d="M0,0 C-7,-12 -16,-9 -14,0 C-15,8 -7,11 0,4 Z"
                fill={bf.color}
                stroke={INK}
                strokeWidth="1.8"
              />
              <path
                d="M0,0 C7,-12 16,-9 14,0 C15,8 7,11 0,4 Z"
                fill={bf.color}
                stroke={INK}
                strokeWidth="1.8"
              />
              <circle cx="-7" cy="-2" r="2.2" fill={CREAM} opacity="0.85" />
              <circle cx="7" cy="-2" r="2.2" fill={CREAM} opacity="0.85" />
              <line x1="0" y1="-7" x2="0" y2="8" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      ));

    const renderLeaves = (
      leaves: Array<{ x: number; y: number; color: string; scale?: number; dur: string; delay: string }>
    ) =>
      leaves.map((l, i) => {
        const sc = l.scale ?? 1;
        return (
          <div
            key={`leaf-${i}`}
            className="gpu-sprite anim-leaf-3d"
            style={
              {
                left: l.x,
                top: l.y,
                '--dur': l.dur,
                '--delay': l.delay,
              } as React.CSSProperties
            }
          >
            <svg width={32 * sc} height={28 * sc} viewBox="-16 -14 32 28" aria-hidden="true">
              <path
                d="M-13,1 Q-5,-11 0,-11 Q5,-11 13,1 Q5,9 0,10 Q-5,9 -13,1 Z"
                fill={l.color}
                stroke={INK}
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <line x1="-10" y1="1" x2="10" y2="1" stroke={INK} strokeWidth="1.3" opacity="0.6" />
            </svg>
          </div>
        );
      });

    const renderWaterRipples = (
      ripples: Array<{ x: number; y: number; w: number; h: number; dur: string; delay: string }>
    ) =>
      ripples.map((r, i) => (
        <div
          key={`rip-${i}`}
          className="gpu-sprite anim-water-ripple rounded-full"
          style={
            {
              left: r.x - r.w / 2,
              top: r.y - r.h / 2,
              width: r.w,
              height: r.h,
              border: '3px solid rgba(253,246,236,0.72)',
              '--dur': r.dur,
              '--delay': r.delay,
            } as React.CSSProperties
          }
        />
      ));

    // =========================================================================
    // 1. AUTUMN RIVERSIDE VILLAGE
    // =========================================================================
    if (sceneId === 'riverside') {
      return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {renderClouds([
            { x: 140, y: 48, scale: 1.35, dur: '26s', delay: '0s' },
            { x: 890, y: 28, scale: 1.5, dur: '32s', delay: '-11s' },
            { x: 1380, y: 74, scale: 1.15, dur: '29s', delay: '-19s' },
          ])}
          {renderBirds([
            { x: 460, y: 150, scale: 1.05, dur: '16s', delay: '-2s' },
            { x: 525, y: 178, scale: 0.82, dur: '16s', delay: '-1.2s' },
            { x: 1040, y: 128, scale: 0.92, dur: '19s', delay: '-9s' },
          ])}
          {/* Billowing cottage chimney smoke */}
          {renderSmokePlumes([
            { x: 318, y: 370, size: 54, dur: '4.6s', delay: '0s' },
            { x: 325, y: 356, size: 46, dur: '4.6s', delay: '-1.5s' },
            { x: 314, y: 364, size: 42, dur: '4.6s', delay: '-3.1s' },
            { x: 595, y: 452, size: 44, dur: '5.0s', delay: '-0.8s' },
            { x: 602, y: 442, size: 38, dur: '5.0s', delay: '-3.3s' },
            { x: 1465, y: 416, size: 52, dur: '4.8s', delay: '-0.6s' },
            { x: 1474, y: 404, size: 44, dur: '4.8s', delay: '-2.2s' },
            { x: 1460, y: 410, size: 40, dur: '4.8s', delay: '-3.8s' },
          ])}
          {/* Cozy café & jetty steaming tea mugs */}
          {renderSteamCurls([
            { x: 1094, y: 1335, scale: 0.9, dur: '3.2s', delay: '0s' },
            { x: 1045, y: 1304, scale: 0.85, dur: '3.5s', delay: '-1.4s' },
            { x: 495, y: 1278, scale: 0.85, dur: '3.4s', delay: '-0.7s' },
          ])}
          {/* Cozy Nook cafe glow & glowing Pumpkin Boat candle */}
          {renderGlows([
            { x: 1215, y: 1180, size: 125, dur: '2.5s', delay: '0s' },
            { x: 1310, y: 1215, size: 110, dur: '2.9s', delay: '-1.1s' },
            {
              x: 1058,
              y: 2054,
              size: 130,
              color:
                'radial-gradient(circle, rgba(255,222,112,0.85) 0%, rgba(255,142,40,0.42) 48%, rgba(217,107,39,0) 76%)',
              dur: '1.6s',
              delay: '-0.3s',
            },
          ])}
          {/* Flowing river current shimmer streaks */}
          {[
            { x: 690, y: 1055, w: 96, rot: -22, delay: '0s' },
            { x: 350, y: 1215, w: 115, rot: -16, delay: '-1.1s' },
            { x: 175, y: 1525, w: 126, rot: 10, delay: '-2.3s' },
            { x: 260, y: 1745, w: 130, rot: 22, delay: '-0.6s' },
            { x: 760, y: 2115, w: 145, rot: 16, delay: '-1.8s' },
            { x: 1265, y: 2215, w: 140, rot: 12, delay: '-2.9s' },
          ].map((g, i) => (
            <div
              key={`glint-${i}`}
              className="gpu-sprite anim-glint-slide rounded-full"
              style={
                {
                  left: g.x,
                  top: g.y,
                  width: g.w,
                  height: 7,
                  backgroundColor: 'rgba(253,246,236,0.74)',
                  '--dur': '3.8s',
                  '--delay': g.delay,
                } as React.CSSProperties
              }
            />
          ))}
          {/* Expanding ripples around boats & water */}
          {renderWaterRipples([
            { x: 630, y: 1930, w: 145, h: 48, dur: '3.6s', delay: '0s' },
            { x: 1060, y: 2088, w: 130, h: 46, dur: '3.2s', delay: '-1.6s' },
            { x: 235, y: 1625, w: 100, h: 34, dur: '3.8s', delay: '-0.9s' },
          ])}
          {/* Sparkling water glints */}
          {renderSparkles([
            { x: 240, y: 1465, size: 24, color: CREAM, dur: '2.2s', delay: '0s' },
            { x: 325, y: 1860, size: 26, color: '#FFF7CC', dur: '2.6s', delay: '-1.1s' },
            { x: 895, y: 2180, size: 24, color: CREAM, dur: '2.4s', delay: '-0.5s' },
            { x: 1390, y: 2245, size: 26, color: '#FFF7CC', dur: '2.8s', delay: '-1.7s' },
          ])}
          {renderButterflies([
            { x: 500, y: 1390, color: OCHRE, dur: '8.4s', delay: '0s' },
            { x: 1270, y: 1590, color: AMBER, dur: '9.4s', delay: '-3.2s' },
            { x: 815, y: 1765, color: SLATE, dur: '8.9s', delay: '-5.8s' },
          ])}
          {renderLeaves([
            { x: 220, y: 440, color: AMBER, scale: 1.15, dur: '9.5s', delay: '0s' },
            { x: 670, y: 350, color: OCHRE, scale: 1.05, dur: '10.6s', delay: '-3.1s' },
            { x: 1160, y: 490, color: RUST, scale: 1.15, dur: '9.8s', delay: '-5.6s' },
            { x: 1510, y: 820, color: OCHRE, scale: 1.1, dur: '10.2s', delay: '-1.7s' },
            { x: 420, y: 1420, color: AMBER, scale: 1.2, dur: '11.2s', delay: '-7.2s' },
            { x: 1220, y: 1520, color: RUST, scale: 1.1, dur: '9.9s', delay: '-4.1s' },
            { x: 880, y: 1840, color: OCHRE, scale: 1.15, dur: '10.8s', delay: '-2.4s' },
          ])}
        </div>
      );
    }

    // =========================================================================
    // 2. WIZARDING COMMON ROOM & APOTHECARY
    // =========================================================================
    if (sceneId === 'wizarding_room') {
      return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {/* Warm autumn sunbeam shafts streaming through the tall window */}
          <div
            className="gpu-sprite anim-sunbeam-pulse"
            style={{
              left: 960,
              top: 470,
              width: 520,
              height: 820,
              background:
                'linear-gradient(128deg, rgba(255,232,162,0.34) 0%, rgba(255,214,122,0.14) 55%, rgba(255,214,122,0) 88%)',
              clipPath: 'polygon(14% 0%, 84% 0%, 100% 100%, 0% 85%)',
            }}
          />

          {/* Breathing fireplace hearth wash + candle & lantern halos */}
          {renderGlows([
            {
              x: 295,
              y: 1520,
              size: 620,
              color:
                'radial-gradient(circle, rgba(255,220,124,0.48) 0%, rgba(255,152,48,0.22) 45%, rgba(217,107,39,0) 74%)',
              dur: '1.65s',
              delay: '0s',
            },
            { x: 1340, y: 1692, size: 145, dur: '1.75s', delay: '-0.5s' },
            { x: 1380, y: 1718, size: 128, dur: '2.05s', delay: '-1.2s' },
            { x: 752, y: 344, size: 165, dur: '2.6s', delay: '-0.4s' },
            { x: 1354, y: 1086, size: 155, dur: '2.3s', delay: '-1.1s' },
          ])}

          {/* Lively dancing fireplace flames & study candle flames */}
          {renderFlames([
            { x: 245, y: 1502, scale: 1.65, dur: '0.92s', delay: '0s' },
            { x: 288, y: 1484, scale: 2.05, dur: '1.08s', delay: '-0.35s' },
            { x: 332, y: 1498, scale: 1.5, dur: '0.86s', delay: '-0.62s' },
            { x: 1340, y: 1686, scale: 0.56, dur: '0.95s', delay: '-0.2s' },
            { x: 1379, y: 1712, scale: 0.52, dur: '1.05s', delay: '-0.6s' },
            { x: 752, y: 342, scale: 0.58, dur: '1.15s', delay: '-0.4s' },
          ])}

          {/* Bubbling glowing potion bubbles rising from both fireplace cauldrons */}
          {[
            { x: 232, y: 1546, size: 14, color: '#D8F279', dur: '2.8s', delay: '0s' },
            { x: 252, y: 1540, size: 10, color: '#A3E46B', dur: '3.1s', delay: '-1.2s' },
            { x: 358, y: 1506, size: 15, color: '#C8F06E', dur: '2.6s', delay: '-0.6s' },
            { x: 378, y: 1500, size: 11, color: '#FFF08A', dur: '3.0s', delay: '-1.9s' },
          ].map((b, i) => (
            <div
              key={`bub-${i}`}
              className="gpu-sprite anim-bubble-pop rounded-full"
              style={
                {
                  left: b.x,
                  top: b.y,
                  width: b.size,
                  height: b.size,
                  backgroundColor: b.color,
                  border: `1.5px solid ${INK}`,
                  '--dur': b.dur,
                  '--delay': b.delay,
                } as React.CSSProperties
              }
            />
          ))}

          {/* Warm steaming tea mugs */}
          {renderSteamCurls([
            { x: 386, y: 1844, scale: 0.9, dur: '3.2s', delay: '0s' },
            { x: 958, y: 1548, scale: 0.85, dur: '3.5s', delay: '-1.6s' },
          ])}

          {/* Crackling rising fireplace embers & floating golden dust motes */}
          {[
            { x: 222, y: 1495, size: 12, color: '#FFE88A', dur: '3.8s', delay: '0s' },
            { x: 266, y: 1508, size: 10, color: AMBER, dur: '4.2s', delay: '-1.4s' },
            { x: 308, y: 1482, size: 11, color: '#FFF4B8', dur: '3.6s', delay: '-2.5s' },
            { x: 344, y: 1496, size: 9, color: OCHRE, dur: '4.4s', delay: '-0.8s' },
            { x: 1065, y: 840, size: 11, color: '#FFF7CE', dur: '6.2s', delay: '-1.1s' },
            { x: 1180, y: 740, size: 10, color: OCHRE, dur: '5.8s', delay: '-3.6s' },
            { x: 1275, y: 920, size: 10, color: '#9CE0EE', dur: '6.4s', delay: '-2.2s' },
            { x: 1465, y: 1140, size: 11, color: '#9CE0EE', dur: '5.9s', delay: '-3.1s' },
          ].map((m, i) => (
            <div
              key={`ember-${i}`}
              className="gpu-sprite anim-ember-rise rounded-full"
              style={
                {
                  left: m.x,
                  top: m.y,
                  width: m.size,
                  height: m.size,
                  backgroundColor: m.color,
                  '--dur': m.dur,
                  '--delay': m.delay,
                } as React.CSSProperties
              }
            />
          ))}

          {/* Twinkling 4-point arcane starlight sparkles around potion shelves & rafters */}
          {renderSparkles([
            { x: 1545, y: 1180, size: 28, color: '#AEE8F5', dur: '2.2s', delay: '0s' },
            { x: 1665, y: 1320, size: 24, color: '#FFF3B0', dur: '2.6s', delay: '-0.9s' },
            { x: 1135, y: 690, size: 26, color: '#FFF7CE', dur: '2.4s', delay: '-1.5s' },
            { x: 895, y: 970, size: 24, color: '#FFE58A', dur: '2.8s', delay: '-0.4s' },
            { x: 560, y: 1620, size: 22, color: '#FFE58A', dur: '2.3s', delay: '-1.8s' },
            { x: 1410, y: 1515, size: 26, color: '#AEE8F5', dur: '2.5s', delay: '-1.1s' },
          ])}
        </div>
      );
    }

    // =========================================================================
    // 3. AUTUMN FUN FAIR
    // =========================================================================
    if (sceneId === 'fun_fair') {
      return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {renderClouds([
            { x: 150, y: 48, scale: 1.3, dur: '25s', delay: '-3s' },
            { x: 960, y: 40, scale: 1.45, dur: '31s', delay: '-13s' },
          ])}
          {renderBirds([
            { x: 690, y: 155, scale: 1.0, dur: '16s', delay: '-2s' },
            { x: 752, y: 180, scale: 0.82, dur: '16s', delay: '-1.2s' },
            { x: 1180, y: 138, scale: 0.88, dur: '18s', delay: '-8s' },
          ])}

          {/* Waving carnival spire flags on the Carousel & Prize Tent */}
          {renderWavingFlags([
            { x: 1474, y: 274, scale: 1.28, color: RUST, dur: '2.1s', delay: '0s' },
            { x: 282, y: 856, scale: 1.05, color: AMBER, dur: '2.35s', delay: '-0.8s' },
          ])}

          {/* Swaying carnival bunting pennants along the midway light cords */}
          {renderBuntingPennants([
            { x: 830, y: 954, color: AMBER, rot: -8, dur: '2.4s', delay: '0s' },
            { x: 912, y: 940, color: SLATE, rot: -10, dur: '2.6s', delay: '-0.5s' },
            { x: 995, y: 922, color: OCHRE, rot: -12, dur: '2.5s', delay: '-1.1s' },
            { x: 1072, y: 902, color: RUST, rot: -14, dur: '2.7s', delay: '-1.6s' },
            { x: 1190, y: 1296, color: SLATE, rot: 14, dur: '2.5s', delay: '-0.3s' },
            { x: 1315, y: 1344, color: AMBER, rot: 14, dur: '2.6s', delay: '-0.9s' },
            { x: 1445, y: 1388, color: OCHRE, rot: 12, dur: '2.4s', delay: '-1.5s' },
            { x: 1580, y: 1422, color: RUST, rot: 8, dur: '2.7s', delay: '-2.0s' },
          ])}

          {/* Twinkling carnival string lights + glowing Jack-o'-Lantern grins */}
          {renderGlows([
            // Upper string lights (Ticket Booth -> Carousel)
            { x: 810, y: 985, size: 78, dur: '1.8s', delay: '0s' },
            { x: 936, y: 964, size: 78, dur: '1.8s', delay: '-0.45s' },
            { x: 1054, y: 930, size: 78, dur: '1.8s', delay: '-0.9s' },
            // Right midway string lights (Ticket Booth -> Ring Toss -> Tree)
            { x: 910, y: 1110, size: 74, dur: '2.0s', delay: '-0.25s' },
            { x: 1042, y: 1198, size: 76, dur: '2.0s', delay: '-0.7s' },
            { x: 1138, y: 1280, size: 78, dur: '2.0s', delay: '-1.15s' },
            { x: 1254, y: 1345, size: 78, dur: '2.0s', delay: '-1.6s' },
            { x: 1382, y: 1396, size: 80, dur: '2.0s', delay: '-0.35s' },
            { x: 1515, y: 1435, size: 80, dur: '2.0s', delay: '-0.85s' },
            { x: 1664, y: 1466, size: 82, dur: '2.0s', delay: '-1.3s' },
            // Lower walkway string lights
            { x: 642, y: 1502, size: 72, dur: '1.9s', delay: '-0.6s' },
            { x: 724, y: 1482, size: 72, dur: '1.9s', delay: '-1.3s' },
            // Flickering Jack-o'-Lantern candle glows
            {
              x: 815,
              y: 865,
              size: 110,
              color:
                'radial-gradient(circle, rgba(255,222,110,0.85) 0%, rgba(255,136,36,0.42) 48%, rgba(217,107,39,0) 76%)',
              dur: '1.4s',
              delay: '0s',
            },
            {
              x: 566,
              y: 1338,
              size: 108,
              color:
                'radial-gradient(circle, rgba(255,222,110,0.85) 0%, rgba(255,136,36,0.42) 48%, rgba(217,107,39,0) 76%)',
              dur: '1.55s',
              delay: '-0.5s',
            },
            {
              x: 926,
              y: 1675,
              size: 108,
              color:
                'radial-gradient(circle, rgba(255,222,110,0.85) 0%, rgba(255,136,36,0.42) 48%, rgba(217,107,39,0) 76%)',
              dur: '1.45s',
              delay: '-0.9s',
            },
            {
              x: 1296,
              y: 1860,
              size: 106,
              color:
                'radial-gradient(circle, rgba(255,222,110,0.85) 0%, rgba(255,136,36,0.42) 48%, rgba(217,107,39,0) 76%)',
              dur: '1.6s',
              delay: '-0.3s',
            },
            {
              x: 662,
              y: 2310,
              size: 118,
              color:
                'radial-gradient(circle, rgba(255,222,110,0.85) 0%, rgba(255,136,36,0.42) 48%, rgba(217,107,39,0) 76%)',
              dur: '1.5s',
              delay: '-1.1s',
            },
          ])}

          {/* Twinkling starbursts on Carousel canopy & Ferris wheel hub */}
          {renderSparkles([
            { x: 528, y: 492, size: 30, color: '#FFF5BE', dur: '2.1s', delay: '0s' },
            { x: 1474, y: 550, size: 32, color: '#FFF5BE', dur: '2.4s', delay: '-0.8s' },
            { x: 1264, y: 745, size: 26, color: '#FFE68A', dur: '2.2s', delay: '-1.5s' },
            { x: 1622, y: 760, size: 26, color: '#FFE68A', dur: '2.5s', delay: '-0.4s' },
          ])}

          {/* Duck-Pond rippling water */}
          {renderWaterRipples([
            { x: 300, y: 1800, w: 72, h: 30, dur: '2.9s', delay: '0s' },
            { x: 405, y: 1765, w: 68, h: 28, dur: '3.2s', delay: '-1.4s' },
          ])}

          {/* Floating festive escaped balloons drifting lazily skyward */}
          {[
            { x: 895, y: 510, color: SLATE, dur: '13s', delay: '0s' },
            { x: 1150, y: 450, color: AMBER, dur: '15s', delay: '-5.5s' },
          ].map((bal, i) => (
            <div
              key={`bal-${i}`}
              className="gpu-sprite anim-balloon-float"
              style={
                {
                  left: bal.x,
                  top: bal.y,
                  '--dur': bal.dur,
                  '--delay': bal.delay,
                } as React.CSSProperties
              }
            >
              <svg width="42" height="74" viewBox="0 0 42 74" aria-hidden="true">
                <path
                  d="M21,44 Q17,56 23,66 Q20,70 19,73"
                  fill="none"
                  stroke={INK}
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <ellipse cx="21" cy="22" rx="16" ry="20" fill={bal.color} stroke={INK} strokeWidth="2.2" />
                <ellipse cx="15" cy="15" rx="4" ry="7" fill={CREAM} opacity="0.45" />
              </svg>
            </div>
          ))}

          {/* Warm popcorn & caramel steam from the right snack cart */}
          {renderSmokePlumes([
            { x: 1620, y: 1756, size: 46, dur: '4.4s', delay: '0s' },
            { x: 1632, y: 1744, size: 38, dur: '4.4s', delay: '-2.2s' },
          ])}
          {renderSteamCurls([{ x: 1458, y: 1812, scale: 0.9, dur: '3.2s', delay: '-0.8s' }])}

          {renderButterflies([
            { x: 810, y: 785, color: OCHRE, dur: '8.6s', delay: '-1.5s' },
            { x: 1090, y: 1705, color: AMBER, dur: '9.4s', delay: '-4.4s' },
          ])}
          {renderLeaves([
            { x: 230, y: 480, color: AMBER, scale: 1.15, dur: '9.8s', delay: '-0.4s' },
            { x: 850, y: 390, color: OCHRE, scale: 1.1, dur: '10.8s', delay: '-3.1s' },
            { x: 1400, y: 630, color: RUST, scale: 1.15, dur: '9.4s', delay: '-5.8s' },
            { x: 400, y: 1480, color: OCHRE, scale: 1.2, dur: '10.5s', delay: '-1.2s' },
            { x: 1270, y: 1640, color: AMBER, scale: 1.1, dur: '9.9s', delay: '-4.9s' },
            { x: 720, y: 2040, color: RUST, scale: 1.15, dur: '11.0s', delay: '-2.7s' },
          ])}
        </div>
      );
    }

    // =========================================================================
    // 4. AUTUMN STREET MARKET
    // =========================================================================
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {renderClouds([
          { x: 500, y: 34, scale: 1.25, dur: '27s', delay: '-4s' },
          { x: 1060, y: 28, scale: 1.38, dur: '32s', delay: '-15s' },
        ])}
        {renderBirds([
          { x: 640, y: 148, scale: 0.96, dur: '15.5s', delay: '-1s' },
          { x: 695, y: 172, scale: 0.78, dur: '15.5s', delay: '-0.3s' },
          { x: 1080, y: 126, scale: 0.85, dur: '18s', delay: '-7.5s' },
        ])}

        {/* Swaying overhead market bunting flags */}
        {renderBuntingPennants([
          { x: 842, y: 584, color: RUST, rot: 12, dur: '2.4s', delay: '0s' },
          { x: 912, y: 598, color: OCHRE, rot: 6, dur: '2.6s', delay: '-0.45s' },
          { x: 985, y: 604, color: SLATE, rot: 0, dur: '2.5s', delay: '-0.95s' },
          { x: 1060, y: 600, color: AMBER, rot: -6, dur: '2.7s', delay: '-1.4s' },
          { x: 1134, y: 588, color: RUST, rot: -12, dur: '2.5s', delay: '-1.9s' },
          { x: 1202, y: 568, color: OCHRE, rot: -16, dur: '2.6s', delay: '-0.6s' },
        ])}

        {/* Billowing Bakery & cottage chimney smoke + Hot Cider kettle steam */}
        {renderSmokePlumes([
          { x: 180, y: 86, size: 58, dur: '4.6s', delay: '0s' },
          { x: 192, y: 74, size: 48, dur: '4.6s', delay: '-1.5s' },
          { x: 176, y: 80, size: 44, dur: '4.6s', delay: '-3.1s' },
          { x: 675, y: 214, size: 38, dur: '5.2s', delay: '-0.9s' },
          { x: 682, y: 204, size: 32, dur: '5.2s', delay: '-3.4s' },
          { x: 1365, y: 124, size: 52, dur: '4.8s', delay: '-0.7s' },
          { x: 1374, y: 112, size: 44, dur: '4.8s', delay: '-2.3s' },
          { x: 1360, y: 118, size: 40, dur: '4.8s', delay: '-3.9s' },
          // Hot Cider copper kettle plumes
          { x: 1396, y: 1940, size: 44, dur: '3.8s', delay: '0s' },
          { x: 1406, y: 1928, size: 36, dur: '3.8s', delay: '-1.9s' },
        ])}

        {/* Warm rising steam curls from Hot Cider mugs & Books stall teapot */}
        {renderSteamCurls([
          { x: 1046, y: 2124, scale: 0.9, dur: '3.1s', delay: '0s' },
          { x: 1132, y: 2116, scale: 0.9, dur: '3.3s', delay: '-1.4s' },
          { x: 522, y: 1962, scale: 0.85, dur: '3.4s', delay: '-0.7s' },
        ])}

        {/* Twinkling lane string-lights, stone street lantern, & Books stall oil lamp */}
        {renderGlows([
          { x: 825, y: 535, size: 70, dur: '1.9s', delay: '0s' },
          { x: 882, y: 550, size: 70, dur: '1.9s', delay: '-0.38s' },
          { x: 942, y: 558, size: 70, dur: '1.9s', delay: '-0.76s' },
          { x: 1005, y: 560, size: 70, dur: '1.9s', delay: '-1.14s' },
          { x: 1068, y: 554, size: 70, dur: '1.9s', delay: '-1.52s' },
          { x: 1128, y: 540, size: 70, dur: '1.9s', delay: '-0.2s' },
          { x: 780, y: 742, size: 155, dur: '2.1s', delay: '-0.5s' },
          { x: 562, y: 1858, size: 145, dur: '1.9s', delay: '-1.2s' },
        ])}

        {/* Flickering lantern & oil-lamp flames */}
        {renderFlames([
          { x: 780, y: 746, scale: 0.68, dur: '1.05s', delay: '0s' },
          { x: 562, y: 1860, scale: 0.62, dur: '0.96s', delay: '-0.45s' },
        ])}

        {/* Sweeping vintage second-hand on the wrought-iron street clock */}
        <div
          className="gpu-sprite anim-clock-sweep"
          style={{ left: 1632, top: 697, width: 56, height: 56, transformOrigin: 'center center' }}
        >
          <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden="true">
            <line
              x1="28"
              y1="28"
              x2="28"
              y2="9"
              stroke={RUST}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <circle cx="28" cy="28" r="3.2" fill={INK} />
          </svg>
        </div>

        {/* Golden market sparkles on honey jars, brass scale & lanterns */}
        {renderSparkles([
          { x: 482, y: 1310, size: 26, color: '#FFF5BE', dur: '2.4s', delay: '0s' },
          { x: 1208, y: 1430, size: 26, color: '#FFE88A', dur: '2.6s', delay: '-1.1s' },
          { x: 1418, y: 1995, size: 28, color: '#FFF5BE', dur: '2.3s', delay: '-0.5s' },
        ])}

        {renderButterflies([
          { x: 1225, y: 855, color: OCHRE, dur: '8.4s', delay: '0s' },
          { x: 615, y: 1445, color: AMBER, dur: '9.6s', delay: '-4.2s' },
          { x: 1065, y: 1745, color: SLATE, dur: '9.0s', delay: '-2.1s' },
        ])}
        {renderLeaves([
          { x: 220, y: 400, color: AMBER, scale: 1.15, dur: '9.6s', delay: '-0.3s' },
          { x: 940, y: 410, color: OCHRE, scale: 1.1, dur: '10.8s', delay: '-2.9s' },
          { x: 1460, y: 550, color: RUST, scale: 1.15, dur: '9.4s', delay: '-5.5s' },
          { x: 620, y: 1450, color: OCHRE, scale: 1.2, dur: '10.6s', delay: '-1.1s' },
          { x: 1160, y: 1750, color: AMBER, scale: 1.1, dur: '10.2s', delay: '-4.4s' },
          { x: 860, y: 2100, color: RUST, scale: 1.15, dur: '11.0s', delay: '-2.6s' },
        ])}
      </div>
    );
  }
);
LivingDioramaLayer.displayName = 'LivingDioramaLayer';
