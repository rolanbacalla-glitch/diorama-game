export type GameMode = 'phase1' | 'phase2';

export type ItemId =
  | 'leaf-pile-kid'
  | 'tartan-lunchbox'
  | 'candle-jar'
  | 'vintage-camera'
  | 'paper-boat'
  | 'hand-fan'
  | 'alarm-clock'
  | 'hand-bell'
  | 'patchwork-cushion'
  | 'closed-umbrella'
  | 'honey-pot'
  | 'garden-snail'
  | 'golden-acorn'
  | 'pocket-compass'
  | 'rubber-duckling';

export type CoverPropId =
  | 'cover-leaf-heap'
  | 'cover-picnic-hamper'
  | 'cover-boat-tarp';

export interface HiddenItemDef {
  id: ItemId;
  name: string;
  clue: string;
  x: number;
  y: number;
  scale: number;
  rotation: number;
  hitRadius: number;
  phase: 1 | 2;
  coverPropId?: CoverPropId;
  /** Optional subtle surface tag for rendering order in diorama */
  layer: 'midground' | 'courtyard' | 'water' | 'foreground' | 'under-cover';
}

export interface CoverPropDef {
  id: CoverPropId;
  name: string;
  actionHint: string;
  x: number;
  y: number;
  hitRadius: number;
  revealsItemId: ItemId;
  soundType: 'leaves' | 'wicker' | 'tarp';
}

export interface SceneManifest {
  title: string;
  subtitle: string;
  worldWidth: number;
  worldHeight: number;
  items: HiddenItemDef[];
  coverProps: CoverPropDef[];
}

