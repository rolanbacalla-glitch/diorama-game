export type SceneId =
  | 'riverside'
  | 'wizarding_room'
  | 'fun_fair'
  | 'street_market'
  | 'farm'
  | 'zoo'
  | 'restaurants'
  | 'classroom'
  | 'camp'
  | 'kitchen'
  | 'park'
  | 'football_stadium'
  | 'shop'
  | 'music_room'
  | 'shopping_centre';

export const SCENE_ORDER: SceneId[] = [
  'riverside',
  'wizarding_room',
  'fun_fair',
  'street_market',
  'farm',
  'zoo',
  'restaurants',
  'classroom',
  'camp',
  'kitchen',
  'park',
  'football_stadium',
  'shop',
  'music_room',
  'shopping_centre',
];

export type SceneIconKind =
  | 'leaf'
  | 'star'
  | 'ferris'
  | 'awning'
  | 'barn'
  | 'paw'
  | 'utensils'
  | 'book'
  | 'tent'
  | 'pot'
  | 'tree'
  | 'ball'
  | 'tag'
  | 'note'
  | 'bag';

export type DifficultyLevel = 'easy' | 'medium' | 'hard' | 'expert';
export type ProgressKey = `${SceneId}:${DifficultyLevel}`;

export interface DifficultyConfig {
  id: DifficultyLevel;
  levelNumber: 1 | 2 | 3 | 4;
  roman: 'I' | 'II' | 'III' | 'IV';
  label: string;
  shortSubtitle: string;
  description: string;
  usesCovers: boolean;
  silhouetteTiles: boolean;
  hintStyle: 'pinpoint' | 'zone' | 'wide-zone';
  camoMode?: boolean;
}

