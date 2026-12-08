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

/**
 * Isolated HTML-wrapped GPU-composited ambient animation layer.
 * Uses strictly translate3d / scale / rotate / opacity on lightweight HTML wrappers
 * so the 2688x3600 Sharp-YUV diorama image & interactive SVG stay 100% repaint-free.
 * Returns null when toggled OFF for zero DOM/GPU overhead.
 */
export const LivingDioramaLayer: React.FC<LivingDioramaLayerProps> = React.memo(
  ({ sceneId, enabled }) => {
    if (!enabled) return null;

    const renderClouds = (clouds: Array<{ x: number; y: number; scale: number; dur: string; delay: string }>) =>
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
          <svg width={132 * c.scale} height={52 * c.scale} viewBox="0 0 132 52" aria-hidden="true">
            <path
              d="M20,42 C10,42 4,35 7,27 C9,21 16,18 22,20 C26,10 38,4 52,6 C62,7 70,13 73,20 C80,15 92,16 98,23 C108,22 118,28 118,36 C118,41 112,42 104,42 Z"
              fill={CREAM}
              fillOpacity="0.65"
            />
          </svg>
        </div>
      ));

    const renderBirds = (birds: Array<{ x: number; y: number; scale: number; dur: string; delay: string }>) =>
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
          <svg width={34 * b.scale} height={18 * b.scale} viewBox="0 0 34 18" aria-hidden="true">
            <path
              d="M2,12 Q10,2 17,10 Q24,2 32,12"
              fill="none"
              stroke={INK}
              strokeWidth="2.4"
              strokeLinecap="round"
              opacity="0.72"
            />
          </svg>
        </div>
      ));

    const renderWisps = (wisps: Array<{ x: number; y: number; size: number; dur: string; delay: string }>) =>
      wisps.map((w, i) => (
        <div
          key={`wisp-${i}`}
          className="gpu-sprite anim-wisp-rise rounded-full"
          style={
            {
              left: w.x - w.size / 2,
              top: w.y - w.size / 2,
              width: w.size,
              height: w.size,
              background: 'radial-gradient(circle, rgba(253,246,236,0.72) 0%, rgba(253,246,236,0) 72%)',
              '--dur': w.dur,
              '--delay': w.delay,
            } as React.CSSProperties
          }
        />
      ));

    const renderGlows = (glows: Array<{ x: number; y: number; size: number; color?: string; dur: string; delay: string }>) =>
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
                'radial-gradient(circle, rgba(255,244,196,0.68) 0%, rgba(232,168,56,0.22) 52%, rgba(232,168,56,0) 74%)',
              '--dur': g.dur,
              '--delay': g.delay,
            } as React.CSSProperties
          }
        />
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
          <svg width="26" height="22" viewBox="-13 -11 26 22" aria-hidden="true">
            <path d="M0,0 C-5,-9 -12,-7 -10,0 C-11,6 -5,8 0,3 Z" fill={bf.color} stroke={INK} strokeWidth="1.4" />
            <path d="M0,0 C5,-9 12,-7 10,0 C11,6 5,8 0,3 Z" fill={bf.color} stroke={INK} strokeWidth="1.4" />
            <line x1="0" y1="-5" x2="0" y2="6" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </div>
      ));

    const renderLeaves = (
      leaves: Array<{ x: number; y: number; color: string; dur: string; delay: string }>
    ) =>
      leaves.map((l, i) => (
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
          <svg width="24" height="20" viewBox="-12 -10 24 20" aria-hidden="true">
            <path d="M-10,0 Q0,-9 10,0 Q0,8 -10,0 Z" fill={l.color} stroke={INK} strokeWidth="1.4" />
          </svg>
        </div>
      ));

    if (sceneId === 'riverside') {
      return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {renderClouds([
            { x: 180, y: 72, scale: 1.25, dur: '28s', delay: '0s' },
            { x: 960, y: 46, scale: 1.45, dur: '34s', delay: '-11s' },
          ])}
          {renderBirds([
            { x: 540, y: 175, scale: 1.0, dur: '19s', delay: '-2s' },
            { x: 590, y: 198, scale: 0.78, dur: '19s', delay: '-1.3s' },
          ])}
          {renderWisps([
            { x: 325, y: 405, size: 42, dur: '5.8s', delay: '0s' },
            { x: 332, y: 392, size: 36, dur: '5.8s', delay: '-2.9s' },
            { x: 1475, y: 430, size: 40, dur: '6.2s', delay: '-1.2s' },
            { x: 1482, y: 416, size: 34, dur: '6.2s', delay: '-4.2s' },
          ])}
          {/* Shimmering river glints */}
          {[
            { x: 260, y: 1275, w: 92, delay: '0s' },
            { x: 160, y: 1585, w: 108, delay: '-1.4s' },
            { x: 310, y: 1750, w: 104, delay: '-2.6s' },
            { x: 775, y: 2130, w: 118, delay: '-0.8s' },
            { x: 1260, y: 2190, w: 112, delay: '-2.1s' },
          ].map((g, i) => (
            <div
              key={`glint-${i}`}
              className="gpu-sprite anim-glint-slide rounded-full"
              style={
                {
                  left: g.x,
                  top: g.y,
                  width: g.w,
                  height: 5,
                  backgroundColor: 'rgba(253,246,236,0.58)',
                  '--dur': '5.2s',
                  '--delay': g.delay,
                } as React.CSSProperties
              }
            />
          ))}
          {renderButterflies([
            { x: 510, y: 1380, color: OCHRE, dur: '9.2s', delay: '0s' },
            { x: 1330, y: 1620, color: AMBER, dur: '10.6s', delay: '-3.5s' },
          ])}
          {renderLeaves([
            { x: 260, y: 460, color: AMBER, dur: '11s', delay: '0s' },
            { x: 690, y: 380, color: OCHRE, dur: '12.4s', delay: '-3.4s' },
            { x: 1180, y: 520, color: RUST, dur: '10.8s', delay: '-6.1s' },
            { x: 1520, y: 860, color: OCHRE, dur: '11.8s', delay: '-1.9s' },
            { x: 460, y: 1460, color: AMBER, dur: '13s', delay: '-7.5s' },
            { x: 1240, y: 1540, color: RUST, dur: '11.4s', delay: '-4.2s' },
          ])}
        </div>
      );
    }

    if (sceneId === 'wizarding_room') {
      return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {/* Warm breathing fireplace & study-table candle glows */}
          {renderGlows([
            {
              x: 290,
              y: 1495,
              size: 460,
              color:
                'radial-gradient(circle, rgba(255,230,154,0.34) 0%, rgba(232,168,56,0.14) 50%, rgba(217,107,39,0) 74%)',
              dur: '2.4s',
              delay: '0s',
            },
            { x: 1335, y: 1695, size: 110, dur: '2.1s', delay: '-0.7s' },
            { x: 1375, y: 1715, size: 96, dur: '2.5s', delay: '-1.5s' },
            { x: 755, y: 335, size: 115, dur: '3.1s', delay: '-0.4s' },
          ])}
          {/* Rising fireplace embers & magical golden starlight dust motes */}
          {[
            { x: 240, y: 1490, size: 10, color: '#FFE38E', dur: '4.6s', delay: '0s' },
            { x: 285, y: 1510, size: 8, color: AMBER, dur: '5.2s', delay: '-1.8s' },
            { x: 325, y: 1480, size: 9, color: OCHRE, dur: '4.9s', delay: '-3.1s' },
            { x: 1090, y: 840, size: 10, color: '#FFF6D1', dur: '7.2s', delay: '-1.2s' },
            { x: 1185, y: 740, size: 9, color: OCHRE, dur: '6.8s', delay: '-4.1s' },
            { x: 1265, y: 920, size: 8, color: '#9BD0DD', dur: '7.6s', delay: '-2.6s' },
            { x: 640, y: 1220, size: 9, color: '#FFF6D1', dur: '6.4s', delay: '-0.9s' },
            { x: 1460, y: 1140, size: 8, color: '#9BD0DD', dur: '7.1s', delay: '-3.5s' },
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
        </div>
      );
    }

    if (sceneId === 'fun_fair') {
      return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {renderClouds([
            { x: 160, y: 60, scale: 1.2, dur: '27s', delay: '-4s' },
            { x: 980, y: 54, scale: 1.35, dur: '33s', delay: '-14s' },
          ])}
          {renderBirds([
            { x: 740, y: 185, scale: 0.95, dur: '18s', delay: '-3s' },
            { x: 790, y: 205, scale: 0.78, dur: '18s', delay: '-2.3s' },
          ])}
          {renderGlows([
            { x: 938, y: 996, size: 54, dur: '2.6s', delay: '0s' },
            { x: 1020, y: 970, size: 54, dur: '2.9s', delay: '-1.1s' },
            { x: 960, y: 1126, size: 54, dur: '2.4s', delay: '-0.6s' },
            { x: 1138, y: 1218, size: 54, dur: '2.8s', delay: '-1.8s' },
            { x: 1320, y: 1316, size: 54, dur: '2.5s', delay: '-0.4s' },
            { x: 1510, y: 1412, size: 54, dur: '3.0s', delay: '-1.4s' },
            { x: 660, y: 1475, size: 52, dur: '2.7s', delay: '-2.1s' },
          ])}
          {renderWisps([
            { x: 1620, y: 1765, size: 38, dur: '5.2s', delay: '0s' },
            { x: 1632, y: 1755, size: 32, dur: '5.2s', delay: '-2.6s' },
          ])}
          {renderButterflies([
            { x: 820, y: 810, color: OCHRE, dur: '9.6s', delay: '-1.5s' },
          ])}
          {renderLeaves([
            { x: 250, y: 520, color: AMBER, dur: '11.4s', delay: '-0.4s' },
            { x: 860, y: 420, color: OCHRE, dur: '12.6s', delay: '-3.1s' },
            { x: 1420, y: 660, color: RUST, dur: '10.8s', delay: '-5.8s' },
            { x: 420, y: 1510, color: OCHRE, dur: '12.0s', delay: '-1.2s' },
            { x: 1290, y: 1680, color: AMBER, dur: '11.2s', delay: '-4.9s' },
            { x: 740, y: 2080, color: RUST, dur: '12.8s', delay: '-2.7s' },
          ])}
        </div>
      );
    }

    // Autumn Street Market
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {renderClouds([
          { x: 520, y: 44, scale: 1.15, dur: '29s', delay: '-5s' },
          { x: 1080, y: 38, scale: 1.25, dur: '34s', delay: '-16s' },
        ])}
        {renderBirds([
          { x: 660, y: 165, scale: 0.9, dur: '17s', delay: '-1s' },
          { x: 705, y: 185, scale: 0.75, dur: '17s', delay: '-0.4s' },
        ])}
        {/* Bakery chimney smoke & Hot Cider copper kettle steam */}
        {renderWisps([
          { x: 210, y: 92, size: 42, dur: '5.8s', delay: '0s' },
          { x: 218, y: 82, size: 36, dur: '5.8s', delay: '-2.9s' },
          { x: 1365, y: 126, size: 38, dur: '6.1s', delay: '-1.4s' },
          { x: 1388, y: 1945, size: 36, dur: '4.8s', delay: '0s' },
          { x: 1396, y: 1938, size: 30, dur: '4.8s', delay: '-2.4s' },
        ])}
        {/* Lane string-lights, stone street lantern, and Books stall oil lamp */}
        {renderGlows([
          { x: 825, y: 535, size: 46, dur: '2.6s', delay: '0s' },
          { x: 875, y: 548, size: 46, dur: '2.8s', delay: '-0.8s' },
          { x: 935, y: 558, size: 46, dur: '2.5s', delay: '-1.6s' },
          { x: 1000, y: 560, size: 46, dur: '2.9s', delay: '-0.4s' },
          { x: 1065, y: 554, size: 46, dur: '2.7s', delay: '-1.2s' },
          { x: 1125, y: 540, size: 46, dur: '2.4s', delay: '-2.0s' },
          { x: 780, y: 742, size: 96, dur: '2.6s', delay: '-0.5s' },
          { x: 562, y: 1858, size: 92, dur: '2.3s', delay: '-1.4s' },
        ])}
        {renderButterflies([
          { x: 1245, y: 865, color: OCHRE, dur: '9.4s', delay: '0s' },
          { x: 635, y: 1465, color: AMBER, dur: '10.8s', delay: '-4.2s' },
        ])}
        {renderLeaves([
          { x: 240, y: 420, color: AMBER, dur: '11.2s', delay: '-0.3s' },
          { x: 960, y: 440, color: OCHRE, dur: '12.4s', delay: '-2.9s' },
          { x: 1480, y: 580, color: RUST, dur: '10.6s', delay: '-5.5s' },
          { x: 640, y: 1480, color: OCHRE, dur: '12.0s', delay: '-1.1s' },
          { x: 1180, y: 1780, color: AMBER, dur: '11.6s', delay: '-4.4s' },
          { x: 880, y: 2140, color: RUST, dur: '12.6s', delay: '-2.6s' },
        ])}
      </div>
    );
  }
);
LivingDioramaLayer.displayName = 'LivingDioramaLayer';
