export type SceneId = 'riverside' | 'wizarding_room';
export type GameMode = 'phase1' | 'phase2';

export type ItemId =
  // Autumn Riverside (12 Phase 1 + 3 Phase 2)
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
  | 'rubber-duckling'
  // Wizarding Common Room & Apothecary (12 Phase 1 + 3 Phase 2)
  | 'wiz-compass'
  | 'teal-potion-vial'
  | 'feather-quill'
  | 'golden-hourglass'
  | 'pointed-beanie'
  | 'brass-key'
  | 'crescent-charm'
  | 'mortar-pestle'
  | 'star-scroll'
  | 'mini-lantern'
  | 'monocle-eyeglass'
  | 'cat-figurine'
  | 'starlight-crystal'
  | 'tiny-brass-bell'
  | 'glow-vial';

export type CoverPropId =
  // Autumn Riverside
  | 'cover-leaf-heap'
  | 'cover-picnic-hamper'
  | 'cover-boat-tarp'
  // Wizarding Common Room & Apothecary
  | 'cover-trunk-lid'
  | 'cover-herb-bundle'
  | 'cover-spellbook-stack';

export type CoverSoundType = 'leaves' | 'wicker' | 'tarp' | 'trunk' | 'herbs' | 'books';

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
  soundType: CoverSoundType;
}

export interface SceneDefinition {
  id: SceneId;
  title: string;
  shortTitle: string;
  subtitle: string;
  postcardTag: string;
  completionHeading: string;
  completionBody: string;
  worldWidth: number;
  worldHeight: number;
  defaultFocus: { x: number; y: number };
  items: HiddenItemDef[];
  coverProps: CoverPropDef[];
}

