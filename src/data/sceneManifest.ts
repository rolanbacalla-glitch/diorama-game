export type SceneId = 'riverside' | 'wizarding_room' | 'fun_fair' | 'street_market';
export const SCENE_ORDER: SceneId[] = ['riverside', 'wizarding_room', 'fun_fair', 'street_market'];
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
  | 'glow-vial'
  // Autumn Fun Fair — 15-Item Tiered Catalogue
  | 'ticket-sign'
  | 'carousel-horse'
  | 'caramel-apple'
  | 'popcorn-bucket'
  | 'ring-toss-bottle'
  | 'balloon-cluster'
  | 'ferris-gondola'
  | 'jack-o-lantern'
  | 'pinwheel-toy'
  | 'fair-prize-bear'
  | 'golden-ticket'
  | 'brass-bell'
  | 'candy-floss'
  | 'brass-megaphone'
  | 'star-bunting'
  // Autumn Street Market — 15-Item Tiered Catalogue
  | 'bakery-baguettes'
  | 'street-clock'
  | 'market-bicycle'
  | 'brass-scale'
  | 'cheese-wheel'
  | 'sleeping-tabby'
  | 'books-teapot'
  | 'copper-kettle'
  | 'lavender-sprig'
  | 'golden-pretzel'
  | 'honey-dipper'
  | 'coin-pouch'
  | 'sunflower-brooch'
  | 'cinnamon-bundle'
  | 'feather-bookmark'
  // Universal Roaming Keepsakes & Playful Critters (shuffle spots every round!)
  | 'roam-hedgehog'
  | 'roam-squirrel'
  | 'roam-ladybug'
  | 'roam-robin'
  | 'roam-pocket-watch'
  | 'roam-paper-boat';

export type CoverPropId =
  // Autumn Riverside Interactive Cover Props
  | 'cover-leaf-heap'
  | 'cover-market-crate'
  | 'cover-boat-stern'
  // Wizarding Common Room Interactive Cover Props
  | 'cover-trunk-lid'
  | 'cover-herb-bundle'
  | 'cover-spellbook-stack'
  // Autumn Fun Fair Interactive Cover Props
  | 'cover-prize-tent'
  | 'cover-ring-barrel'
  | 'cover-hay-bundle'
  // Autumn Street Market Interactive Cover Props
  | 'cover-bread-cloth'
  | 'cover-wicker-lid'
  | 'cover-market-parcel';