export const SCENE_MANIFEST: SceneManifest = {
  title: 'Autumn Haven: Hidden Tales',
  subtitle: 'Willowbrook Riverside',
  worldWidth: 1600,
  worldHeight: 1200,
  items: [
    // Phase 1: 12 Classic Direct-Tap Items
    {
      id: 'leaf-pile-kid',
      name: 'Leaf-Pile Kid',
      clue: 'A cozy blue beanie peeking playfully out of freshly raked amber leaves.',
      x: 766,
      y: 618,
      scale: 0.96,
      rotation: -4,
      hitRadius: 34,
      phase: 1,
      layer: 'midground',
    },
    {
      id: 'tartan-lunchbox',
      name: 'Tartan Lunchbox',
      clue: 'A checkered autumn tin with a brass clasp waiting on the upper jetty planks.',
      x: 612,
      y: 696,
      scale: 0.88,
      rotation: -3,
      hitRadius: 32,
      phase: 1,
      layer: 'midground',
    },
    {
      id: 'candle-jar',
      name: 'Glowing Candle Jar',
      clue: 'A warm golden flame flickering inside a glass jar atop a timber barrel.',
      x: 1228,
      y: 672,
      scale: 0.86,
      rotation: 0,
      hitRadius: 30,
      phase: 1,
      layer: 'courtyard',
    },
    {
      id: 'vintage-camera',
      name: 'Vintage Camera',
      clue: 'A retro silver-lensed camera resting beside the terracotta brick towpath.',
      x: 1438,
      y: 852,
      scale: 0.9,
      rotation: 8,
      hitRadius: 32,
      phase: 1,
      layer: 'foreground',
    },
    {
      id: 'paper-boat',
      name: 'Origami Paper Boat',
      clue: 'A crisp cream-and-terracotta folded boat drifting on the slate river bend.',
      x: 225,
      y: 812,
      scale: 0.92,
      rotation: -6,
      hitRadius: 34,
      phase: 1,
      layer: 'water',
    },
    {
      id: 'hand-fan',
      name: 'Pleated Hand Fan',
      clue: 'A warm striped folding fan tucked neatly beside a courtyard armchair.',
      x: 816,
      y: 766,
      scale: 0.86,
      rotation: -14,
      hitRadius: 32,
      phase: 1,
      layer: 'courtyard',
    },
    {
      id: 'alarm-clock',
      name: 'Twin-Bell Alarm Clock',
      clue: 'A classic cream-faced twin-bell clock perched on the lower jetty edge.',
      x: 646,
      y: 892,
      scale: 0.84,
      rotation: 5,
      hitRadius: 30,
      phase: 1,
      layer: 'foreground',
    },
    {
      id: 'hand-bell',
      name: 'Autumn Hand Bell',
      clue: 'A polished brass service bell waiting along The Cozy Nook counter.',
      x: 1136,
      y: 648,
      scale: 0.78,
      rotation: 4,
      hitRadius: 30,
      phase: 1,
      layer: 'courtyard',
    },
    {
      id: 'patchwork-cushion',
      name: 'Patchwork Cushion',
      clue: 'A stitched autumnal cushion resting against the riverside armchair.',
      x: 1106,
      y: 750,
      scale: 0.86,
      rotation: 12,
      hitRadius: 32,
      phase: 1,
      layer: 'courtyard',
    },
    {
      id: 'closed-umbrella',
      name: 'Closed Umbrella',
      clue: 'A furled umbrella with a curved wooden crook leaning beside the cafe stall.',
      x: 1272,
      y: 682,
      scale: 0.94,
      rotation: 14,
      hitRadius: 34,
      phase: 1,
      layer: 'courtyard',
    },
    {
      id: 'honey-pot',
      name: 'Honey Pot & Dipper',
      clue: 'A golden glazed honey jar with a wooden dipper on the lakeside tea table.',
      x: 974,
      y: 736,
      scale: 0.82,
      rotation: 0,
      hitRadius: 30,
      phase: 1,
      layer: 'courtyard',
    },
    {
      id: 'garden-snail',
      name: 'Garden Snail',
      clue: 'A gentle spiral-shelled snail exploring near the foreground mushrooms.',
      x: 296,
      y: 1118,
      scale: 0.95,
      rotation: -4,
      hitRadius: 34,
      phase: 1,
      layer: 'foreground',
    },

    // Phase 2: +3 Secret Interactive Living Diorama Items
    {
      id: 'golden-acorn',
      name: 'Golden Acorn Charm',
      clue: 'Tucked beneath a rustling raked heap of autumn leaves by the brick towpath.',
      x: 1245,
      y: 945,
      scale: 0.94,
      rotation: -8,
      hitRadius: 34,
      phase: 2,
      coverPropId: 'cover-leaf-heap',
      layer: 'under-cover',
    },
    {
      id: 'pocket-compass',
      name: 'Brass Pocket Compass',
      clue: 'Hidden snugly inside a latched wicker picnic hamper near the cottages.',
      x: 505,
      y: 468,
      scale: 0.9,
      rotation: 6,
      hitRadius: 34,
      phase: 2,
      coverPropId: 'cover-picnic-hamper',
      layer: 'under-cover',
    },
    {
      id: 'rubber-duckling',
      name: 'Yellow Rubber Duckling',
      clue: 'Stowed beneath a folded canvas tarp inside the wooden rowing boat.',
      x: 468,
      y: 956,
      scale: 0.92,
      rotation: -5,
      hitRadius: 34,
      phase: 2,
      coverPropId: 'cover-boat-tarp',
      layer: 'under-cover',
    },
  ],
  coverProps: [
    {
      id: 'cover-leaf-heap',
      name: 'Raked Leaf Heap',
      actionHint: 'Tap to scatter the leaves',
      x: 1245,
      y: 945,
      hitRadius: 48,
      revealsItemId: 'golden-acorn',
      soundType: 'leaves',
    },
    {
      id: 'cover-picnic-hamper',
      name: 'Wicker Picnic Hamper',
      actionHint: 'Tap to lift the lid',
      x: 505,
      y: 472,
      hitRadius: 44,
      revealsItemId: 'pocket-compass',
      soundType: 'wicker',
    },
    {
      id: 'cover-boat-tarp',
      name: 'Canvas Boat Tarp',
      actionHint: 'Tap to fold back the tarp',
      x: 468,
      y: 956,
      hitRadius: 48,
      revealsItemId: 'rubber-duckling',
      soundType: 'tarp',
    },
  ],
};

export function getItemsForMode(mode: GameMode): HiddenItemDef[] {
  return mode === 'phase2'
    ? SCENE_MANIFEST.items
    : SCENE_MANIFEST.items.filter((item) => item.phase === 1);
}