export const DIFFICULTY_ORDER: DifficultyLevel[] = ['easy', 'medium', 'hard', 'expert'];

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
  expert: {
    id: 'expert',
    levelNumber: 4,
    roman: 'IV',
    label: 'Eagle Eye',
    shortSubtitle: '25 · Camo',
    description: '25 tiny camouflaged items + lookalike clutter decoys · Ink silhouettes · Wide hints',
    usesCovers: true,
    silhouetteTiles: true,
    hintStyle: 'wide-zone',
    camoMode: true,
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
  // Autumn Homestead Farm — 15-Item Tiered Catalogue
  | 'farm-rooster-vane'
  | 'farm-windmill'
  | 'farm-tractor'
  | 'farm-sheep'
  | 'farm-cows'
  | 'farm-scarecrow'
  | 'farm-wheelbarrow'
  | 'farm-pond-boat'
  | 'farm-coop-fox'
  | 'farm-horseshoe'
  | 'farm-jam-jar'
  | 'farm-speckled-egg'
  | 'farm-brass-cowbell'
  | 'farm-watering-can'
  | 'farm-corn-cob'
  // Woodland Autumn Zoo — 15-Item Tiered Catalogue
  | 'zoo-arch'
  | 'zoo-giraffe'
  | 'zoo-train'
  | 'zoo-penguins'
  | 'zoo-monkeys'
  | 'zoo-elephants'
  | 'zoo-brown-bears'
  | 'zoo-flamingos'
  | 'zoo-souvenir-kiosk'
  | 'zoo-peanuts'
  | 'zoo-silver-fish'
  | 'zoo-binoculars'
  | 'zoo-ticket-stub'
  | 'zoo-plush-panda'
  | 'zoo-whistle'
  // Cozy Bistro Terrace Street (Restaurants) — 15-Item Tiered Catalogue
  | 'rest-pizza-oven'
  | 'rest-pizza-toss'
  | 'rest-lanterns'
  | 'rest-fountain'
  | 'rest-croissant'
  | 'rest-menu-board'
  | 'rest-gelato-cart'
  | 'rest-bicycle'
  | 'rest-tabby-cat'
  | 'rest-berry-tart'
  | 'rest-espresso-cup'
  | 'rest-ramen-bowl'
  | 'rest-pepper-mill'
  | 'rest-gelato-cone'
  | 'rest-bill-tray'
  // Storybook Schoolhouse Classroom — 15-Item Tiered Catalogue
  | 'cls-chalkboard'
  | 'cls-globe'
  | 'cls-teacher'
  | 'cls-beanbags'
  | 'cls-easel'
  | 'cls-terrarium'
  | 'cls-microscope'
  | 'cls-magnifier'
  | 'cls-red-apple'
  | 'cls-brass-compass'
  | 'cls-paint-palette'
  | 'cls-fountain-pen'
  | 'cls-set-square'
  | 'cls-chalk-box'
  | 'cls-amber-fossil'
  // Pinewood Lakeside Camp — 15-Item Tiered Catalogue
  | 'cmp-bell-tent'
  | 'cmp-lookout'
  | 'cmp-signpost'
  | 'cmp-campfire'
  | 'cmp-picnic-table'
  | 'cmp-guitar'
  | 'cmp-stone-bridge'
  | 'cmp-red-canoe'
  | 'cmp-swing'
  | 'cmp-compass'
  | 'cmp-flashlight'
  | 'cmp-marshmallow'
  | 'cmp-thermos'
  | 'cmp-pinecone-badge'
  | 'cmp-fishing-bobber'
  // Country Hearth Kitchen — 15-Item Tiered Catalogue
  | 'kit-hearth-fire'
  | 'kit-copper-rack'
  | 'kit-sink'
  | 'kit-rolling-pin'
  | 'kit-lattice-pie'
  | 'kit-whisk-bowl'
  | 'kit-teapot'
  | 'kit-muffins'
  | 'kit-bear-baker'
  | 'kit-cookie-cutters'
  | 'kit-oven-mitt'
  | 'kit-spice-jar'
  | 'kit-wooden-spoons'
  | 'kit-honey-jar'
  | 'kit-egg-timer'
  // Golden Leaf Park — 15-Item Tiered Catalogue
  | 'prk-gazebo'
  | 'prk-swings'
  | 'prk-slide'
  | 'prk-fountain'
  | 'prk-picnic'
  | 'prk-chestnut-cart'
  | 'prk-swans'
  | 'prk-footbridge'
  | 'prk-diamond-kite'
  | 'prk-sandwich-box'
  | 'prk-brass-whistle'
  | 'prk-toy-sailboat'
  | 'prk-frisbee'
  | 'prk-tennis-ball'
  | 'prk-oak-brooch'
  // Autumn Match Day Football Stadium — 15-Item Tiered Catalogue
  | 'std-scoreboard'
  | 'std-floodlight'
  | 'std-goalkeeper'
  | 'std-kickoff-ball'
  | 'std-left-goal'
  | 'std-dugout'
  | 'std-trophy'
  | 'std-pretzel-stall'
  | 'std-souvenir-stall'
  | 'std-cleat-boot'
  | 'std-referee-whistle'
  | 'std-team-scarf'
  | 'std-corner-flag'
  | 'std-golden-ticket'
  | 'std-megaphone'
  // Storybook Toy & Book Shop — 15-Item Tiered Catalogue
  | 'shp-rocking-horse'
  | 'shp-teddy-bears'
  | 'shp-wooden-train'
  | 'shp-cash-register'
  | 'shp-shopkeeper'
  | 'shp-postcard-rack'
  | 'shp-snowglobe'
  | 'shp-candy-jars'
  | 'shp-open-storybook'
  | 'shp-tin-duck'
  | 'shp-porcelain-tea'
  | 'shp-spinning-top'
  | 'shp-kaleidoscope'
  | 'shp-wax-seal'
  | 'shp-coin-purse'
  // Autumn Conservatory Music Room — 15-Item Tiered Catalogue
  | 'mus-chimes'
  | 'mus-grand-piano'
  | 'mus-owl'
  | 'mus-violin-fox'
  | 'mus-cello-bear'
  | 'mus-french-horn'
  | 'mus-gramophone'
  | 'mus-metronome'
  | 'mus-guitar'
  | 'mus-tuning-fork'
  | 'mus-brass-trumpet'
  | 'mus-violin-rosin'
  | 'mus-clarinet'
  | 'mus-hand-bell'
  | 'mus-treble-pin'
  // Grand Atrium Shopping Centre — 15-Item Tiered Catalogue
  | 'mal-skylight-banner'
  | 'mal-toybox-sign'
  | 'mal-booknook'
  | 'mal-escalator'
  | 'mal-clocktower'
  | 'mal-flower-kiosk'
  | 'mal-fountain'
  | 'mal-pastry-parlour'
  | 'mal-stroller'
  | 'mal-snowglobe-gift'
  | 'mal-dried-bouquet'
  | 'mal-macaron-box'
  | 'mal-brass-compass'
  | 'mal-gold-coin'
  | 'mal-mini-teddy'
  // Universal Roaming Keepsakes & Playful Critters (shuffle spots every round!)
  | 'roam-hedgehog'
  | 'roam-squirrel'
  | 'roam-ladybug'
  | 'roam-robin'
  | 'roam-pocket-watch'
  | 'roam-paper-boat'
  | 'roam-brass-button'
  | 'roam-tiny-key'
  | 'roam-pinecone'
  | 'roam-acorn-cap'
  | 'roam-origami-crane'
  | 'roam-beetle';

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
  | 'cover-market-parcel'
  // Autumn Homestead Farm Interactive Cover Props
  | 'cover-farm-hay'
  | 'cover-farm-crate'
  | 'cover-farm-coop'
  // Woodland Autumn Zoo Interactive Cover Props
  | 'cover-zoo-feedbag'
  | 'cover-zoo-icebox'
  | 'cover-zoo-trunk'
  // Cozy Bistro Terrace Street Interactive Cover Props
  | 'cover-rest-cloche'
  | 'cover-rest-menu'
  | 'cover-rest-basket'
  // Storybook Schoolhouse Classroom Interactive Cover Props
  | 'cover-cls-satchel'
  | 'cover-cls-paintbox'
  | 'cover-cls-bookpile'
  // Pinewood Lakeside Camp Interactive Cover Props
  | 'cover-cmp-knapsack'
  | 'cover-cmp-sleepingbag'
  | 'cover-cmp-coolbox'
  // Country Hearth Kitchen Interactive Cover Props
  | 'cover-kit-floursack'
  | 'cover-kit-teatowel'
  | 'cover-kit-pantrytin'
  // Golden Leaf Park Interactive Cover Props
  | 'cover-prk-picnic'
  | 'cover-prk-leaves'
  | 'cover-prk-boatcover'
  // Football Stadium Interactive Cover Props
  | 'cover-std-kitbag'
  | 'cover-std-towel'
  | 'cover-std-program'
  // Toy & Book Shop Interactive Cover Props
  | 'cover-shp-giftbox'
  | 'cover-shp-basket'
  | 'cover-shp-parcel'
  // Conservatory Music Room Interactive Cover Props
  | 'cover-mus-pianocloth'
  | 'cover-mus-recordcrate'
  | 'cover-mus-sheetfolder'
  // Shopping Centre Atrium Interactive Cover Props
  | 'cover-mal-bag-left'
  | 'cover-mal-florist'
  | 'cover-mal-pastrybox';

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
  locationPhrase: string;
  stageBg: string;
  themeIcon: SceneIconKind;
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
    locationPhrase: 'Hidden somewhere along the riverside',
    stageBg: '#E9C78A',
    themeIcon: 'leaf',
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
    locationPhrase: 'Hidden inside the common room & apothecary',
    stageBg: '#774829',
    themeIcon: 'star',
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
        x: 1152,
        y: 1786,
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
    locationPhrase: 'Hidden somewhere around the autumn fun fair',
    stageBg: '#E8BC73',
    themeIcon: 'ferris',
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
    locationPhrase: 'Hidden somewhere along the autumn street market',
    stageBg: '#E8BE78',
    themeIcon: 'awning',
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

  farm: {
    id: 'farm',
    title: 'Autumn Homestead Farm',
    shortTitle: 'Farm',
    subtitle: 'Barn & Apple Orchard',
    postcardTag: 'Homestead Farm Postcard',
    locationPhrase: 'Hidden somewhere around the homestead farm',
    stageBg: '#E8C072',
    themeIcon: 'barn',
    completionHeading: 'Harvest Bounty Found!',
    completionBody:
      'Golden apples are crated in the orchard while chimney smoke curls softly above the stone farmhouse.',
    imageUrl: '/assets/aistudio/farm_sharp.webp?v=2',
    worldWidth: 1792,
    worldHeight: 2400,
    defaultFocus: { x: 896, y: 1240 },
    items: [
      { id: 'farm-rooster-vane', name: 'Rooster Weathervane', clue: 'Perched atop the wooden barn cupola in the upper-left corner.', x: 405, y: 80, scale: 1, rotation: 0, hitRadius: 56, tier: 1, embeddedInArtwork: true, layer: 'midground' },
      { id: 'farm-windmill', name: 'Timber Windmill', clue: 'Spinning timber windmill standing along the hilltop path.', x: 1035, y: 215, scale: 1, rotation: 0, hitRadius: 90, tier: 1, embeddedInArtwork: true, layer: 'midground' },
      { id: 'farm-tractor', name: 'Vintage Red Tractor', clue: 'A burnt-amber tractor parked beside the golden haystacks.', x: 380, y: 900, scale: 1, rotation: 0, hitRadius: 90, tier: 1, embeddedInArtwork: true, layer: 'courtyard' },
      { id: 'farm-sheep', name: 'Flock of Woolly Sheep', clue: 'Fluffy sheep grazing inside the upper wooden pasture fence.', x: 1030, y: 970, scale: 1, rotation: 0, hitRadius: 90, tier: 1, embeddedInArtwork: true, layer: 'courtyard' },
      { id: 'farm-cows', name: 'Spotted Dairy Cows', clue: 'Two friendly patched cows resting in the lower pasture pen.', x: 1450, y: 1185, scale: 1, rotation: 0, hitRadius: 86, tier: 1, embeddedInArtwork: true, layer: 'courtyard' },
      { id: 'farm-scarecrow', name: 'Straw-Hat Scarecrow', clue: 'A plaid-shirted scarecrow watching over the pumpkin patch.', x: 990, y: 1350, scale: 1, rotation: 0, hitRadius: 76, tier: 1, embeddedInArtwork: true, layer: 'courtyard' },
      { id: 'farm-wheelbarrow', name: 'Pumpkin Wheelbarrow', clue: 'Rolled down the lane by the bundled-up bear near the pumpkins.', x: 615, y: 1730, scale: 1, rotation: 0, hitRadius: 88, tier: 1, embeddedInArtwork: true, layer: 'foreground' },
      { id: 'farm-pond-boat', name: 'Duck Pond Rowboat', clue: 'A small timber boat floating peacefully beside the pond ducks.', x: 500, y: 2080, scale: 1, rotation: 0, hitRadius: 86, tier: 1, embeddedInArtwork: true, layer: 'water' },
      { id: 'farm-coop-fox', name: 'Curious Barn Fox', clue: 'A sly orange fox peering inside the wooden chicken coop pen.', x: 475, y: 1275, scale: 1, rotation: 0, hitRadius: 68, tier: 2, embeddedInArtwork: true, layer: 'courtyard' },
      { id: 'farm-horseshoe', name: 'Lucky Brass Horseshoe', clue: 'Tucked snugly inside a tall golden haystack beside the red barn.', x: 195, y: 820, scale: 1.32, rotation: -12, hitRadius: 58, tier: 2, coverPropId: 'cover-farm-hay', layer: 'under-cover' },
      { id: 'farm-jam-jar', name: 'Spiced Apple Jam', clue: 'Packed inside a covered timber apple crate by the orchard lane.', x: 1065, y: 1855, scale: 1.32, rotation: 6, hitRadius: 58, tier: 2, coverPropId: 'cover-farm-crate', layer: 'under-cover' },
      { id: 'farm-speckled-egg', name: 'Speckled Barn Egg', clue: 'Nestled under the linen-covered egg basket outside the coop.', x: 205, y: 1410, scale: 1.32, rotation: -6, hitRadius: 58, tier: 2, coverPropId: 'cover-farm-coop', layer: 'under-cover' },
      { id: 'farm-brass-cowbell', name: 'Brass Pasture Cowbell', clue: 'A gleaming bell resting near the stone farmhouse garden steps.', x: 1445, y: 745, scale: 1.16, rotation: 10, hitRadius: 56, tier: 3, layer: 'midground' },
      { id: 'farm-watering-can', name: 'Slate Watering Can', clue: 'A slate-teal garden can beside the filled orchard apple baskets.', x: 1320, y: 1840, scale: 1.18, rotation: -10, hitRadius: 56, tier: 3, layer: 'foreground' },
      { id: 'farm-corn-cob', name: 'Golden Harvest Corn', clue: 'A husked golden ear of corn near the farmer and shovel.', x: 1370, y: 2180, scale: 1.15, rotation: 18, hitRadius: 56, tier: 3, layer: 'foreground' },
    ],
    coverProps: [
      { id: 'cover-farm-hay', name: 'Golden Haystack Mound', actionHint: 'Tap to part the hay', x: 195, y: 820, scale: 1.45, hitRadius: 76, revealsItemId: 'farm-horseshoe', soundType: 'leaves' },
      { id: 'cover-farm-crate', name: 'Orchard Harvest Crate', actionHint: 'Tap to open the crate', x: 1065, y: 1855, scale: 1.38, hitRadius: 72, revealsItemId: 'farm-jam-jar', soundType: 'wicker' },
      { id: 'cover-farm-coop', name: 'Linen-Draped Egg Basket', actionHint: 'Tap to lift the cloth', x: 205, y: 1410, scale: 1.38, hitRadius: 72, revealsItemId: 'farm-speckled-egg', soundType: 'tarp' },
    ],
  },

  zoo: {
    id: 'zoo',
    title: 'Woodland Autumn Zoo',
    shortTitle: 'Zoo',
    subtitle: 'Savanna & Penguin Cove',
    postcardTag: 'Woodland Zoo Pass',
    locationPhrase: 'Hidden somewhere inside the woodland zoo',
    stageBg: '#D9AE6C',
    themeIcon: 'paw',
    completionHeading: 'Wild Wonders Spotted!',
    completionBody:
      'Giraffes nibble golden leaves and penguins splash happily before the park gates close at dusk.',
    imageUrl: '/assets/aistudio/zoo_sharp.webp?v=2',
    worldWidth: 1792,
    worldHeight: 2400,
    defaultFocus: { x: 896, y: 1240 },
    items: [
      { id: 'zoo-arch', name: 'Woodland Zoo Gate', clue: 'The grand arched timber sign reading WOODLAND ZOO at the entry.', x: 420, y: 400, scale: 1, rotation: 0, hitRadius: 100, tier: 1, embeddedInArtwork: true, layer: 'midground' },
      { id: 'zoo-giraffe', name: 'Tall Spotted Giraffe', clue: 'Towering beneath the golden autumn canopy in the upper-right.', x: 1120, y: 455, scale: 1, rotation: 0, hitRadius: 96, tier: 1, embeddedInArtwork: true, layer: 'midground' },
      { id: 'zoo-train', name: 'Woodland Zoo Train', clue: 'A miniature steam locomotive chugging past the front gate.', x: 155, y: 830, scale: 1, rotation: 0, hitRadius: 82, tier: 1, embeddedInArtwork: true, layer: 'midground' },
      { id: 'zoo-penguins', name: 'Penguin Ice Pool', clue: 'Black-and-white penguins waddling around their icy rock pool.', x: 365, y: 1055, scale: 1, rotation: 0, hitRadius: 86, tier: 1, embeddedInArtwork: true, layer: 'courtyard' },
      { id: 'zoo-monkeys', name: 'Rope-Swinging Monkeys', clue: 'Playful monkeys climbing nets strung between the central trees.', x: 1045, y: 1110, scale: 1, rotation: 0, hitRadius: 86, tier: 1, embeddedInArtwork: true, layer: 'courtyard' },
      { id: 'zoo-elephants', name: 'Elephant Splash Pool', clue: 'A gentle mama elephant and calves cooling off in blue water.', x: 1445, y: 1455, scale: 1, rotation: 0, hitRadius: 96, tier: 1, embeddedInArtwork: true, layer: 'courtyard' },
      { id: 'zoo-brown-bears', name: 'Bear Cave Den', clue: 'Two brown bears lounging by fallen logs near their rocky cave.', x: 845, y: 1500, scale: 1, rotation: 0, hitRadius: 88, tier: 1, embeddedInArtwork: true, layer: 'courtyard' },
      { id: 'zoo-flamingos', name: 'Flamingo Lily Pond', clue: 'Graceful pink flamingos wading beside lily pads lower-left.', x: 340, y: 2015, scale: 1, rotation: 0, hitRadius: 96, tier: 1, embeddedInArtwork: true, layer: 'water' },
      { id: 'zoo-souvenir-kiosk', name: 'Souvenirs & Snacks Stall', clue: 'The wooden gift booth stocked with treats in the lower-right.', x: 1515, y: 1925, scale: 1, rotation: 0, hitRadius: 96, tier: 2, embeddedInArtwork: true, layer: 'foreground' },
      { id: 'zoo-peanuts', name: 'Bag of Roasted Peanuts', clue: 'Tucked inside a tied burlap feed sack along the giraffe fence.', x: 750, y: 745, scale: 1.32, rotation: -8, hitRadius: 58, tier: 2, coverPropId: 'cover-zoo-feedbag', layer: 'under-cover' },
      { id: 'zoo-silver-fish', name: 'Silver Herring Treat', clue: 'Kept chilled inside the wooden fish bucket by the penguin glass.', x: 495, y: 1210, scale: 1.32, rotation: 8, hitRadius: 58, tier: 2, coverPropId: 'cover-zoo-icebox', layer: 'under-cover' },
      { id: 'zoo-binoculars', name: 'Brass Safari Binoculars', clue: 'Stored inside a traveler trunk near the Souvenirs & Snacks kiosk.', x: 1295, y: 2150, scale: 1.32, rotation: -5, hitRadius: 58, tier: 2, coverPropId: 'cover-zoo-trunk', layer: 'under-cover' },
      { id: 'zoo-ticket-stub', name: 'Woodland Entry Pass', clue: 'A stamped cream zoo ticket dropped near the central signpost.', x: 560, y: 690, scale: 1.15, rotation: 16, hitRadius: 54, tier: 3, layer: 'midground' },
      { id: 'zoo-plush-panda', name: 'Mini Panda Toy', clue: 'A tiny souvenir panda toy propped by the wooden overlook deck.', x: 1545, y: 720, scale: 1.16, rotation: -8, hitRadius: 56, tier: 3, layer: 'midground' },
      { id: 'zoo-whistle', name: 'Zookeeper Brass Whistle', clue: 'A shiny keeper whistle beside the bear habitat plaque.', x: 990, y: 1680, scale: 1.12, rotation: 12, hitRadius: 54, tier: 3, layer: 'foreground' },
    ],
    coverProps: [
      { id: 'cover-zoo-feedbag', name: 'Burlap Feed Sack', actionHint: 'Tap to untie the feed sack', x: 750, y: 745, scale: 1.38, hitRadius: 72, revealsItemId: 'zoo-peanuts', soundType: 'tarp' },
      { id: 'cover-zoo-icebox', name: 'Chilled Keeper Bucket', actionHint: 'Tap to lift the lid', x: 495, y: 1210, scale: 1.36, hitRadius: 72, revealsItemId: 'zoo-silver-fish', soundType: 'trunk' },
      { id: 'cover-zoo-trunk', name: 'Kiosk Brass Trunk', actionHint: 'Tap to open the trunk', x: 1295, y: 2150, scale: 1.42, hitRadius: 74, revealsItemId: 'zoo-binoculars', soundType: 'trunk' },
    ],
  },

  restaurants: {
    id: 'restaurants',
    title: 'Autumn Bistro Terrace',
    shortTitle: 'Restaurants',
    subtitle: 'Pizzeria, Noodles & Patisserie',
    postcardTag: 'Bistro Plaza Menu',
    locationPhrase: 'Hidden somewhere across the bistro terrace',
    stageBg: '#D89E5C',
    themeIcon: 'utensils',
    completionHeading: 'Bon Appétit!',
    completionBody:
      'Wood-fired pizzas, steaming noodle bowls, and warm croissants keep the lantern-lit terrace glowing.',
    imageUrl: '/assets/aistudio/restaurants_sharp.webp?v=2',
    worldWidth: 1792,
    worldHeight: 2400,
    defaultFocus: { x: 896, y: 1240 },
    items: [
      { id: 'rest-pizza-oven', name: 'Brick Pizza Oven', clue: 'Glowing hearth flames inside the Pizzeria corner upper-left.', x: 280, y: 540, scale: 1, rotation: 0, hitRadius: 88, tier: 1, embeddedInArtwork: true, layer: 'midground' },
      { id: 'rest-pizza-toss', name: 'Tossed Pizza Dough', clue: 'Spinning mid-air above the smiling mustached pizza chef.', x: 545, y: 515, scale: 1, rotation: 0, hitRadius: 84, tier: 1, embeddedInArtwork: true, layer: 'midground' },
      { id: 'rest-lanterns', name: 'Soup & Noodles Lanterns', clue: 'Warm glowing amber lanterns outside the noodle patio upper-right.', x: 1532, y: 495, scale: 1, rotation: 0, hitRadius: 84, tier: 1, embeddedInArtwork: true, layer: 'midground' },
      { id: 'rest-fountain', name: 'Stone Plaza Fountain', clue: 'A leaf-ringed tiered fountain sparkling in the plaza center.', x: 1120, y: 1210, scale: 1, rotation: 0, hitRadius: 105, tier: 1, embeddedInArtwork: true, layer: 'courtyard' },
      { id: 'rest-croissant', name: 'Patisserie Croissant', clue: 'Served fresh by the aproned bear inside the Parisian Patisserie.', x: 380, y: 1320, scale: 1, rotation: 0, hitRadius: 84, tier: 1, embeddedInArtwork: true, layer: 'courtyard' },
      { id: 'rest-menu-board', name: 'Chalkboard Menu', clue: 'Standing on the cobblestones near the patisserie corner.', x: 745, y: 1420, scale: 1, rotation: 0, hitRadius: 68, tier: 1, embeddedInArtwork: true, layer: 'courtyard' },
      { id: 'rest-gelato-cart', name: 'Espresso & Gelato Cart', clue: 'A green-and-cream striped rolling dessert cart lower-right.', x: 1495, y: 1850, scale: 1, rotation: 0, hitRadius: 105, tier: 1, embeddedInArtwork: true, layer: 'foreground' },
      { id: 'rest-bicycle', name: 'Terrace Delivery Bike', clue: 'Parked beneath the warm string lights in the upper alley.', x: 840, y: 400, scale: 1, rotation: 0, hitRadius: 82, tier: 1, embeddedInArtwork: true, layer: 'midground' },
      { id: 'rest-tabby-cat', name: 'Paving-Stone Tabby', clue: 'A curious orange-striped cat standing beside the lower checkered café table.', x: 890, y: 2205, scale: 1, rotation: 0, hitRadius: 64, tier: 2, embeddedInArtwork: true, layer: 'foreground' },
      { id: 'rest-berry-tart', name: 'Warm Berry Tartlet', clue: 'Kept warm beneath a silver serving cloche on a gingham table.', x: 530, y: 1940, scale: 1.32, rotation: -4, hitRadius: 58, tier: 2, coverPropId: 'cover-rest-cloche', layer: 'under-cover' },
      { id: 'rest-espresso-cup', name: 'Espresso Demitasse', clue: 'Tucked beside a leather terrace menu folder below the fountain.', x: 910, y: 1710, scale: 1.3, rotation: 6, hitRadius: 58, tier: 2, coverPropId: 'cover-rest-menu', layer: 'under-cover' },
      { id: 'rest-ramen-bowl', name: 'Steaming Noodle Bowl', clue: 'Hidden under a linen bread basket outside the patisserie.', x: 270, y: 1480, scale: 1.32, rotation: -6, hitRadius: 58, tier: 2, coverPropId: 'cover-rest-basket', layer: 'under-cover' },
      { id: 'rest-pepper-mill', name: 'Oak Pepper Mill', clue: 'A tall wooden pepper grinder left on the upper-left corner table.', x: 275, y: 840, scale: 1.16, rotation: 6, hitRadius: 54, tier: 3, layer: 'midground' },
      { id: 'rest-gelato-cone', name: 'Berry Waffle Cone', clue: 'A sweet waffle cone waiting near the gelato cart queue.', x: 1295, y: 1730, scale: 1.16, rotation: -12, hitRadius: 56, tier: 3, layer: 'foreground' },
      { id: 'rest-bill-tray', name: 'Brass Bill Saucer', clue: 'A small brass café tray resting on the lower checkered table.', x: 750, y: 2145, scale: 1.14, rotation: 10, hitRadius: 54, tier: 3, layer: 'foreground' },
    ],
    coverProps: [
      { id: 'cover-rest-cloche', name: 'Silver Serving Cloche', actionHint: 'Tap to lift the cloche', x: 530, y: 1940, scale: 1.38, hitRadius: 72, revealsItemId: 'rest-berry-tart', soundType: 'trunk' },
      { id: 'cover-rest-menu', name: 'Leather Bistro Menu', actionHint: 'Tap to open the menu', x: 910, y: 1710, scale: 1.36, hitRadius: 72, revealsItemId: 'rest-espresso-cup', soundType: 'books' },
      { id: 'cover-rest-basket', name: 'Linen Bakery Basket', actionHint: 'Tap to lift the cloth', x: 270, y: 1480, scale: 1.38, hitRadius: 72, revealsItemId: 'rest-ramen-bowl', soundType: 'tarp' },
    ],
  },

  classroom: {
    id: 'classroom',
    title: 'Storybook Classroom',
    shortTitle: 'Classroom',
    subtitle: 'Chalkboard, Art & Science',
    postcardTag: 'Oakridge Schoolhouse',
    locationPhrase: 'Hidden inside the woodland classroom',
    stageBg: '#FDF6EC',
    themeIcon: 'book',
    completionHeading: 'Gold Star Scholars!',
    completionBody:
      'Watercolour paintings are dry and science journals are neat just as the afternoon bell rings.',
    imageUrl: '/assets/aistudio/classroom_sharp.webp?v=2',
    worldWidth: 1792,
    worldHeight: 2400,
    defaultFocus: { x: 896, y: 1220 },
    items: [
      { id: 'cls-chalkboard', name: 'Geometry Chalkboard', clue: 'A wide sage chalkboard covered in neat triangles and planets.', x: 495, y: 505, scale: 1, rotation: 0, hitRadius: 115, tier: 1, embeddedInArtwork: true, layer: 'midground' },
      { id: 'cls-globe', name: 'Classroom World Globe', clue: 'A brass-mounted globe perched atop the corner bookshelf.', x: 865, y: 420, scale: 1, rotation: 0, hitRadius: 68, tier: 1, embeddedInArtwork: true, layer: 'midground' },
      { id: 'cls-teacher', name: 'Bear Schoolteacher', clue: 'Wearing round spectacles behind the big oak desk.', x: 615, y: 685, scale: 1, rotation: 0, hitRadius: 96, tier: 1, embeddedInArtwork: true, layer: 'courtyard' },
      { id: 'cls-beanbags', name: 'Reading Corner Beanbags', clue: 'Plush cushion seats clustered around the braided rug lower-left.', x: 540, y: 1805, scale: 1, rotation: 0, hitRadius: 105, tier: 1, embeddedInArtwork: true, layer: 'foreground' },
      { id: 'cls-easel', name: 'Autumn Tree Canvas', clue: 'Set upon a wooden studio easel on the art mezzanine.', x: 1135, y: 1500, scale: 1, rotation: 0, hitRadius: 80, tier: 1, embeddedInArtwork: true, layer: 'courtyard' },
      { id: 'cls-terrarium', name: 'Botanical Terrarium', clue: 'A glass plant box filled with ferns on the science bench.', x: 1380, y: 1850, scale: 1, rotation: 0, hitRadius: 82, tier: 1, embeddedInArtwork: true, layer: 'foreground' },
      { id: 'cls-microscope', name: 'Brass Microscope', clue: 'Positioned beside the glass terrarium on the lower-right desk.', x: 1575, y: 1745, scale: 1, rotation: 0, hitRadius: 68, tier: 1, embeddedInArtwork: true, layer: 'foreground' },
      { id: 'cls-magnifier', name: 'Hand Magnifying Lens', clue: 'Resting beside specimens on the lower-right science table.', x: 1265, y: 1922, scale: 1, rotation: 0, hitRadius: 62, tier: 1, embeddedInArtwork: true, layer: 'foreground' },
      { id: 'cls-red-apple', name: 'Shiny Teacher Apple', clue: 'A bright red apple polished on the edge of the oak desk.', x: 855, y: 745, scale: 1, rotation: 0, hitRadius: 54, tier: 2, embeddedInArtwork: true, layer: 'courtyard' },
      { id: 'cls-brass-compass', name: 'Brass Divider Compass', clue: 'Buckled inside a leather satchel beside the teacher desk.', x: 500, y: 1070, scale: 1.32, rotation: -6, hitRadius: 58, tier: 2, coverPropId: 'cover-cls-satchel', layer: 'under-cover' },
      { id: 'cls-paint-palette', name: 'Artist Paint Palette', clue: 'Tucked beneath a latched wooden watercolour case by the easels.', x: 1310, y: 1690, scale: 1.32, rotation: 8, hitRadius: 58, tier: 2, coverPropId: 'cover-cls-paintbox', layer: 'under-cover' },
      { id: 'cls-fountain-pen', name: 'Gold-Nib Fountain Pen', clue: 'Slipped under a tall stack of primers by the reading rug.', x: 340, y: 1610, scale: 1.32, rotation: -8, hitRadius: 58, tier: 2, coverPropId: 'cover-cls-bookpile', layer: 'under-cover' },
      { id: 'cls-set-square', name: 'Drafting Set Square', clue: 'A wooden triangle ruler left on a sunny middle student desk.', x: 1030, y: 1080, scale: 1.14, rotation: 14, hitRadius: 54, tier: 3, layer: 'courtyard' },
      { id: 'cls-chalk-box', name: 'Pastel Chalk Box', clue: 'A tiny box of colored chalk sticks near the chalkboard rail.', x: 365, y: 750, scale: 1.14, rotation: -8, hitRadius: 54, tier: 3, layer: 'midground' },
      { id: 'cls-amber-fossil', name: 'Amber Leaf Fossil', clue: 'A golden specimen stone waiting by the bottom study bench.', x: 1095, y: 2150, scale: 1.16, rotation: 10, hitRadius: 56, tier: 3, layer: 'foreground' },
    ],
    coverProps: [
      { id: 'cover-cls-satchel', name: 'Leather School Satchel', actionHint: 'Tap to unbuckle the satchel', x: 500, y: 1070, scale: 1.38, hitRadius: 72, revealsItemId: 'cls-brass-compass', soundType: 'trunk' },
      { id: 'cover-cls-paintbox', name: 'Wooden Art Paintbox', actionHint: 'Tap to open the paintbox', x: 1310, y: 1690, scale: 1.36, hitRadius: 72, revealsItemId: 'cls-paint-palette', soundType: 'trunk' },
      { id: 'cover-cls-bookpile', name: 'Reading Primer Stack', actionHint: 'Tap to slide the books', x: 340, y: 1610, scale: 1.38, hitRadius: 72, revealsItemId: 'cls-fountain-pen', soundType: 'books' },
    ],
  },

  camp: {
    id: 'camp',
    title: 'Pinewood Lakeside Camp',
    shortTitle: 'Camp',
    subtitle: 'Campfire & Pine Trail',
    postcardTag: 'Pinecrest Camp Postcard',
    locationPhrase: 'Hidden somewhere around the forest camp',
    stageBg: '#C89250',
    themeIcon: 'tent',
    completionHeading: 'Campfire Cozy!',
    completionBody:
      'Marshmallows are golden-toasted and starlight reflects gently across the pinewood lake.',
    imageUrl: '/assets/aistudio/camp_sharp.webp?v=2',
    worldWidth: 1792,
    worldHeight: 2400,
    defaultFocus: { x: 896, y: 1240 },
    items: [
      { id: 'cmp-bell-tent', name: 'Bunting Bell Tent', clue: 'A cream canvas tent draped with colorful triangular bunting.', x: 345, y: 565, scale: 1, rotation: 0, hitRadius: 115, tier: 1, embeddedInArtwork: true, layer: 'midground' },
      { id: 'cmp-lookout', name: 'Ranger Lookout Tower', clue: 'A tall timber watchtower flying a golden pennant upper-right.', x: 1410, y: 455, scale: 1, rotation: 0, hitRadius: 115, tier: 1, embeddedInArtwork: true, layer: 'midground' },
      { id: 'cmp-signpost', name: 'Pinecrest Trail Sign', clue: 'Wooden trail arrows pointing to Lake Point and Campground.', x: 1525, y: 805, scale: 1, rotation: 0, hitRadius: 76, tier: 1, embeddedInArtwork: true, layer: 'midground' },
      { id: 'cmp-campfire', name: 'Tripod Kettle Campfire', clue: 'A crackling stone fire ring heating an iron kettle center.', x: 990, y: 1040, scale: 1, rotation: 0, hitRadius: 105, tier: 1, embeddedInArtwork: true, layer: 'courtyard' },
      { id: 'cmp-picnic-table', name: 'Lantern Picnic Table', clue: 'Set with glowing brass lanterns and warm camp suppers.', x: 825, y: 1545, scale: 1, rotation: 0, hitRadius: 105, tier: 1, embeddedInArtwork: true, layer: 'courtyard' },
      { id: 'cmp-guitar', name: 'Campfire Guitar', clue: 'An acoustic guitar leaning quietly beside the picnic bench.', x: 985, y: 1530, scale: 1, rotation: 0, hitRadius: 74, tier: 1, embeddedInArtwork: true, layer: 'courtyard' },
      { id: 'cmp-stone-bridge', name: 'Creek Stone Bridge', clue: 'A mossy stone arch spanning the woodland creek lower-left.', x: 350, y: 1945, scale: 1, rotation: 0, hitRadius: 88, tier: 1, embeddedInArtwork: true, layer: 'foreground' },
      { id: 'cmp-red-canoe', name: 'Canoe & Timber Oars', clue: 'A painted terracotta canoe moored beside the wooden dock.', x: 1220, y: 2055, scale: 1, rotation: 0, hitRadius: 110, tier: 1, embeddedInArtwork: true, layer: 'water' },
      { id: 'cmp-swing', name: 'Wooden Rope Swing', clue: 'Suspended from a timber beam near the lakeside boathouse.', x: 1505, y: 1320, scale: 1, rotation: 0, hitRadius: 76, tier: 2, embeddedInArtwork: true, layer: 'courtyard' },
      { id: 'cmp-compass', name: 'Trail Pocket Compass', clue: 'Packed inside a canvas backpack near the sleeping mats.', x: 525, y: 1365, scale: 1.32, rotation: -6, hitRadius: 58, tier: 2, coverPropId: 'cover-cmp-knapsack', layer: 'under-cover' },
      { id: 'cmp-flashlight', name: 'Vintage Brass Torch', clue: 'Tucked snugly inside a rolled wool bedroll by the tents.', x: 645, y: 740, scale: 1.32, rotation: 12, hitRadius: 58, tier: 2, coverPropId: 'cover-cmp-sleepingbag', layer: 'under-cover' },
      { id: 'cmp-marshmallow', name: 'Toasted Marshmallow Stick', clue: 'Resting inside a lidded camp provision crate near the woodpile.', x: 1215, y: 1435, scale: 1.32, rotation: -8, hitRadius: 58, tier: 2, coverPropId: 'cover-cmp-coolbox', layer: 'under-cover' },
      { id: 'cmp-thermos', name: 'Plaid Camp Thermos', clue: 'A warm drink flask sitting beside a chopped log near the fire.', x: 1235, y: 1185, scale: 1.15, rotation: 8, hitRadius: 54, tier: 3, layer: 'courtyard' },
      { id: 'cmp-pinecone-badge', name: 'Ranger Pine Badge', clue: 'An enamel trail badge dropped beside the wooden dock posts.', x: 1360, y: 1785, scale: 1.14, rotation: -10, hitRadius: 54, tier: 3, layer: 'foreground' },
      { id: 'cmp-fishing-bobber', name: 'Creek Fishing Bobber', clue: 'A striped cork float resting in the grass near the creek bank.', x: 565, y: 1795, scale: 1.16, rotation: 16, hitRadius: 54, tier: 3, layer: 'foreground' },
    ],
    coverProps: [
      { id: 'cover-cmp-knapsack', name: 'Canvas Trail Pack', actionHint: 'Tap to open the knapsack', x: 525, y: 1365, scale: 1.38, hitRadius: 72, revealsItemId: 'cmp-compass', soundType: 'tarp' },
      { id: 'cover-cmp-sleepingbag', name: 'Rolled Camp Bedroll', actionHint: 'Tap to unroll the bedroll', x: 645, y: 740, scale: 1.38, hitRadius: 72, revealsItemId: 'cmp-flashlight', soundType: 'tarp' },
      { id: 'cover-cmp-coolbox', name: 'Camp Provision Box', actionHint: 'Tap to open the crate', x: 1215, y: 1435, scale: 1.38, hitRadius: 72, revealsItemId: 'cmp-marshmallow', soundType: 'trunk' },
    ],
  },

  kitchen: {
    id: 'kitchen',
    title: 'Country Hearth Kitchen',
    shortTitle: 'Kitchen',
    subtitle: 'Bakery Island & Copper Stove',
    postcardTag: 'Hearth Kitchen Recipe',
    locationPhrase: 'Hidden inside the country kitchen',
    stageBg: '#B87B49',
    themeIcon: 'pot',
    completionHeading: 'Supper Is Served!',
    completionBody:
      'Golden lattice pie is cooling on the block and warm chamomile tea is steeped at the corner table.',
    imageUrl: '/assets/aistudio/kitchen_sharp.webp?v=2',
    worldWidth: 1792,
    worldHeight: 2400,
    defaultFocus: { x: 896, y: 1240 },
    items: [
      { id: 'kit-hearth-fire', name: 'Brick Hearth Oven', clue: 'Blazing logs behind simmering cast-iron pots upper-left.', x: 315, y: 710, scale: 1, rotation: 0, hitRadius: 110, tier: 1, embeddedInArtwork: true, layer: 'midground' },
      { id: 'kit-copper-rack', name: 'Hanging Copper Pans', clue: 'Gleaming pots suspended from iron chains in the center.', x: 915, y: 865, scale: 1, rotation: 0, hitRadius: 105, tier: 1, embeddedInArtwork: true, layer: 'midground' },
      { id: 'kit-sink', name: 'Farmhouse Sink', clue: 'A deep white porcelain basin beneath the sunlit herb window.', x: 1205, y: 840, scale: 1, rotation: 0, hitRadius: 95, tier: 1, embeddedInArtwork: true, layer: 'midground' },
      { id: 'kit-rolling-pin', name: 'Oak Rolling Pin', clue: 'Resting atop rolled pastry dough on the baking island.', x: 685, y: 1350, scale: 1, rotation: 0, hitRadius: 82, tier: 1, embeddedInArtwork: true, layer: 'courtyard' },
      { id: 'kit-lattice-pie', name: 'Golden Lattice Pie', clue: 'A freshly baked woven-crust pie cooling center island.', x: 905, y: 1475, scale: 1, rotation: 0, hitRadius: 80, tier: 1, embeddedInArtwork: true, layer: 'courtyard' },
      { id: 'kit-whisk-bowl', name: 'Mixing Bowl & Whisk', clue: 'Cream batter and wire whisk ready on the oak island.', x: 1055, y: 1575, scale: 1, rotation: 0, hitRadius: 74, tier: 1, embeddedInArtwork: true, layer: 'courtyard' },
      { id: 'kit-teapot', name: 'Steaming Teapot', clue: 'Puffing fragrant steam on the checkered breakfast table.', x: 270, y: 1805, scale: 1, rotation: 0, hitRadius: 78, tier: 1, embeddedInArtwork: true, layer: 'foreground' },
      { id: 'kit-muffins', name: 'Basket of Muffins', clue: 'Warm baked muffins nestled in a wicker basket lower-left.', x: 500, y: 1900, scale: 1, rotation: 0, hitRadius: 82, tier: 1, embeddedInArtwork: true, layer: 'foreground' },
      { id: 'kit-bear-baker', name: 'Aproned Bear Helper', clue: 'A striped-apron bear watching the dough get kneaded.', x: 1555, y: 1495, scale: 1, rotation: 0, hitRadius: 85, tier: 2, embeddedInArtwork: true, layer: 'courtyard' },
      { id: 'kit-cookie-cutters', name: 'Brass Cookie Cutters', clue: 'Tucked snugly inside a tied linen flour sack beneath the island.', x: 1190, y: 1765, scale: 1.32, rotation: -6, hitRadius: 58, tier: 2, coverPropId: 'cover-kit-floursack', layer: 'under-cover' },
      { id: 'kit-oven-mitt', name: 'Quilted Oven Mitt', clue: 'Folded beneath a checkered kitchen towel hanging on the stove.', x: 530, y: 1020, scale: 1.32, rotation: 8, hitRadius: 58, tier: 2, coverPropId: 'cover-kit-teatowel', layer: 'under-cover' },
      { id: 'kit-spice-jar', name: 'Cinnamon Spice Jar', clue: 'Sealed inside a decorated tin canister on the pantry shelf.', x: 1675, y: 970, scale: 1.32, rotation: -4, hitRadius: 58, tier: 2, coverPropId: 'cover-kit-pantrytin', layer: 'under-cover' },
      { id: 'kit-wooden-spoons', name: 'Nested Measuring Spoons', clue: 'Copper measuring spoons left beside the sink chopping board.', x: 1390, y: 940, scale: 1.16, rotation: 12, hitRadius: 54, tier: 3, layer: 'midground' },
      { id: 'kit-honey-jar', name: 'Golden Honeycomb Jar', clue: 'A miniature honey dipper jar tucked on the lower-right rack.', x: 1620, y: 1840, scale: 1.15, rotation: -8, hitRadius: 56, tier: 3, layer: 'foreground' },
      { id: 'kit-egg-timer', name: 'Brass Egg Timer', clue: 'A tiny brass sand timer perched near the warm muffin basket.', x: 620, y: 1780, scale: 1.14, rotation: 6, hitRadius: 54, tier: 3, layer: 'foreground' },
    ],
    coverProps: [
      { id: 'cover-kit-floursack', name: 'Linen Flour Sack', actionHint: 'Tap to untie the flour sack', x: 1190, y: 1765, scale: 1.36, hitRadius: 72, revealsItemId: 'kit-cookie-cutters', soundType: 'tarp' },
      { id: 'cover-kit-teatowel', name: 'Checkered Stove Towel', actionHint: 'Tap to lift the towel', x: 530, y: 1020, scale: 1.36, hitRadius: 72, revealsItemId: 'kit-oven-mitt', soundType: 'tarp' },
      { id: 'cover-kit-pantrytin', name: 'Patterned Pantry Tin', actionHint: 'Tap to open the tin', x: 1675, y: 970, scale: 1.36, hitRadius: 72, revealsItemId: 'kit-spice-jar', soundType: 'trunk' },
    ],
  },

  park: {
    id: 'park',
    title: 'Golden Leaf Park',
    shortTitle: 'Park',
    subtitle: 'Gazebo, Swings & Swan Pond',
    postcardTag: 'City Park Postcard',
    locationPhrase: 'Hidden somewhere in the autumn park',
    stageBg: '#D8B16D',
    themeIcon: 'tree',
    completionHeading: 'A Breezy Park Stroll!',
    completionBody:
      'Music floats gently from the wooden bandstand while swans glide across the shimmering pond.',
    imageUrl: '/assets/aistudio/park_sharp.webp?v=2',
    worldWidth: 1792,
    worldHeight: 2400,
    defaultFocus: { x: 896, y: 1240 },
    items: [
      { id: 'prk-gazebo', name: 'Bandstand Gazebo', clue: 'Musicians playing under the octagonal shingled roof upper-right.', x: 1125, y: 430, scale: 1, rotation: 0, hitRadius: 120, tier: 1, embeddedInArtwork: true, layer: 'midground' },
      { id: 'prk-swings', name: 'Playground Swings', clue: 'Two children swinging high beneath golden trees upper-left.', x: 245, y: 635, scale: 1, rotation: 0, hitRadius: 96, tier: 1, embeddedInArtwork: true, layer: 'midground' },
      { id: 'prk-slide', name: 'Timber Park Slide', clue: 'A curved playground slide beside the climbing ramp upper-left.', x: 615, y: 535, scale: 1, rotation: 0, hitRadius: 88, tier: 1, embeddedInArtwork: true, layer: 'midground' },
      { id: 'prk-fountain', name: 'Tiered Stone Fountain', clue: 'Bubbling in the center cobblestone plaza ringed by benches.', x: 1095, y: 1120, scale: 1, rotation: 0, hitRadius: 96, tier: 1, embeddedInArtwork: true, layer: 'courtyard' },
      { id: 'prk-picnic', name: 'Checkered Picnic Blankets', clue: 'Spreads of cozy autumn treats laid out on the sunny lawn.', x: 605, y: 1215, scale: 1, rotation: 0, hitRadius: 110, tier: 1, embeddedInArtwork: true, layer: 'courtyard' },
      { id: 'prk-chestnut-cart', name: 'Roasted Chestnut Cart', clue: 'A striped cart puffing warm steam near the lower-left path.', x: 245, y: 1850, scale: 1, rotation: 0, hitRadius: 90, tier: 1, embeddedInArtwork: true, layer: 'foreground' },
      { id: 'prk-swans', name: 'Pair of Pond Swans', clue: 'Two graceful white swans facing each other in the blue pond.', x: 1110, y: 1875, scale: 1, rotation: 0, hitRadius: 85, tier: 1, embeddedInArtwork: true, layer: 'water' },
      { id: 'prk-footbridge', name: 'Arched Pond Bridge', clue: 'A curved wooden footbridge spanning the pond lower-right.', x: 1475, y: 2075, scale: 1, rotation: 0, hitRadius: 105, tier: 1, embeddedInArtwork: true, layer: 'foreground' },
      { id: 'prk-diamond-kite', name: 'High-Flying Kite', clue: 'A bright striped diamond kite dancing along the right-hand trees.', x: 1630, y: 845, scale: 1, rotation: 0, hitRadius: 68, tier: 2, embeddedInArtwork: true, layer: 'midground' },
      { id: 'prk-sandwich-box', name: 'Checkered Lunch Tin', clue: 'Packed inside a lidded wicker hamper at the lawn picnic.', x: 745, y: 1170, scale: 1.32, rotation: -6, hitRadius: 58, tier: 2, coverPropId: 'cover-prk-picnic', layer: 'under-cover' },
      { id: 'prk-brass-whistle', name: 'Park Dog Whistle', clue: 'Tucked under a bright heap of fallen autumn leaves by the path.', x: 1320, y: 1345, scale: 1.32, rotation: 10, hitRadius: 58, tier: 2, coverPropId: 'cover-prk-leaves', layer: 'under-cover' },
      { id: 'prk-toy-sailboat', name: 'Painted Pond Sailboat', clue: 'Stowed beneath the canvas cover of the moored jetty rowboat.', x: 1005, y: 2045, scale: 1.32, rotation: -6, hitRadius: 58, tier: 2, coverPropId: 'cover-prk-boatcover', layer: 'under-cover' },
      { id: 'prk-frisbee', name: 'Slate Flying Disc', clue: 'Resting in the sunlit grass beside a plaza bench.', x: 845, y: 1440, scale: 1.15, rotation: -12, hitRadius: 54, tier: 3, layer: 'courtyard' },
      { id: 'prk-tennis-ball', name: 'Fuzzy Tennis Ball', clue: 'Bounced near the playful puppy chasing a kite lower-left.', x: 710, y: 2150, scale: 1.12, rotation: 8, hitRadius: 54, tier: 3, layer: 'foreground' },
      { id: 'prk-oak-brooch', name: 'Gilded Oak Brooch', clue: 'Dropped beside the stone rim of the central park fountain.', x: 965, y: 1190, scale: 1.14, rotation: 14, hitRadius: 54, tier: 3, layer: 'courtyard' },
    ],
    coverProps: [
      { id: 'cover-prk-picnic', name: 'Wicker Picnic Hamper', actionHint: 'Tap to open the hamper', x: 745, y: 1170, scale: 1.38, hitRadius: 72, revealsItemId: 'prk-sandwich-box', soundType: 'wicker' },
      { id: 'cover-prk-leaves', name: 'Golden Leaf Pile', actionHint: 'Tap to rustle the leaves', x: 1320, y: 1345, scale: 1.42, hitRadius: 74, revealsItemId: 'prk-brass-whistle', soundType: 'leaves' },
      { id: 'cover-prk-boatcover', name: 'Rowboat Mooring Tarp', actionHint: 'Tap to lift the tarp', x: 1005, y: 2045, scale: 1.4, hitRadius: 74, revealsItemId: 'prk-toy-sailboat', soundType: 'tarp' },
    ],
  },

  football_stadium: {
    id: 'football_stadium',
    title: 'Autumn Football Stadium',
    shortTitle: 'Stadium',
    subtitle: 'Match Day & Grandstands',
    postcardTag: 'Match Day Programme',
    locationPhrase: 'Hidden somewhere in the stadium',
    stageBg: '#C49154',
    themeIcon: 'ball',
    completionHeading: 'Full-Time Glory!',
    completionBody:
      'Autumn United lift the brass cup as scarves wave and floodlights warm the cheering grandstands.',
    imageUrl: '/assets/aistudio/stadium_sharp.webp?v=2',
    worldWidth: 1792,
    worldHeight: 2400,
    defaultFocus: { x: 896, y: 1220 },
    items: [
      { id: 'std-scoreboard', name: '2-1 Match Scoreboard', clue: 'Towering above the right grandstand showing Autumn United 2–1.', x: 1515, y: 295, scale: 1, rotation: 0, hitRadius: 110, tier: 1, embeddedInArtwork: true, layer: 'midground' },
      { id: 'std-floodlight', name: 'Main Floodlight Tower', clue: 'Glowing stadium lamps rising high behind the upper stands.', x: 915, y: 245, scale: 1, rotation: 0, hitRadius: 96, tier: 1, embeddedInArtwork: true, layer: 'midground' },
      { id: 'std-goalkeeper', name: 'Bear Goalkeeper', clue: 'Diving ready in front of the right-hand goal net.', x: 1270, y: 880, scale: 1, rotation: 0, hitRadius: 85, tier: 1, embeddedInArtwork: true, layer: 'courtyard' },
      { id: 'std-kickoff-ball', name: 'Center-Circle Match Ball', clue: 'Classic black-and-white football in the center chalk circle.', x: 932, y: 1178, scale: 1, rotation: 0, hitRadius: 72, tier: 1, embeddedInArtwork: true, layer: 'courtyard' },
      { id: 'std-left-goal', name: 'Home Goal Net', clue: 'Crisp white netting framed at the lower-left end of the pitch.', x: 530, y: 1445, scale: 1, rotation: 0, hitRadius: 96, tier: 1, embeddedInArtwork: true, layer: 'courtyard' },
      { id: 'std-dugout', name: 'Team Bench Dugout', clue: 'Covered wooden players bench along the upper touchline.', x: 685, y: 745, scale: 1, rotation: 0, hitRadius: 88, tier: 1, embeddedInArtwork: true, layer: 'midground' },
      { id: 'std-trophy', name: 'Golden Championship Cup', clue: 'Gleaming proudly atop a draped table by the front stairs.', x: 992, y: 1922, scale: 1, rotation: 0, hitRadius: 80, tier: 1, embeddedInArtwork: true, layer: 'foreground' },
      { id: 'std-pretzel-stall', name: 'Pretzels & Cider Kiosk', clue: 'Serving warm match snacks outside the lower-left turnstile.', x: 340, y: 1755, scale: 1, rotation: 0, hitRadius: 96, tier: 1, embeddedInArtwork: true, layer: 'foreground' },
      { id: 'std-souvenir-stall', name: 'Team Souvenirs Booth', clue: 'Stocked with knitted caps and banners beside the trophy table.', x: 725, y: 1965, scale: 1, rotation: 0, hitRadius: 90, tier: 2, embeddedInArtwork: true, layer: 'foreground' },
      { id: 'std-cleat-boot', name: 'Leather Football Boot', clue: 'Zipped inside a canvas kit bag outside the team dugout.', x: 365, y: 1090, scale: 1.32, rotation: -6, hitRadius: 58, tier: 2, coverPropId: 'cover-std-kitbag', layer: 'under-cover' },
      { id: 'std-referee-whistle', name: 'Brass Referee Whistle', clue: 'Wrapped inside a folded team towel beside the lower bench.', x: 1120, y: 1585, scale: 1.32, rotation: 8, hitRadius: 58, tier: 2, coverPropId: 'cover-std-towel', layer: 'under-cover' },
      { id: 'std-team-scarf', name: 'Striped Fan Scarf', clue: 'Packed inside a matchday programme crate outside the gate.', x: 625, y: 2170, scale: 1.32, rotation: -4, hitRadius: 58, tier: 2, coverPropId: 'cover-std-program', layer: 'under-cover' },
      { id: 'std-corner-flag', name: 'Miniature Corner Flag', clue: 'A tiny dropped pennant pin near the lower-right touchline.', x: 1320, y: 1455, scale: 1.15, rotation: 10, hitRadius: 54, tier: 3, layer: 'courtyard' },
      { id: 'std-golden-ticket', name: 'VIP Match Ticket', clue: 'A gilded pass dropped near the pretzel kiosk signboard.', x: 495, y: 2045, scale: 1.16, rotation: -12, hitRadius: 56, tier: 3, layer: 'foreground' },
      { id: 'std-megaphone', name: 'Brass Cheering Horn', clue: 'Set beside a cheering supporter in the upper-left bleachers.', x: 425, y: 615, scale: 1.16, rotation: 8, hitRadius: 56, tier: 3, layer: 'midground' },
    ],
    coverProps: [
      { id: 'cover-std-kitbag', name: 'Leather Team Kit Bag', actionHint: 'Tap to unzip the kit bag', x: 365, y: 1090, scale: 1.38, hitRadius: 72, revealsItemId: 'std-cleat-boot', soundType: 'trunk' },
      { id: 'cover-std-towel', name: 'Folded Bench Towel', actionHint: 'Tap to unfold the towel', x: 1120, y: 1585, scale: 1.36, hitRadius: 72, revealsItemId: 'std-referee-whistle', soundType: 'tarp' },
      { id: 'cover-std-program', name: 'Matchday Souvenir Crate', actionHint: 'Tap to open the crate', x: 625, y: 2170, scale: 1.38, hitRadius: 72, revealsItemId: 'std-team-scarf', soundType: 'wicker' },
    ],
  },

  shop: {
    id: 'shop',
    title: 'Storybook Toy & Book Shop',
    shortTitle: 'Shop',
    subtitle: 'Toys, Snowglobes & Counter',
    postcardTag: 'Corner Shop Receipt',
    locationPhrase: 'Hidden inside the storybook corner shop',
    stageBg: '#5C4435',
    themeIcon: 'tag',
    completionHeading: 'All Wrapped Up!',
    completionBody:
      'Ribbons are tied neat and golden lantern light dances across the toy shelves and rocking horse.',
    imageUrl: '/assets/aistudio/shop_sharp.webp?v=2',
    worldWidth: 1792,
    worldHeight: 2400,
    defaultFocus: { x: 896, y: 1240 },
    items: [
      { id: 'shp-rocking-horse', name: 'Carved Rocking Horse', clue: 'Standing proudly inside the sunlit front shop window.', x: 335, y: 745, scale: 1, rotation: 0, hitRadius: 115, tier: 1, embeddedInArtwork: true, layer: 'midground' },
      { id: 'shp-teddy-bears', name: 'Shelf Teddy Bears', clue: 'Fluffy bears sitting shoulder-to-shoulder on the top oak shelf.', x: 1030, y: 245, scale: 1, rotation: 0, hitRadius: 92, tier: 1, embeddedInArtwork: true, layer: 'midground' },
      { id: 'shp-wooden-train', name: 'Wooden Toy Locomotive', clue: 'Chugging along an upper bookcase shelf beside storybooks.', x: 1390, y: 395, scale: 1, rotation: 0, hitRadius: 96, tier: 1, embeddedInArtwork: true, layer: 'midground' },
      { id: 'shp-cash-register', name: 'Brass Cash Register', clue: 'Gleaming on the arched wooden checkout counter center.', x: 915, y: 1215, scale: 1, rotation: 0, hitRadius: 85, tier: 1, embeddedInArtwork: true, layer: 'courtyard' },
      { id: 'shp-shopkeeper', name: 'Waistcoat Bear Keeper', clue: 'Smiling kindly behind the striped shop awning counter.', x: 1225, y: 1185, scale: 1, rotation: 0, hitRadius: 88, tier: 1, embeddedInArtwork: true, layer: 'courtyard' },
      { id: 'shp-postcard-rack', name: 'Postcard Carousel Rack', clue: 'A tall spinning rack packed with illustrated cards.', x: 530, y: 1180, scale: 1, rotation: 0, hitRadius: 95, tier: 1, embeddedInArtwork: true, layer: 'courtyard' },
      { id: 'shp-snowglobe', name: 'Glass Cottage Snowglobe', clue: 'Perched on top of the lower wooden book display cabinet.', x: 1020, y: 1995, scale: 1, rotation: 0, hitRadius: 74, tier: 1, embeddedInArtwork: true, layer: 'foreground' },
      { id: 'shp-candy-jars', name: 'Glass Peppermint Jars', clue: 'Sweet jars lined up at the front right corner of the counter.', x: 1180, y: 1495, scale: 1, rotation: 0, hitRadius: 76, tier: 1, embeddedInArtwork: true, layer: 'courtyard' },
      { id: 'shp-open-storybook', name: 'Open Picture Book', clue: 'Resting spread open on top of the foreground bookshelf.', x: 1140, y: 2090, scale: 1, rotation: 0, hitRadius: 72, tier: 2, embeddedInArtwork: true, layer: 'foreground' },
      { id: 'shp-tin-duck', name: 'Wind-Up Tin Duckling', clue: 'Tucked neatly inside a ribboned teal box behind the counter.', x: 965, y: 1010, scale: 1.32, rotation: -6, hitRadius: 58, tier: 2, coverPropId: 'cover-shp-giftbox', layer: 'under-cover' },
      { id: 'shp-porcelain-tea', name: 'Mini Porcelain Teapot', clue: 'Nested inside a covered window hamper beneath the rocking horse.', x: 245, y: 1295, scale: 1.32, rotation: 8, hitRadius: 58, tier: 2, coverPropId: 'cover-shp-basket', layer: 'under-cover' },
      { id: 'shp-spinning-top', name: 'Striped Spinning Top', clue: 'Wrapped inside a kraft parcel beside the right-hand shop aisle.', x: 1410, y: 1755, scale: 1.32, rotation: -6, hitRadius: 58, tier: 2, coverPropId: 'cover-shp-parcel', layer: 'under-cover' },
      { id: 'shp-kaleidoscope', name: 'Brass Kaleidoscope', clue: 'A gleaming pocket toy on the lower-left reading table.', x: 165, y: 1665, scale: 1.16, rotation: 16, hitRadius: 54, tier: 3, layer: 'foreground' },
      { id: 'shp-wax-seal', name: 'Terracotta Wax Stamp', clue: 'Left beside the brass cash till on the counter ledge.', x: 1040, y: 1435, scale: 1.14, rotation: -8, hitRadius: 54, tier: 3, layer: 'courtyard' },
      { id: 'shp-coin-purse', name: 'Embroidered Coin Purse', clue: 'Dropped gently onto the patterned rug by the center aisle.', x: 710, y: 1695, scale: 1.14, rotation: 10, hitRadius: 54, tier: 3, layer: 'foreground' },
    ],
    coverProps: [
      { id: 'cover-shp-giftbox', name: 'Ribboned Teal Gift Box', actionHint: 'Tap to lift the lid', x: 965, y: 1010, scale: 1.36, hitRadius: 72, revealsItemId: 'shp-tin-duck', soundType: 'trunk' },
      { id: 'cover-shp-basket', name: 'Covered Window Hamper', actionHint: 'Tap to open the hamper', x: 245, y: 1295, scale: 1.38, hitRadius: 72, revealsItemId: 'shp-porcelain-tea', soundType: 'wicker' },
      { id: 'cover-shp-parcel', name: 'Wrapped Gift Parcel', actionHint: 'Tap to unwrap the parcel', x: 1410, y: 1755, scale: 1.38, hitRadius: 72, revealsItemId: 'shp-spinning-top', soundType: 'books' },
    ],
  },

  music_room: {
    id: 'music_room',
    title: 'Conservatory Music Room',
    shortTitle: 'Music Room',
    subtitle: 'Grand Piano & String Quartet',
    postcardTag: 'Conservatory Programme',
    locationPhrase: 'Hidden inside the conservatory music room',
    stageBg: '#A6693B',
    themeIcon: 'note',
    completionHeading: 'Bravo, Encore!',
    completionBody:
      'Warm strings, brass echoes, and autumn sunlight linger across the conservatory.',
    imageUrl: '/assets/aistudio/music_room_sharp.webp?v=2',
    worldWidth: 1792,
    worldHeight: 2400,
    defaultFocus: { x: 896, y: 1220 },
    items: [
      { id: 'mus-chimes', name: 'Brass Wind Chimes', clue: 'Suspended from the high timber conservatory rafters.', x: 900, y: 295, scale: 1, rotation: 0, hitRadius: 90, tier: 1, embeddedInArtwork: true, layer: 'midground' },
      { id: 'mus-grand-piano', name: 'Chestnut Grand Piano', clue: 'Polished centerpiece played by the badger at center-left.', x: 690, y: 1210, scale: 1, rotation: 0, hitRadius: 135, tier: 1, embeddedInArtwork: true, layer: 'courtyard' },
      { id: 'mus-owl', name: 'Piano-Lid Song Owl', clue: 'A tiny brown owl listening closely beside the music sheets.', x: 785, y: 1345, scale: 1, rotation: 0, hitRadius: 62, tier: 1, embeddedInArtwork: true, layer: 'courtyard' },
      { id: 'mus-violin-fox', name: 'Violinist Fox', clue: 'Bowing a wooden violin upon the patterned Persian rug.', x: 615, y: 1810, scale: 1, rotation: 0, hitRadius: 92, tier: 1, embeddedInArtwork: true, layer: 'foreground' },
      { id: 'mus-cello-bear', name: 'Cellist Bear', clue: 'Playing a deep chestnut cello beside the music stand.', x: 995, y: 1765, scale: 1, rotation: 0, hitRadius: 100, tier: 1, embeddedInArtwork: true, layer: 'foreground' },
      { id: 'mus-french-horn', name: 'Coiled Brass French Horn', clue: 'Resting on its wooden stand behind the cellist bear.', x: 1210, y: 1515, scale: 1, rotation: 0, hitRadius: 86, tier: 1, embeddedInArtwork: true, layer: 'courtyard' },
      { id: 'mus-gramophone', name: 'Brass Gramophone Horn', clue: 'Spinning an autumn vinyl record atop the right oak cabinet.', x: 1660, y: 1385, scale: 1, rotation: 0, hitRadius: 96, tier: 1, embeddedInArtwork: true, layer: 'courtyard' },
      { id: 'mus-metronome', name: 'Wooden Metronome', clue: 'Keeping steady tempo upon the carved fireplace mantelpiece.', x: 1380, y: 840, scale: 1, rotation: 0, hitRadius: 68, tier: 1, embeddedInArtwork: true, layer: 'midground' },
      { id: 'mus-guitar', name: 'Wall-Hung Acoustic Guitar', clue: 'Hanging under twinkling string lights beside the framed score.', x: 1380, y: 605, scale: 1, rotation: 0, hitRadius: 82, tier: 2, embeddedInArtwork: true, layer: 'midground' },
      { id: 'mus-tuning-fork', name: 'Steel Tuning Fork', clue: 'Tucked under a folded velvet piano cloth near the keys.', x: 425, y: 1185, scale: 1.32, rotation: -10, hitRadius: 58, tier: 2, coverPropId: 'cover-mus-pianocloth', layer: 'under-cover' },
      { id: 'mus-brass-trumpet', name: 'Pocket Brass Cornet', clue: 'Slipped inside the vinyl record crate beside the gramophone.', x: 1595, y: 1690, scale: 1.32, rotation: 6, hitRadius: 58, tier: 2, coverPropId: 'cover-mus-recordcrate', layer: 'under-cover' },
      { id: 'mus-violin-rosin', name: 'Amber Violin Rosin', clue: 'Kept inside a ribbon-tied sheet folio by the music stand.', x: 1245, y: 1655, scale: 1.32, rotation: -6, hitRadius: 58, tier: 2, coverPropId: 'cover-mus-sheetfolder', layer: 'under-cover' },
      { id: 'mus-clarinet', name: 'Keyed Clarinet Pin', clue: 'Mounted high along the timber wall paneling near the rafters.', x: 1515, y: 315, scale: 1.15, rotation: 22, hitRadius: 54, tier: 3, layer: 'midground' },
      { id: 'mus-hand-bell', name: 'Brass Encore Bell', clue: 'Resting quietly by the side table where the black cat naps.', x: 365, y: 1995, scale: 1.14, rotation: -8, hitRadius: 54, tier: 3, layer: 'foreground' },
      { id: 'mus-treble-pin', name: 'Golden Treble Brooch', clue: 'Glinting atop the rust armchair arm in the lower-right.', x: 1475, y: 2045, scale: 1.14, rotation: 10, hitRadius: 54, tier: 3, layer: 'foreground' },
    ],
    coverProps: [
      { id: 'cover-mus-pianocloth', name: 'Velvet Piano Scarf', actionHint: 'Tap to fold the scarf', x: 425, y: 1185, scale: 1.36, hitRadius: 72, revealsItemId: 'mus-tuning-fork', soundType: 'tarp' },
      { id: 'cover-mus-recordcrate', name: 'Vinyl Record Sleeves', actionHint: 'Tap to flip the records', x: 1595, y: 1690, scale: 1.36, hitRadius: 72, revealsItemId: 'mus-brass-trumpet', soundType: 'books' },
      { id: 'cover-mus-sheetfolder', name: 'Tied Music Folio', actionHint: 'Tap to open the folio', x: 1245, y: 1655, scale: 1.36, hitRadius: 72, revealsItemId: 'mus-violin-rosin', soundType: 'books' },
    ],
  },

  shopping_centre: {
    id: 'shopping_centre',
    title: 'Grand Atrium Shopping Centre',
    shortTitle: 'Shopping Centre',
    subtitle: 'Skylight Mall & Fountain',
    postcardTag: 'Harvest Atrium Guide',
    locationPhrase: 'Hidden inside the shopping centre atrium',
    stageBg: '#D8B884',
    themeIcon: 'bag',
    completionHeading: 'Atrium Adventures Complete!',
    completionBody:
      'The Victorian atrium clock chimes softly while wrapped parcels and pastries head home.',
    imageUrl: '/assets/aistudio/shopping_centre_sharp.webp?v=2',
    worldWidth: 1792,
    worldHeight: 2400,
    defaultFocus: { x: 896, y: 1220 },
    items: [
      { id: 'mal-skylight-banner', name: 'Harvest Market Banner', clue: 'Hanging high beneath the sunlit glass skylight dome upper-left.', x: 560, y: 295, scale: 1, rotation: 0, hitRadius: 88, tier: 1, embeddedInArtwork: true, layer: 'midground' },
      { id: 'mal-toybox-sign', name: 'The Tiny Toybox Shop', clue: 'Teal wooden storefront overlooking the upper-left gallery.', x: 375, y: 540, scale: 1, rotation: 0, hitRadius: 90, tier: 1, embeddedInArtwork: true, layer: 'midground' },
      { id: 'mal-booknook', name: 'The Book Nook Boutique', clue: 'Warm timber bookshelves glowing along the upper-right balcony.', x: 1600, y: 645, scale: 1, rotation: 0, hitRadius: 96, tier: 1, embeddedInArtwork: true, layer: 'midground' },
      { id: 'mal-escalator', name: 'Central Brass Escalators', clue: 'Connecting the sunlit upper gallery to the marble concourse.', x: 910, y: 1180, scale: 1, rotation: 0, hitRadius: 125, tier: 1, embeddedInArtwork: true, layer: 'courtyard' },
      { id: 'mal-clocktower', name: 'Atrium Clocktower Pillar', clue: 'An ornate glowing four-faced clock beside the escalators.', x: 1285, y: 1185, scale: 1, rotation: 0, hitRadius: 105, tier: 1, embeddedInArtwork: true, layer: 'courtyard' },
      { id: 'mal-flower-kiosk', name: 'Flowers & Fir Kiosk', clue: 'Striped awning stall overflowing with blooms on the lower-left.', x: 300, y: 1560, scale: 1, rotation: 0, hitRadius: 96, tier: 1, embeddedInArtwork: true, layer: 'courtyard' },
      { id: 'mal-fountain', name: 'Marble Atrium Fountain', clue: 'Cascading water encircled by benches and potted trees.', x: 685, y: 1875, scale: 1, rotation: 0, hitRadius: 115, tier: 1, embeddedInArtwork: true, layer: 'foreground' },
      { id: 'mal-pastry-parlour', name: 'Pastry Parlour Cakes', clue: 'Tiered cakes gleaming behind glass in the lower-right.', x: 1605, y: 2065, scale: 1, rotation: 0, hitRadius: 105, tier: 1, embeddedInArtwork: true, layer: 'foreground' },
      { id: 'mal-stroller', name: 'Orange Balcony Stroller', clue: 'Pushed by a cozy bear parent outside The Tiny Toybox.', x: 542, y: 815, scale: 1, rotation: 0, hitRadius: 68, tier: 2, embeddedInArtwork: true, layer: 'midground' },
      { id: 'mal-snowglobe-gift', name: 'Atrium Gift Snowglobe', clue: 'Tucked inside a ribboned shopping tote by the fountain bench.', x: 425, y: 2145, scale: 1.32, rotation: -6, hitRadius: 58, tier: 2, coverPropId: 'cover-mal-bag-left', layer: 'under-cover' },
      { id: 'mal-dried-bouquet', name: 'Tied Autumn Bouquet', clue: 'Wrapped in kraft paper outside the Flowers & Fir kiosk.', x: 345, y: 1715, scale: 1.32, rotation: 8, hitRadius: 58, tier: 2, coverPropId: 'cover-mal-florist', layer: 'under-cover' },
      { id: 'mal-macaron-box', name: 'Gold Ribbon Macaron', clue: 'Nested inside a patisserie pastry box near the Pastry Parlour.', x: 1385, y: 1965, scale: 1.32, rotation: -4, hitRadius: 58, tier: 2, coverPropId: 'cover-mal-pastrybox', layer: 'under-cover' },
      { id: 'mal-brass-compass', name: 'Atrium Wayfinder Token', clue: 'A pocket brass compass resting on the fountain marble tiles.', x: 925, y: 1685, scale: 1.15, rotation: 10, hitRadius: 54, tier: 3, layer: 'foreground' },
      { id: 'mal-gold-coin', name: 'Fountain Wishing Coin', clue: 'A gleaming gold coin near the foot of the wooden escalators.', x: 1110, y: 1645, scale: 1.14, rotation: -8, hitRadius: 54, tier: 3, layer: 'foreground' },
      { id: 'mal-mini-teddy', name: 'Lost Pocket Bear', clue: 'A tiny plush bear waiting by the upper-right balcony rail.', x: 1140, y: 765, scale: 1.16, rotation: 6, hitRadius: 56, tier: 3, layer: 'midground' },
    ],
    coverProps: [
      { id: 'cover-mal-bag-left', name: 'Ribboned Shopping Tote', actionHint: 'Tap to peek inside the bag', x: 425, y: 2145, scale: 1.38, hitRadius: 72, revealsItemId: 'mal-snowglobe-gift', soundType: 'tarp' },
      { id: 'cover-mal-florist', name: 'Kraft Florist Wrap', actionHint: 'Tap to unwrap the blooms', x: 345, y: 1715, scale: 1.36, hitRadius: 72, revealsItemId: 'mal-dried-bouquet', soundType: 'herbs' },
      { id: 'cover-mal-pastrybox', name: 'Tied Patisserie Box', actionHint: 'Tap to untie the box', x: 1385, y: 1965, scale: 1.38, hitRadius: 72, revealsItemId: 'mal-macaron-box', soundType: 'trunk' },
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
  if (difficulty === 'hard') return 'expert';
  return null;
}

export function getOtherSceneId(sceneId: SceneId): SceneId {
  const idx = SCENE_ORDER.indexOf(sceneId);
  return SCENE_ORDER[(idx + 1) % SCENE_ORDER.length];
}
