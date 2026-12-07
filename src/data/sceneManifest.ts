export type SceneId = 'riverside' | 'wizarding_room';
export type DifficultyLevel = 'easy' | 'medium' | 'hard';
export type ProgressKey = `${SceneId}:${DifficultyLevel}`;

export interface DifficultyConfig {
  id: DifficultyLevel;
  levelNumber: 1 | 2 | 3;
  roman: 'I' | 'II' | 'III';
  label: string;
  shortSubtitle: string;
  description: string;
  usesCovers: boolean;
  silhouetteTiles: boolean;
  hintStyle: 'pinpoint' | 'zone';
}

export const DIFFICULTY_ORDER: DifficultyLevel[] = ['easy', 'medium', 'hard'];

export const DIFFICULTY_META: Record<DifficultyLevel, DifficultyConfig> = {
  easy: {
    id: 'easy',
    levelNumber: 1,
    roman: 'I',
    label: 'Cozy',
    shortSubtitle: '8 Items',
    description: '8 focal treasures in plain sight · Full-color tiles · Pinpoint hints',
    usesCovers: false,
    silhouetteTiles: false,
    hintStyle: 'pinpoint',
  },
  medium: {
    id: 'medium',
    levelNumber: 2,
    roman: 'II',
    label: 'Explorer',
    shortSubtitle: '12 · Covers',
    description: '12 treasures incl. 3 interactive covers · Full-color tiles · Pinpoint hints',
    usesCovers: true,
    silhouetteTiles: false,
    hintStyle: 'pinpoint',
  },
  hard: {
    id: 'hard',
    levelNumber: 3,
    roman: 'III',
    label: 'Master',
    shortSubtitle: '15 · Ink',
    description: 'All 15 treasures · Ink silhouette tiles · Warm search-zone hints',
    usesCovers: true,
    silhouetteTiles: true,
    hintStyle: 'zone',
  },
};

export type ItemId =
  // Autumn Riverside — 15-Item Tiered Catalogue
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
  // Wizarding Common Room & Apothecary — 15-Item Tiered Catalogue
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
  // Autumn Riverside Interactive Cover Props
  | 'cover-leaf-heap'
  | 'cover-market-crate'
  | 'cover-boat-stern'
  // Wizarding Common Room Interactive Cover Props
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
  /** 1 = Easy (8 items), 2 = Medium (+4 items incl. 3 cover secrets), 3 = Hard (+3 subtle items = 15 total) */
  tier: 1 | 2 | 3;
  coverPropId?: CoverPropId;
  /** True when the object is already painted directly inside the high-res diorama illustration */
  embeddedInArtwork?: boolean;
  layer: 'midground' | 'courtyard' | 'water' | 'foreground' | 'under-cover';
}