export type CoverSoundType = 'leaves' | 'wicker' | 'tarp' | 'trunk' | 'herbs' | 'books' | 'curtain';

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
    imageUrl: '/assets/aistudio/riverside_sharp.webp',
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
    imageUrl: '/assets/aistudio/wizarding_room_sharp.webp',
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

  fun_fair: {
    id: 'fun_fair',
    title: 'Autumn Fun Fair',
    shortTitle: 'Fun Fair',
    subtitle: 'Midway & Carousel',
    postcardTag: 'Fairground Souvenir',
    completionHeading: 'Midway Magic Found!',
    completionBody:
      'String lights twinkle warmly above the carousel while the scent of caramel apples and toasted popcorn drifts across the autumn fairgrounds.',
    imageUrl: '/assets/aistudio/fun_fair_sharp.webp?v=2',
    worldWidth: 1792,
    worldHeight: 2400,
    defaultFocus: { x: 896, y: 1260 },
    items: [
      // Tier 1 (Easy — 8 focal treasures in plain sight)
      {
        id: 'ticket-sign',
        name: 'Ticket Booth Sign',
        clue: 'A carved wooden TICKET sign above the cozy fairground entry booth.',
        x: 665,
        y: 1085,
        scale: 1,
        rotation: 0,
        hitRadius: 72,
        tier: 1,
        embeddedInArtwork: true,
        layer: 'midground',
      },
      {
        id: 'carousel-horse',
        name: 'Painted Carousel Horse',
        clue: 'A galloping wooden steed poised beneath the striped merry-go-round canopy.',
        x: 1260,
        y: 1065,
        scale: 1,
        rotation: 0,
        hitRadius: 72,
        tier: 1,
        embeddedInArtwork: true,
        layer: 'midground',
      },
      {
        id: 'caramel-apple',
        name: 'Glazed Caramel Apple',
        clue: 'A glossy candied autumn apple resting on the striped snack cart counter.',
        x: 1455,
        y: 1835,
        scale: 1,
        rotation: 0,
        hitRadius: 62,
        tier: 1,
        embeddedInArtwork: true,
        layer: 'foreground',
      },
      {
        id: 'popcorn-bucket',
        name: 'Overflowing Popcorn Tub',
        clue: 'A striped fairground tub brimming with warm popcorn on the right snack cart.',
        x: 1625,
        y: 1810,
        scale: 1,
        rotation: 0,
        hitRadius: 66,
        tier: 1,
        embeddedInArtwork: true,
        layer: 'foreground',
      },
      {
        id: 'ring-toss-bottle',
        name: 'Ring Toss Bottles',
        clue: 'A tidy row of glass game bottles lined up inside the Ring Toss stall.',
        x: 1195,
        y: 1515,
        scale: 1,
        rotation: 0,
        hitRadius: 74,
        tier: 1,
        embeddedInArtwork: true,
        layer: 'courtyard',
      },
      {
        id: 'balloon-cluster',
        name: 'Fairground Balloons',
        clue: 'A cheerful bundle of slate-teal, ochre, and amber balloons tied to a rolling cart.',
        x: 1125,
        y: 1945,
        scale: 1,
        rotation: 0,
        hitRadius: 88,
        tier: 1,
        embeddedInArtwork: true,
        layer: 'foreground',
      },
      {
        id: 'ferris-gondola',
        name: 'Ferris Wheel Gondola',
        clue: 'The lowest swinging passenger basket beneath the vintage timber Ferris wheel.',
        x: 515,
        y: 915,
        scale: 1,
        rotation: 0,
        hitRadius: 72,
        tier: 1,
        embeddedInArtwork: true,
        layer: 'midground',
      },
      {
        id: 'jack-o-lantern',
        name: 'Carved Midway Pumpkin',
        clue: 'A grinning carved jack-o’-lantern resting by the grassy meadow below the Ferris wheel.',
        x: 815,
        y: 865,
        scale: 1,
        rotation: 0,
        hitRadius: 62,
        tier: 1,
        embeddedInArtwork: true,
        layer: 'midground',
      },

      // Tier 2 (Medium — +4 items: 1 tucked keepsake + 3 interactive cover secrets)
      {
        id: 'pinwheel-toy',
        name: 'Autumn Pinwheel',
        clue: 'A striped paper windmill pinwheel tucked atop the left-side golden hay bales.',
        x: 215,
        y: 1412,
        scale: 1.24,
        rotation: -8,
        hitRadius: 58,
        tier: 2,
        layer: 'midground',
      },
      {
        id: 'fair-prize-bear',
        name: 'Plush Teddy Bear Prize',
        clue: 'Tucked snugly behind the striped canvas curtain of the carnival prize tent.',
        x: 310,
        y: 1265,
        scale: 1.38,
        rotation: -4,
        hitRadius: 58,
        tier: 2,
        coverPropId: 'cover-prize-tent',
        layer: 'under-cover',
      },
      {
        id: 'golden-ticket',
        name: 'Golden Fairground Ticket',
        clue: 'Resting inside the lidded wooden apple barrel beside the Ring Toss booth.',
        x: 975,
        y: 1545,
        scale: 1.32,
        rotation: 8,
        hitRadius: 58,
        tier: 2,
        coverPropId: 'cover-ring-barrel',
        layer: 'under-cover',
      },
      {
        id: 'brass-bell',
        name: 'Brass Fairground Bell',
        clue: 'Buried gently inside a loose mound of straw on the lower-left hay bale.',
        x: 515,
        y: 2245,
        scale: 1.34,
        rotation: -6,
        hitRadius: 58,
        tier: 2,
        coverPropId: 'cover-hay-bundle',
        layer: 'under-cover',
      },

      // Tier 3 (Hard — +3 small subtle keepsakes = 15 total + ink silhouettes)
      {
        id: 'candy-floss',
        name: 'Spun Cotton Candy',
        clue: 'A puffy terracotta-and-cream sugar cloud cone resting beside the popcorn cart wheel.',
        x: 1662,
        y: 2040,
        scale: 1.15,
        rotation: 14,
        hitRadius: 56,
        tier: 3,
        layer: 'foreground',
      },
      {
        id: 'brass-megaphone',
        name: 'Brass Announcer Megaphone',
        clue: 'A tiny vintage brass barker’s horn resting on the wooden Ticket Booth ledge.',
        x: 668,
        y: 1212,
        scale: 1.16,
        rotation: -12,
        hitRadius: 54,
        tier: 3,
        layer: 'courtyard',
      },
      {
        id: 'star-bunting',
        name: 'Golden Star Pennant',
        clue: 'A small ochre star keepsake hung along the festive garland near the carousel.',
        x: 980,
        y: 995,
        scale: 1.18,
        rotation: 6,
        hitRadius: 56,
        tier: 3,
        layer: 'midground',
      },
    ],
    coverProps: [
      {
        id: 'cover-prize-tent',
        name: 'Striped Tent Curtain',
        actionHint: 'Tap to part the tent curtain',
        x: 310,
        y: 1265,
        scale: 1.48,
        hitRadius: 78,
        revealsItemId: 'fair-prize-bear',
        soundType: 'curtain',
      },
      {
        id: 'cover-ring-barrel',
        name: 'Wooden Barrel Lid',
        actionHint: 'Tap to lift the barrel lid',
        x: 975,
        y: 1545,
        scale: 1.36,
        hitRadius: 72,
        revealsItemId: 'golden-ticket',
        soundType: 'trunk',
      },
      {
        id: 'cover-hay-bundle',
        name: 'Loose Golden Hay Mound',
        actionHint: 'Tap to rustle the golden hay',
        x: 515,
        y: 2245,
        scale: 1.46,
        hitRadius: 76,
        revealsItemId: 'brass-bell',
        soundType: 'leaves',
      },
    ],
  },

  street_market: {
    id: 'street_market',
    title: 'Autumn Street Market',
    shortTitle: 'Street Market',
    subtitle: 'Cobblestone Lane',
    postcardTag: 'Market Lane Keepsake',
    completionHeading: 'Market Treasures Found!',
    completionBody:
      'Warm cinnamon cider steams by the cobblestones while fresh loaves, wildflowers, and artisan honey fill the golden autumn lane.',
    imageUrl: '/assets/aistudio/street_market_sharp.webp',
    worldWidth: 1792,
    worldHeight: 2400,
    defaultFocus: { x: 896, y: 1260 },
    items: [
      // Tier 1 (Easy — 8 focal treasures in plain sight)
      {
        id: 'bakery-baguettes',
        name: 'Golden Baguettes',
        clue: 'Three crusty golden loaves standing tall in the left Bakery display tray.',
        x: 310,
        y: 845,
        scale: 1,
        rotation: 0,
        hitRadius: 70,
        tier: 1,
        embeddedInArtwork: true,
        layer: 'midground',
      },
      {
        id: 'street-clock',
        name: 'Wrought-Iron Street Clock',
        clue: 'A vintage Roman-numeral street clock standing beside the flower stall.',
        x: 1660,
        y: 725,
        scale: 1,
        rotation: 0,
        hitRadius: 74,
        tier: 1,
        embeddedInArtwork: true,
        layer: 'midground',
      },
      {
        id: 'market-bicycle',
        name: 'Vintage Market Bicycle',
        clue: 'A chestnut bicycle with a woven bread basket parked on the cobblestone curve.',
        x: 785,
        y: 1085,
        scale: 1,
        rotation: 0,
        hitRadius: 84,
        tier: 1,
        embeddedInArtwork: true,
        layer: 'courtyard',
      },
      {
        id: 'brass-scale',
        name: 'Hanging Brass Scale',
        clue: 'A gleaming produce balance scale suspended beneath the Fresh Fruit awning.',
        x: 482,
        y: 1320,
        scale: 1,
        rotation: 0,
        hitRadius: 62,
        tier: 1,
        embeddedInArtwork: true,
        layer: 'courtyard',
      },
      {
        id: 'cheese-wheel',
        name: 'Artisan Cheese Wheel',
        clue: 'A sliced golden wheel of cheese resting on parchment at the Honey & Cheese stall.',
        x: 1495,
        y: 1505,
        scale: 1,
        rotation: 0,
        hitRadius: 68,
        tier: 1,
        embeddedInArtwork: true,
        layer: 'courtyard',
      },
      {
        id: 'sleeping-tabby',
        name: 'Napping Tabby Cat',
        clue: 'A cozy striped ginger cat curled up asleep beside the Honey & Cheese stall.',
        x: 1278,
        y: 1655,
        scale: 1,
        rotation: 0,
        hitRadius: 70,
        tier: 1,
        embeddedInArtwork: true,
        layer: 'courtyard',
      },
      {
        id: 'books-teapot',
        name: 'Ceramic Story Teapot',
        clue: 'A cream porcelain teapot perched beside an open book on the Books stall counter.',
        x: 525,
        y: 2010,
        scale: 1,
        rotation: 0,
        hitRadius: 62,
        tier: 1,
        embeddedInArtwork: true,
        layer: 'foreground',
      },
      {
        id: 'copper-kettle',
        name: 'Steaming Copper Kettle',
        clue: 'A burnished copper cider kettle puffing warm steam atop the Hot Cider cart.',
        x: 1425,
        y: 1995,
        scale: 1,
        rotation: 0,
        hitRadius: 68,
        tier: 1,
        embeddedInArtwork: true,
        layer: 'foreground',
      },

      // Tier 2 (Medium — +4 items: 1 tucked keepsake + 3 interactive cover secrets)
      {
        id: 'lavender-sprig',
        name: 'Tied Lavender Bundle',
        clue: 'A fragrant sprig of dried purple lavender resting on the cobblestones near the flower pots.',
        x: 1350,
        y: 1055,
        scale: 1.2,
        rotation: -18,
        hitRadius: 58,
        tier: 2,
        layer: 'courtyard',
      },
      {
        id: 'golden-pretzel',
        name: 'Warm Bakery Pretzel',
        clue: 'Tucked snugly beneath a checkered linen bread cloth beside the Bakery counter.',
        x: 565,
        y: 995,
        scale: 1.32,
        rotation: -6,
        hitRadius: 58,
        tier: 2,
        coverPropId: 'cover-bread-cloth',
        layer: 'under-cover',
      },
      {
        id: 'honey-dipper',
        name: 'Wooden Honey Dipper',
        clue: 'Hidden inside a lidded wicker market basket beside the Honey & Cheese stall.',
        x: 1635,
        y: 1665,
        scale: 1.34,
        rotation: 12,
        hitRadius: 58,
        tier: 2,
        coverPropId: 'cover-wicker-lid',
        layer: 'under-cover',
      },
      {
        id: 'coin-pouch',
        name: 'Market Coin Pouch',
        clue: 'Wrapped inside a twine-tied parcel resting on the cobblestones near the Books stall.',
        x: 685,
        y: 2215,
        scale: 1.32,
        rotation: -8,
        hitRadius: 58,
        tier: 2,
        coverPropId: 'cover-market-parcel',
        layer: 'under-cover',
      },

      // Tier 3 (Hard — +3 small subtle keepsakes = 15 total + ink silhouettes)
      {
        id: 'sunflower-brooch',
        name: 'Golden Sunflower Brooch',
        clue: 'A small enamel sunflower pin nestled along the wooden bench of the flower stall.',
        x: 1388,
        y: 938,
        scale: 1.08,
        rotation: 14,
        hitRadius: 54,
        tier: 3,
        layer: 'midground',
      },
      {
        id: 'cinnamon-bundle',
        name: 'Spiced Cinnamon Sticks',
        clue: 'A tiny bundle of rolled cinnamon sticks tied with twine near the Hot Cider cart wheel.',
        x: 1300,
        y: 2275,
        scale: 1.14,
        rotation: -16,
        hitRadius: 56,
        tier: 3,
        layer: 'foreground',
      },
      {
        id: 'feather-bookmark',
        name: 'Gilded Tassel Bookmark',
        clue: 'A slender slate-and-ochre bookmark slipped beside the lower-left book crate.',
        x: 428,
        y: 2275,
        scale: 1.14,
        rotation: 20,
        hitRadius: 56,
        tier: 3,
        layer: 'foreground',
      },
    ],
    coverProps: [
      {
        id: 'cover-bread-cloth',
        name: 'Checkered Bakery Cloth',
        actionHint: 'Tap to lift the bread cloth',
        x: 565,
        y: 995,
        scale: 1.38,
        hitRadius: 74,
        revealsItemId: 'golden-pretzel',
        soundType: 'tarp',
      },
      {
        id: 'cover-wicker-lid',
        name: 'Woven Basket Lid',
        actionHint: 'Tap to open the wicker lid',
        x: 1635,
        y: 1665,
        scale: 1.38,
        hitRadius: 74,
        revealsItemId: 'honey-dipper',
        soundType: 'wicker',
      },
      {
        id: 'cover-market-parcel',
        name: 'Twine-Tied Market Parcel',
        actionHint: 'Tap to untie the market parcel',
        x: 685,
        y: 2215,
        scale: 1.4,
        hitRadius: 74,
        revealsItemId: 'coin-pouch',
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
  const idx = SCENE_ORDER.indexOf(sceneId);
  return SCENE_ORDER[(idx + 1) % SCENE_ORDER.length];
}