export const SCENES_MANIFEST: Record<SceneId, SceneDefinition> = {
  riverside: {
    id: 'riverside',
    title: 'Autumn Riverside',
    shortTitle: 'Riverside',
    subtitle: 'Willowbrook Village',
    postcardTag: 'Willowbrook Postcard',
    completionHeading: 'A Golden Afternoon!',
    completionBody:
      'Tea is steeping at The Cozy Nook and golden leaves drift gently down the river whenever you wish to wander again.',
    worldWidth: 1600,
    worldHeight: 1200,
    defaultFocus: { x: 860, y: 680 },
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

      // Phase 2: +3 Interactive Cover Prop Secrets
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
  },

  wizarding_room: {
    id: 'wizarding_room',
    title: 'Wizarding Common Room',
    shortTitle: 'Wizarding Room',
    subtitle: 'Hearth & Apothecary Nook',
    postcardTag: 'Apothecary Keepsake',
    completionHeading: 'Hearthlight Mastered!',
    completionBody:
      'Every curious keepsake and glowing tonic is safely catalogued while embers crackle warmly by the hearth.',
    worldWidth: 1600,
    worldHeight: 1200,
    defaultFocus: { x: 820, y: 650 },
    items: [
      // Phase 1: 12 Direct-Tap Items
      {
        id: 'wiz-compass',
        name: 'Brass Pocket Compass',
        clue: 'A gleaming brass pocket compass resting upon the carved fireplace mantle.',
        x: 516,
        y: 458,
        scale: 0.86,
        rotation: -6,
        hitRadius: 32,
        phase: 1,
        layer: 'midground',
      },
      {
        id: 'teal-potion-vial',
        name: 'Teal Potion Vial',
        clue: 'A stoppered lakeside-slate glass flask shimmering on the apothecary shelves.',
        x: 1446,
        y: 458,
        scale: 0.92,
        rotation: 4,
        hitRadius: 32,
        phase: 1,
        layer: 'midground',
      },
      {
        id: 'feather-quill',
        name: 'Feather Quill & Inkwell',
        clue: 'A cream parchment plume poised in its inkwell on the round study table.',
        x: 645,
        y: 902,
        scale: 0.92,
        rotation: -5,
        hitRadius: 32,
        phase: 1,
        layer: 'courtyard',
      },
      {
        id: 'golden-hourglass',
        name: 'Golden Hourglass',
        clue: 'A brass-framed hourglass trickling ochre sand on the oak bookshelves.',
        x: 215,
        y: 452,
        scale: 0.9,
        rotation: 0,
        hitRadius: 32,
        phase: 1,
        layer: 'midground',
      },
      {
        id: 'pointed-beanie',
        name: 'Pointed Knit Beanie',
        clue: 'A snug pointed wizard beanie with a cream pom-pom draped over an armchair.',
        x: 224,
        y: 836,
        scale: 0.96,
        rotation: -14,
        hitRadius: 34,
        phase: 1,
        layer: 'courtyard',
      },
      {
        id: 'brass-key',
        name: 'Brass Key',
        clue: 'An ornate antique skeleton key glinting beside the warm brick hearthstone.',
        x: 758,
        y: 816,
        scale: 0.9,
        rotation: 26,
        hitRadius: 32,
        phase: 1,
        layer: 'midground',
      },
      {
        id: 'crescent-charm',
        name: 'Crescent Moon Charm',
        clue: 'A golden crescent pendant dangling near the arched twilight window.',
        x: 892,
        y: 342,
        scale: 0.9,
        rotation: 8,
        hitRadius: 32,
        phase: 1,
        layer: 'midground',
      },
      {
        id: 'mortar-pestle',
        name: 'Herb Mortar & Pestle',
        clue: 'A stoneware mortar brimming with crushed leaves on the apothecary workbench.',
        x: 1325,
        y: 658,
        scale: 0.94,
        rotation: 0,
        hitRadius: 34,
        phase: 1,
        layer: 'courtyard',
      },
      {
        id: 'star-scroll',
        name: 'Folded Star Scroll',
        clue: 'A tied parchment scroll sealed with a gold star resting on the braided rug.',
        x: 428,
        y: 1086,
        scale: 0.96,
        rotation: -12,
        hitRadius: 34,
        phase: 1,
        layer: 'foreground',
      },
      {
        id: 'mini-lantern',
        name: 'Mini Lantern',
        clue: 'A warm candlelit miniature lantern hanging beside the wooden library ladder.',
        x: 392,
        y: 566,
        scale: 0.9,
        rotation: 3,
        hitRadius: 32,
        phase: 1,
        layer: 'midground',
      },
      {
        id: 'monocle-eyeglass',
        name: 'Monocle / Eyeglass',
        clue: 'A brass-rimmed reading eyeglass with a slim chain on the study table.',
        x: 758,
        y: 938,
        scale: 0.88,
        rotation: 10,
        hitRadius: 32,
        phase: 1,
        layer: 'courtyard',
      },
      {
        id: 'cat-figurine',
        name: 'Sleeping Cat Figurine',
        clue: 'A tiny glazed sleeping cat ornament napping on the arched window sill.',
        x: 1068,
        y: 536,
        scale: 0.9,
        rotation: 0,
        hitRadius: 32,
        phase: 1,
        layer: 'midground',
      },

      // Phase 2: +3 Interactive Cover Prop Secrets
      {
        id: 'starlight-crystal',
        name: 'Starlight Crystal',
        clue: 'Nestled inside a brass-bound wooden trunk beside the study table.',
        x: 1065,
        y: 1018,
        scale: 0.96,
        rotation: -4,
        hitRadius: 34,
        phase: 2,
        coverPropId: 'cover-trunk-lid',
        layer: 'under-cover',
      },
      {
        id: 'tiny-brass-bell',
        name: 'Tiny Brass Bell',
        clue: 'Tucked quietly behind a hanging bundle of dried apothecary herbs.',
        x: 1268,
        y: 232,
        scale: 0.9,
        rotation: 6,
        hitRadius: 34,
        phase: 2,
        coverPropId: 'cover-herb-bundle',
        layer: 'under-cover',
      },
      {
        id: 'glow-vial',
        name: 'Glow Vial',
        clue: 'Concealed beneath a teetering stack of leather-bound spellbooks.',
        x: 176,
        y: 1032,
        scale: 0.94,
        rotation: -5,
        hitRadius: 34,
        phase: 2,
        coverPropId: 'cover-spellbook-stack',
        layer: 'under-cover',
      },
    ],
    coverProps: [
      {
        id: 'cover-trunk-lid',
        name: 'Wooden Trunk Lid',
        actionHint: 'Tap to flip open the trunk',
        x: 1065,
        y: 1025,
        hitRadius: 52,
        revealsItemId: 'starlight-crystal',
        soundType: 'trunk',
      },
      {
        id: 'cover-herb-bundle',
        name: 'Hanging Dried Herb Bundle',
        actionHint: 'Tap to swing the herb bundle aside',
        x: 1268,
        y: 226,
        hitRadius: 48,
        revealsItemId: 'tiny-brass-bell',
        soundType: 'herbs',
      },
      {
        id: 'cover-spellbook-stack',
        name: 'Stack of Spellbooks',
        actionHint: 'Tap to slide the spellbooks apart',
        x: 176,
        y: 1032,
        hitRadius: 48,
        revealsItemId: 'glow-vial',
        soundType: 'books',
      },
    ],
  },
};

export function getItemsForScene(sceneId: SceneId, mode: GameMode): HiddenItemDef[] {
  const scene = SCENES_MANIFEST[sceneId];
  return mode === 'phase2'
    ? scene.items
    : scene.items.filter((item) => item.phase === 1);
}

export function getOtherSceneId(sceneId: SceneId): SceneId {
  return sceneId === 'riverside' ? 'wizarding_room' : 'riverside';
}