export interface CoverPropDef {
  id: CoverPropId;
  name: string;
  actionHint: string;
  x: number;
  y: number;
  scale: number;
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
  imageUrl: string;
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
    imageUrl: '/assets/aistudio/1796547132459_15a16cc9.jpg',
    worldWidth: 1792,
    worldHeight: 2400,
    defaultFocus: { x: 896, y: 1280 },
    items: [
      // Tier 1 (Easy — 8 focal treasures in plain sight)
      {
        id: 'acorn-sign',
        name: 'Acorn Sign Emblem',
        clue: 'A carved wooden acorn plaque hanging beside The Cozy Nook café wall.',
        x: 1007,
        y: 1070,
        scale: 1,
        rotation: 0,
        hitRadius: 56,
        tier: 1,
        embeddedInArtwork: true,
        layer: 'courtyard',
      },
      {
        id: 'rowing-oar',
        name: 'Wooden Rowing Oar',
        clue: 'A carved timber oar resting over the side of the wooden rowing boat.',
        x: 573,
        y: 1954,
        scale: 1,
        rotation: 0,
        hitRadius: 72,
        tier: 1,
        embeddedInArtwork: true,
        layer: 'water',
      },
      {
        id: 'pumpkin-boat',
        name: 'Carved Pumpkin Boat',
        clue: 'A smiling carved autumn pumpkin nestled inside a small floating boat.',
        x: 1057,
        y: 2050,
        scale: 1,
        rotation: 0,
        hitRadius: 105,
        tier: 1,
        embeddedInArtwork: true,
        layer: 'water',
      },
      {
        id: 'garden-rake',
        name: 'Garden Rake',
        clue: 'A wooden autumn rake held by a villager tending leaves near the upper path.',
        x: 400,
        y: 1013,
        scale: 1,
        rotation: 0,
        hitRadius: 64,
        tier: 1,
        embeddedInArtwork: true,
        layer: 'midground',
      },
      {
        id: 'toadstool-cluster',
        name: 'Cluster of Toadstools',
        clue: 'A cosy trio of spotted terracotta mushrooms in the lower-left riverbank grass.',
        x: 190,
        y: 2203,
        scale: 1,
        rotation: 0,
        hitRadius: 84,
        tier: 1,
        embeddedInArtwork: true,
        layer: 'foreground',
      },
      {
        id: 'harvest-pumpkin',
        name: 'Large Harvest Pumpkin',
        clue: 'A plump orange harvest pumpkin resting near the left riverbank autumn trees.',
        x: 337,
        y: 1186,
        scale: 1,
        rotation: 0,
        hitRadius: 60,
        tier: 1,
        embeddedInArtwork: true,
        layer: 'midground',
      },
      {
        id: 'cafe-teacup',
        name: 'Café Teacup',
        clue: 'A steaming cream ceramic mug shared by the seated bears outside The Cozy Nook.',
        x: 1095,
        y: 1356,
        scale: 1,
        rotation: 0,
        hitRadius: 56,
        tier: 1,
        embeddedInArtwork: true,
        layer: 'courtyard',
      },
      {
        id: 'market-awning',
        name: 'Folded Market Awning',
        clue: 'A scalloped golden awning shading the village riverside market stall.',
        x: 749,
        y: 710,
        scale: 1,
        rotation: 0,
        hitRadius: 76,
        tier: 1,
        embeddedInArtwork: true,
        layer: 'midground',
      },

      // Tier 2 (Medium — +4 items: 1 weathered landmark + 3 interactive cover secrets)
      {
        id: 'jetty-post',
        name: 'Jetty Post',
        clue: 'A sturdy weathered timber dock post beside the friends on the upper jetty.',
        x: 391,
        y: 1382,
        scale: 1,
        rotation: 0,
        hitRadius: 58,
        tier: 2,
        embeddedInArtwork: true,
        layer: 'midground',
      },
      {
        id: 'golden-acorn',
        name: 'Golden Acorn Charm',
        clue: 'Tucked beneath a rustling raked heap of autumn leaves in front of The Cozy Nook.',
        x: 864,
        y: 1248,
        scale: 1.38,
        rotation: -6,
        hitRadius: 56,
        tier: 2,
        coverPropId: 'cover-leaf-heap',
        layer: 'under-cover',
      },
      {
        id: 'pocket-compass',
        name: 'Brass Pocket Compass',
        clue: 'Hidden snugly inside a wooden market crate bundle along the village lane.',
        x: 642,
        y: 846,
        scale: 1.32,
        rotation: 6,
        hitRadius: 56,
        tier: 2,
        coverPropId: 'cover-market-crate',
        layer: 'under-cover',
      },
      {
        id: 'rubber-duckling',
        name: 'Yellow Rubber Duckling',
        clue: 'Stowed beneath the mooring stern cover inside the wooden rowing boat.',
        x: 488,
        y: 1790,
        scale: 1.35,
        rotation: -5,
        hitRadius: 56,
        tier: 2,
        coverPropId: 'cover-boat-stern',
        layer: 'under-cover',
      },

      // Tier 3 (Hard — +3 subtle blended landmarks = 15 total + ink silhouettes)
      {
        id: 'cyclist-basket',
        name: 'Cyclist Basket',
        clue: 'A woven wicker basket mounted behind the seat of the towpath bicycle.',
        x: 1394,
        y: 1519,
        scale: 1,
        rotation: 0,
        hitRadius: 56,
        tier: 3,
        embeddedInArtwork: true,
        layer: 'foreground',
      },
      {
        id: 'chimney-smoke',
        name: 'Chimney Smoke Puff',
        clue: 'A gentle curling puff of woodsmoke rising from a half-timbered cottage chimney.',
        x: 315,
        y: 336,
        scale: 1,
        rotation: 0,
        hitRadius: 70,
        tier: 3,
        embeddedInArtwork: true,
        layer: 'midground',
      },
      {
        id: 'stepping-stone',
        name: 'Stepping Stone',
        clue: 'A smooth rounded river stone nestled along the grassy shoreline edge.',
        x: 552,
        y: 1579,
        scale: 1,
        rotation: 0,
        hitRadius: 58,
        tier: 3,
        embeddedInArtwork: true,
        layer: 'midground',
      },
    ],
    coverProps: [
      {
        id: 'cover-leaf-heap',
        name: 'Raked Leaf Heap',
        actionHint: 'Tap to scatter the leaves',
        x: 864,
        y: 1248,
        scale: 1.5,
        hitRadius: 74,
        revealsItemId: 'golden-acorn',
        soundType: 'leaves',
      },
      {
        id: 'cover-market-crate',
        name: 'Market Crate Bundle',
        actionHint: 'Tap to open the crate bundle',
        x: 642,
        y: 850,
        scale: 1.38,
        hitRadius: 70,
        revealsItemId: 'pocket-compass',
        soundType: 'wicker',
      },
      {
        id: 'cover-boat-stern',
        name: 'Boat Mooring Stern',
        actionHint: 'Tap to shift the mooring stern cover',
        x: 488,
        y: 1790,
        scale: 1.48,
        hitRadius: 74,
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
    imageUrl: '/assets/aistudio/1796547149679_610f1b85.jpg',
    worldWidth: 1792,
    worldHeight: 2400,
    defaultFocus: { x: 896, y: 1320 },
    items: [
      // Tier 1 (Easy — 8 focal treasures in plain sight)
      {
        id: 'cat-figurine',
        name: 'Curled Familiar Cat',
        clue: 'A sleepy ginger familiar cat curled peacefully on the warm hearth rug.',
        x: 516,
        y: 1790,
        scale: 1,
        rotation: 0,
        hitRadius: 72,
        tier: 1,
        embeddedInArtwork: true,
        layer: 'foreground',
      },
      {
        id: 'mini-lantern',
        name: 'Warm Brass Lantern',
        clue: 'A warm candlelit brass lantern hanging beside the wooden staircase post.',
        x: 1355,
        y: 1109,
        scale: 1,
        rotation: 0,
        hitRadius: 62,
        tier: 1,
        embeddedInArtwork: true,
        layer: 'midground',
      },
      {
        id: 'teal-potion-vial',
        name: 'Teal Potion Vial',
        clue: 'A stoppered lakeside-slate glass bottle shimmering on the apothecary shelf behind the wizard.',
        x: 1628,
        y: 1272,
        scale: 1.22,
        rotation: 3,
        hitRadius: 56,
        tier: 1,
        layer: 'midground',
      },
      {
        id: 'feather-quill',
        name: 'Feather Quill & Inkwell',
        clue: 'A cream feather plume poised beside the inkwells on the central study table.',
        x: 1260,
        y: 1798,
        scale: 1.24,
        rotation: -5,
        hitRadius: 58,
        tier: 1,
        layer: 'courtyard',
      },
      {
        id: 'golden-hourglass',
        name: 'Golden Hourglass',
        clue: 'A warm brass sand timer standing on a tall oak bookshelf ledge.',
        x: 495,
        y: 868,
        scale: 1.18,
        rotation: 0,
        hitRadius: 56,
        tier: 1,
        layer: 'midground',
      },
      {
        id: 'pointed-beanie',
        name: 'Pointed Knit Beanie',
        clue: 'A cosy knitted pointed wizard beanie draped over the reading bear’s armchair.',
        x: 878,
        y: 1435,
        scale: 1.22,
        rotation: 12,
        hitRadius: 58,
        tier: 1,
        layer: 'courtyard',
      },
      {
        id: 'mortar-pestle',
        name: 'Herb Mortar & Pestle',
        clue: 'A stoneware grinding mortar brimming with herbs on the oak apothecary counter.',
        x: 1523,
        y: 1416,
        scale: 1.22,
        rotation: 0,
        hitRadius: 58,
        tier: 1,
        layer: 'courtyard',
      },
      {
        id: 'star-scroll',
        name: 'Rolled Star Chart',
        clue: 'A tied parchment star chart scroll resting on the wooden staircase near the window.',
        x: 1122,
        y: 1396,
        scale: 1.24,
        rotation: -8,
        hitRadius: 58,
        tier: 1,
        layer: 'midground',
      },

      // Tier 2 (Medium — +4 items: 1 tucked keepsake + 3 interactive cover secrets)
      {
        id: 'wiz-compass',
        name: 'Brass Pocket Compass',
        clue: 'A gleaming brass pocket compass resting on the wooden side table near the reading bear.',
        x: 928,
        y: 1626,
        scale: 1.14,
        rotation: -6,
        hitRadius: 56,
        tier: 2,
        layer: 'courtyard',
      },
      {
        id: 'starlight-crystal',
        name: 'Starlight Crystal',
        clue: 'Nestled inside the brass-bound wooden steamer trunk in the lower-left foreground.',
        x: 440,
        y: 2258,
        scale: 1.38,
        rotation: -4,
        hitRadius: 58,
        tier: 2,
        coverPropId: 'cover-trunk-lid',
        layer: 'under-cover',
      },
      {
        id: 'tiny-brass-bell',
        name: 'Tiny Brass Bell',
        clue: 'Tucked quietly behind a hanging dried herb bundle suspended from the timber rafters.',
        x: 860,
        y: 356,
        scale: 1.32,
        rotation: 6,
        hitRadius: 58,
        tier: 2,
        coverPropId: 'cover-herb-bundle',
        layer: 'under-cover',
      },
      {
        id: 'glow-vial',
        name: 'Glow Vial',
        clue: 'Concealed beneath the tall stack of leather-bound spellbooks by the study table.',
        x: 1300,
        y: 2140,
        scale: 1.36,
        rotation: -5,
        hitRadius: 58,
        tier: 2,
        coverPropId: 'cover-spellbook-stack',
        layer: 'under-cover',
      },

      // Tier 3 (Hard — +3 small delicate keepsakes = 15 total + ink silhouettes)
      {
        id: 'brass-key',
        name: 'Antique Brass Key',
        clue: 'An ornate antique skeleton key resting on the floorboards beside the wooden trunk.',
        x: 738,
        y: 2196,
        scale: 1.18,
        rotation: 22,
        hitRadius: 56,
        tier: 3,
        layer: 'foreground',
      },
      {
        id: 'crescent-charm',
        name: 'Crescent Moon Charm',
        clue: 'A small golden crescent pendant gleaming on the candlelit study desk.',
        x: 1358,
        y: 1910,
        scale: 1.14,
        rotation: 8,
        hitRadius: 54,
        tier: 3,
        layer: 'courtyard',
      },
      {
        id: 'monocle-eyeglass',
        name: 'Round Eyeglass / Monocle',
        clue: 'A brass-rimmed reading monocle resting atop parchment on the study table.',
        x: 1174,
        y: 1780,
        scale: 1.12,
        rotation: 10,
        hitRadius: 54,
        tier: 3,
        layer: 'courtyard',
      },
    ],
    coverProps: [
      {
        id: 'cover-trunk-lid',
        name: 'Wooden Trunk Lid',
        actionHint: 'Tap to flip open the trunk',
        x: 440,
        y: 2268,
        scale: 1.55,
        hitRadius: 82,
        revealsItemId: 'starlight-crystal',
        soundType: 'trunk',
      },
      {
        id: 'cover-herb-bundle',
        name: 'Hanging Dried Herb Bundle',
        actionHint: 'Tap to swing the herb bundle aside',
        x: 860,
        y: 348,
        scale: 1.48,
        hitRadius: 74,
        revealsItemId: 'tiny-brass-bell',
        soundType: 'herbs',
      },
      {
        id: 'cover-spellbook-stack',
        name: 'Stack of Spellbooks',
        actionHint: 'Tap to slide the spellbooks apart',
        x: 1300,
        y: 2140,
        scale: 1.48,
        hitRadius: 76,
        revealsItemId: 'glow-vial',
        soundType: 'books',
      },
    ],
  },
};

export function getItemsForScene(
  sceneId: SceneId,
  difficulty: DifficultyLevel
): HiddenItemDef[] {
  const maxTier = DIFFICULTY_META[difficulty].levelNumber;
  return SCENES_MANIFEST[sceneId].items.filter((item) => item.tier <= maxTier);
}

export function getProgressKey(sceneId: SceneId, difficulty: DifficultyLevel): ProgressKey {
  return `${sceneId}:${difficulty}`;
}

export function getNextDifficulty(difficulty: DifficultyLevel): DifficultyLevel | null {
  if (difficulty === 'easy') return 'medium';
  if (difficulty === 'medium') return 'hard';
  return null;
}

export function getOtherSceneId(sceneId: SceneId): SceneId {
  return sceneId === 'riverside' ? 'wizarding_room' : 'riverside';
}
