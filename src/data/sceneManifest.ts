export type SceneId = 'riverside' | 'wizarding_room';
export type GameMode = 'phase1' | 'phase2';

export type ItemId =
  // Autumn Riverside — V3 Catalogue (12 Phase 1 + 3 Phase 2)
  | 'acorn-sign'
  | 'rowing-oar'
  | 'pumpkin-boat'
  | 'garden-rake'
  | 'cyclist-basket'
  | 'toadstool-cluster'
  | 'harvest-pumpkin'
  | 'jetty-post'
  | 'cafe-teacup'
  | 'market-awning'
  | 'chimney-smoke'
  | 'stepping-stone'
  | 'golden-acorn'
  | 'pocket-compass'
  | 'rubber-duckling'
  // Wizarding Common Room & Apothecary — V3 Catalogue (12 Phase 1 + 3 Phase 2)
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
  // Autumn Riverside V3 Cover Props
  | 'cover-leaf-heap'
  | 'cover-market-crate'
  | 'cover-boat-stern'
  // Wizarding Common Room V3 Cover Props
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
  /** If true, the landmark remains softly visible in the scene after collection so scenery stays intact */
  keepInSceneWhenFound?: boolean;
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
    defaultFocus: { x: 840, y: 675 },
    items: [
      // Phase 1: 12 Direct-Tap Items (V3 Catalogue)
      {
        id: 'acorn-sign',
        name: 'Acorn Sign Emblem',
        clue: 'A carved wooden acorn plaque hanging beside The Cozy Nook café wall.',
        x: 898,
        y: 558,
        scale: 1.05,
        rotation: 0,
        hitRadius: 36,
        phase: 1,
        keepInSceneWhenFound: true,
        layer: 'courtyard',
      },
      {
        id: 'rowing-oar',
        name: 'Wooden Rowing Oar',
        clue: 'A carved timber oar resting over the side of the wooden rowing boat.',
        x: 512,
        y: 1034,
        scale: 1.65,
        rotation: 0,
        hitRadius: 46,
        phase: 1,
        keepInSceneWhenFound: true,
        layer: 'water',
      },
      {
        id: 'pumpkin-boat',
        name: 'Carved Pumpkin Boat',
        clue: 'A smiling carved autumn pumpkin nestled inside a small floating boat.',
        x: 944,
        y: 1054,
        scale: 2.55,
        rotation: 0,
        hitRadius: 72,
        phase: 1,
        keepInSceneWhenFound: true,
        layer: 'water',
      },
      {
        id: 'garden-rake',
        name: 'Garden Rake',
        clue: 'A wooden autumn rake held by a villager tending leaves near the upper path.',
        x: 312,
        y: 506,
        scale: 1.22,
        rotation: 0,
        hitRadius: 38,
        phase: 1,
        keepInSceneWhenFound: true,
        layer: 'midground',
      },
      {
        id: 'cyclist-basket',
        name: 'Cyclist Basket',
        clue: 'A woven wicker basket mounted on the front handlebars of the towpath bicycle.',
        x: 1326,
        y: 806,
        scale: 0.96,
        rotation: 4,
        hitRadius: 34,
        phase: 1,
        keepInSceneWhenFound: true,
        layer: 'foreground',
      },
      {
        id: 'toadstool-cluster',
        name: 'Cluster of Toadstools',
        clue: 'A cosy trio of spotted terracotta mushrooms in the lower-left riverbank grass.',
        x: 204,
        y: 1112,
        scale: 1.72,
        rotation: 0,
        hitRadius: 54,
        phase: 1,
        keepInSceneWhenFound: true,
        layer: 'foreground',
      },
      {
        id: 'harvest-pumpkin',
        name: 'Large Harvest Pumpkin',
        clue: 'A plump orange harvest pumpkin resting near the left riverbank autumn trees.',
        x: 298,
        y: 594,
        scale: 1.18,
        rotation: 0,
        hitRadius: 38,
        phase: 1,
        keepInSceneWhenFound: true,
        layer: 'midground',
      },
      {
        id: 'jetty-post',
        name: 'Jetty Post',
        clue: 'A sturdy weathered timber dock post beside the friends on the upper jetty.',
        x: 338,
        y: 704,
        scale: 1.16,
        rotation: 0,
        hitRadius: 36,
        phase: 1,
        keepInSceneWhenFound: true,
        layer: 'midground',
      },
      {
        id: 'cafe-teacup',
        name: 'Café Teacup',
        clue: 'A steaming cream ceramic mug shared by the seated bears outside The Cozy Nook.',
        x: 966,
        y: 738,
        scale: 0.95,
        rotation: 0,
        hitRadius: 32,
        phase: 1,
        keepInSceneWhenFound: true,
        layer: 'courtyard',
      },
      {
        id: 'market-awning',
        name: 'Folded Market Awning',
        clue: 'A striped terracotta-and-ochre awning shading the village riverside market stall.',
        x: 576,
        y: 420,
        scale: 2.55,
        rotation: 0,
        hitRadius: 64,
        phase: 1,
        keepInSceneWhenFound: true,
        layer: 'midground',
      },
      {
        id: 'chimney-smoke',
        name: 'Chimney Smoke Puff',
        clue: 'A gentle curling puff of woodsmoke rising from a half-timbered cottage chimney.',
        x: 274,
        y: 204,
        scale: 1.52,
        rotation: 0,
        hitRadius: 44,
        phase: 1,
        keepInSceneWhenFound: true,
        layer: 'midground',
      },
      {
        id: 'stepping-stone',
        name: 'Stepping Stone',
        clue: 'A smooth rounded river stone nestled along the grassy shoreline edge.',
        x: 492,
        y: 782,
        scale: 1.35,
        rotation: 0,
        hitRadius: 40,
        phase: 1,
        keepInSceneWhenFound: true,
        layer: 'midground',
      },

      // Phase 2: +3 Interactive Cover Prop Secrets (V3 Catalogue)
      {
        id: 'golden-acorn',
        name: 'Golden Acorn Charm',
        clue: 'Tucked beneath a rustling raked heap of autumn leaves along the upper-mid path.',
        x: 774,
        y: 628,
        scale: 0.96,
        rotation: -6,
        hitRadius: 34,
        phase: 2,
        coverPropId: 'cover-leaf-heap',
        layer: 'under-cover',
      },
      {
        id: 'pocket-compass',
        name: 'Brass Pocket Compass',
        clue: 'Hidden snugly inside a wooden market crate bundle along the village lane.',
        x: 518,
        y: 482,
        scale: 0.92,
        rotation: 6,
        hitRadius: 34,
        phase: 2,
        coverPropId: 'cover-market-crate',
        layer: 'under-cover',
      },
      {
        id: 'rubber-duckling',
        name: 'Yellow Rubber Duckling',
        clue: 'Stowed beneath the mooring stern cover inside the wooden rowing boat.',
        x: 458,
        y: 954,
        scale: 0.94,
        rotation: -5,
        hitRadius: 34,
        phase: 2,
        coverPropId: 'cover-boat-stern',
        layer: 'under-cover',
      },
    ],
    coverProps: [
      {
        id: 'cover-leaf-heap',
        name: 'Raked Leaf Heap',
        actionHint: 'Tap to scatter the leaves',
        x: 774,
        y: 628,
        hitRadius: 48,
        revealsItemId: 'golden-acorn',
        soundType: 'leaves',
      },
      {
        id: 'cover-market-crate',
        name: 'Market Crate Bundle',
        actionHint: 'Tap to open the crate bundle',
        x: 518,
        y: 486,
        hitRadius: 46,
        revealsItemId: 'pocket-compass',
        soundType: 'wicker',
      },
      {
        id: 'cover-boat-stern',
        name: 'Boat Mooring Stern',
        actionHint: 'Tap to shift the mooring stern cover',
        x: 458,
        y: 954,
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
      // Phase 1: 12 Direct-Tap Items (V3 Catalogue)
      {
        id: 'wiz-compass',
        name: 'Brass Pocket Compass',
        clue: 'A gleaming brass pocket compass resting on a wooden side table near the hearth.',
        x: 786,
        y: 806,
        scale: 0.88,
        rotation: -6,
        hitRadius: 32,
        phase: 1,
        layer: 'courtyard',
      },
      {
        id: 'teal-potion-vial',
        name: 'Teal Potion Vial',
        clue: 'A stoppered lakeside-slate glass bottle shimmering on an apothecary shelf.',
        x: 1474,
        y: 604,
        scale: 0.94,
        rotation: 4,
        hitRadius: 32,
        phase: 1,
        layer: 'midground',
      },
      {
        id: 'feather-quill',
        name: 'Feather Quill & Inkwell',
        clue: 'A cream feather plume poised beside parchment sheets on the central study table.',
        x: 1126,
        y: 912,
        scale: 0.94,
        rotation: -5,
        hitRadius: 32,
        phase: 1,
        layer: 'courtyard',
      },
      {
        id: 'golden-hourglass',
        name: 'Golden Hourglass',
        clue: 'A warm brass sand timer standing on a tall oak bookshelf ledge.',
        x: 468,
        y: 416,
        scale: 0.92,
        rotation: 0,
        hitRadius: 32,
        phase: 1,
        layer: 'midground',
      },
      {
        id: 'pointed-beanie',
        name: 'Pointed Knit Beanie',
        clue: 'A cosy knitted pointed wizard beanie draped over the hearthside armchair.',
        x: 682,
        y: 716,
        scale: 0.96,
        rotation: 12,
        hitRadius: 34,
        phase: 1,
        layer: 'courtyard',
      },
      {
        id: 'brass-key',
        name: 'Antique Brass Key',
        clue: 'An ornate antique skeleton key resting beside the wooden hearth chest.',
        x: 432,
        y: 1084,
        scale: 0.92,
        rotation: 24,
        hitRadius: 32,
        phase: 1,
        layer: 'foreground',
      },
      {
        id: 'crescent-charm',
        name: 'Crescent Moon Charm',
        clue: 'A small golden crescent pendant gleaming on the candlelit study desk.',
        x: 1266,
        y: 954,
        scale: 0.9,
        rotation: 8,
        hitRadius: 32,
        phase: 1,
        layer: 'courtyard',
      },
      {
        id: 'mortar-pestle',
        name: 'Herb Mortar & Pestle',
        clue: 'A stoneware grinding mortar brimming with herbs on the apothecary counter.',
        x: 1336,
        y: 726,
        scale: 0.96,
        rotation: 0,
        hitRadius: 34,
        phase: 1,
        layer: 'courtyard',
      },
      {
        id: 'star-scroll',
        name: 'Rolled Star Chart',
        clue: 'A tied parchment star chart scroll resting near the window reading nook.',
        x: 924,
        y: 654,
        scale: 0.96,
        rotation: -10,
        hitRadius: 34,
        phase: 1,
        layer: 'midground',
      },
      {
        id: 'mini-lantern',
        name: 'Warm Brass Lantern',
        clue: 'A warm candlelit brass lantern hanging beside the wooden staircase post.',
        x: 1188,
        y: 576,
        scale: 0.94,
        rotation: 2,
        hitRadius: 34,
        phase: 1,
        layer: 'midground',
      },
      {
        id: 'monocle-eyeglass',
        name: 'Round Eyeglass / Monocle',
        clue: 'A brass-rimmed reading monocle resting atop an open tome on the study table.',
        x: 1026,
        y: 862,
        scale: 0.9,
        rotation: 10,
        hitRadius: 32,
        phase: 1,
        layer: 'courtyard',
      },
      {
        id: 'cat-figurine',
        name: 'Curled Familiar Cat',
        clue: 'A sleepy ginger familiar cat curled peacefully on the warm hearth rug.',
        x: 472,
        y: 896,
        scale: 1.38,
        rotation: 0,
        hitRadius: 46,
        phase: 1,
        keepInSceneWhenFound: true,
        layer: 'foreground',
      },

      // Phase 2: +3 Interactive Cover Prop Secrets (V3 Catalogue)
      {
        id: 'starlight-crystal',
        name: 'Starlight Crystal',
        clue: 'Nestled inside a brass-bound wooden trunk at the edge of the hearth rug.',
        x: 332,
        y: 1094,
        scale: 0.98,
        rotation: -4,
        hitRadius: 34,
        phase: 2,
        coverPropId: 'cover-trunk-lid',
        layer: 'under-cover',
      },
      {
        id: 'tiny-brass-bell',
        name: 'Tiny Brass Bell',
        clue: 'Tucked quietly behind a hanging dried herb bundle suspended from the rafters.',
        x: 744,
        y: 196,
        scale: 0.92,
        rotation: 6,
        hitRadius: 34,
        phase: 2,
        coverPropId: 'cover-herb-bundle',
        layer: 'under-cover',
      },
      {
        id: 'glow-vial',
        name: 'Glow Vial',
        clue: 'Concealed beneath a teetering stack of leather-bound spellbooks by the study table.',
        x: 1138,
        y: 1084,
        scale: 0.96,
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
        x: 332,
        y: 1102,
        hitRadius: 54,
        revealsItemId: 'starlight-crystal',
        soundType: 'trunk',
      },
      {
        id: 'cover-herb-bundle',
        name: 'Hanging Dried Herb Bundle',
        actionHint: 'Tap to swing the herb bundle aside',
        x: 744,
        y: 190,
        hitRadius: 50,
        revealsItemId: 'tiny-brass-bell',
        soundType: 'herbs',
      },
      {
        id: 'cover-spellbook-stack',
        name: 'Stack of Spellbooks',
        actionHint: 'Tap to slide the spellbooks apart',
        x: 1138,
        y: 1084,
        hitRadius: 50,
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
