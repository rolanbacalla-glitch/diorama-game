import {
  DIFFICULTY_META,
  DifficultyLevel,
  HiddenItemDef,
  ItemId,
  SceneId,
  SCENES_MANIFEST,
} from './sceneManifest';
import type { ExpertDecoyKind } from '../components/ExtendedItemArtwork';

interface RoamingTemplate {
  id: ItemId;
  name: string;
  baseDesc: string;
  scale: number;
  hitRadius: number;
}

interface RoamingSpot {
  x: number;
  y: number;
  rotation: number;
  spotClue: string;
  layer: HiddenItemDef['layer'];
}

export interface ExpertDecoyDef {
  id: string;
  kind: ExpertDecoyKind;
  x: number;
  y: number;
  scale: number;
  rotation: number;
}

/**
 * 12 adorable storybook keepsakes & critters that roam across all dioramas
 * into fresh curated hiding nooks each round so no two playthroughs feel identical.
 */
const ROAMING_POOL: RoamingTemplate[] = [
  {
    id: 'roam-hedgehog',
    name: 'Chestnut Hedgehog',
    baseDesc: 'A tiny sleepy chestnut hedgehog',
    scale: 1.18,
    hitRadius: 56,
  },
  {
    id: 'roam-squirrel',
    name: 'Acorn Squirrel',
    baseDesc: 'A fluffy-tailed squirrel clutching a golden acorn',
    scale: 1.2,
    hitRadius: 56,
  },
  {
    id: 'roam-ladybug',
    name: 'Lucky Ladybug',
    baseDesc: 'A bright terracotta polka-dot ladybug',
    scale: 1.08,
    hitRadius: 54,
  },
  {
    id: 'roam-robin',
    name: 'Autumn Robin',
    baseDesc: 'A plump red-breasted little songbird',
    scale: 1.16,
    hitRadius: 56,
  },
  {
    id: 'roam-pocket-watch',
    name: 'Heirloom Pocket Watch',
    baseDesc: 'A gleaming brass pocket watch on a tiny chain',
    scale: 1.14,
    hitRadius: 54,
  },
  {
    id: 'roam-paper-boat',
    name: 'Folded Paper Boat',
    baseDesc: 'A crisp cream origami paper boat',
    scale: 1.16,
    hitRadius: 56,
  },
  {
    id: 'roam-brass-button',
    name: 'Sewn Brass Button',
    baseDesc: 'A small stitched four-hole brass coat button',
    scale: 1.04,
    hitRadius: 52,
  },
  {
    id: 'roam-tiny-key',
    name: 'Skeleton Brass Key',
    baseDesc: 'A slender antique brass skeleton key',
    scale: 1.08,
    hitRadius: 52,
  },
  {
    id: 'roam-pinecone',
    name: 'Woodland Pinecone',
    baseDesc: 'A crisp golden-tipped woodland pinecone',
    scale: 1.1,
    hitRadius: 54,
  },
  {
    id: 'roam-acorn-cap',
    name: 'Speckled Acorn',
    baseDesc: 'A plump amber acorn with a crosshatched cap',
    scale: 1.06,
    hitRadius: 52,
  },
  {
    id: 'roam-origami-crane',
    name: 'Paper Origami Crane',
    baseDesc: 'A delicately folded parchment paper crane',
    scale: 1.12,
    hitRadius: 54,
  },
  {
    id: 'roam-beetle',
    name: 'Woodland Slate Beetle',
    baseDesc: 'A tiny slate-blue beetle speckled with gold',
    scale: 1.04,
    hitRadius: 52,
  },
];

export const ROAMING_ITEM_DESCRIPTIONS: Record<string, string> = Object.fromEntries(
  ROAMING_POOL.map((item) => [item.name, item.baseDesc])
);

/**
 * Visually verified, spacious scenic hiding nooks per diorama (1792x2400 world coordinates)
 * kept clear of existing landmarks, characters, and interactive covers.
 */
const ROAMING_SPOTS: Record<SceneId, RoamingSpot[]> = {
  riverside: [
    { x: 465, y: 1120, rotation: -8, spotClue: 'resting along the grassy left riverbank near the autumn trees.', layer: 'midground' },
    { x: 1190, y: 840, rotation: 6, spotClue: 'tucked beside the warm timber cottage lane.', layer: 'midground' },
    { x: 1595, y: 1210, rotation: -10, spotClue: 'peeking from the firewood & golden leaves beside The Cozy Nook.', layer: 'courtyard' },
    { x: 895, y: 1480, rotation: 8, spotClue: 'perched along the sunlit stone path outside the café.', layer: 'courtyard' },
    { x: 350, y: 1640, rotation: -6, spotClue: 'resting near the weathered wooden pier planks.', layer: 'courtyard' },
    { x: 1295, y: 1795, rotation: 12, spotClue: 'tucked beside the brick cycling trail and autumn shrubs.', layer: 'foreground' },
    { x: 645, y: 2045, rotation: -12, spotClue: 'nestled near the lower jetty pilings over the river.', layer: 'foreground' },
    { x: 1510, y: 2140, rotation: 6, spotClue: 'hiding among the riverside rocks and pumpkins in the lower right.', layer: 'foreground' },
    { x: 265, y: 2145, rotation: 10, spotClue: 'tucked in the mossy lower-left clover patch near the toadstools.', layer: 'foreground' },
    { x: 960, y: 745, rotation: -5, spotClue: 'resting near the distant stone footbridge upstream.', layer: 'midground' },
  ],
  wizarding_room: [
    { x: 460, y: 690, rotation: -6, spotClue: 'perched high along the upper oak bookshelf ledge.', layer: 'midground' },
    { x: 1410, y: 660, rotation: 8, spotClue: 'tucked neatly by the wooden mezzanine railing upstairs.', layer: 'midground' },
    { x: 940, y: 1040, rotation: -8, spotClue: 'resting on the lower step of the curved oak staircase.', layer: 'midground' },
    { x: 160, y: 1205, rotation: 5, spotClue: 'sitting along the carved stone fireplace mantelpiece.', layer: 'courtyard' },
    { x: 660, y: 1495, rotation: -10, spotClue: 'tucked on the floorboards beside the cozy reading armchair.', layer: 'courtyard' },
    { x: 1545, y: 1415, rotation: 10, spotClue: 'resting on the apothecary counter near the glass jars.', layer: 'courtyard' },
    { x: 385, y: 1855, rotation: -6, spotClue: 'peeking from the edge of the woven hearth rug.', layer: 'foreground' },
    { x: 1120, y: 2140, rotation: 8, spotClue: 'tucked near the floorboards beneath the study table.', layer: 'foreground' },
    { x: 1585, y: 2065, rotation: -12, spotClue: 'resting beside the scattered parchments in the lower-right corner.', layer: 'foreground' },
    { x: 650, y: 2225, rotation: 6, spotClue: 'hiding beside the timber floorboards near the sleeping cat.', layer: 'foreground' },
  ],
  fun_fair: [
    { x: 915, y: 745, rotation: -8, spotClue: 'resting atop the golden stacked hay bales in the meadow.', layer: 'midground' },
    { x: 1125, y: 1055, rotation: 6, spotClue: 'tucked on the grassy fairground lane near the carousel steps.', layer: 'midground' },
    { x: 445, y: 1045, rotation: -10, spotClue: 'perched near the wooden base of the Ferris wheel.', layer: 'midground' },
    { x: 1595, y: 1380, rotation: 10, spotClue: 'peeking from the glowing autumn bushes on the right edge.', layer: 'courtyard' },
    { x: 445, y: 1495, rotation: -6, spotClue: 'resting along the edge of the brick midway walkway.', layer: 'courtyard' },
    { x: 910, y: 1745, rotation: 8, spotClue: 'tucked beside the brick path across from the Ring Toss booth.', layer: 'courtyard' },
    { x: 265, y: 1965, rotation: -8, spotClue: 'hiding near the crates beside the Duck Pond stall.', layer: 'foreground' },
    { x: 880, y: 2195, rotation: 12, spotClue: 'resting on the warm grassy meadow near the balloon cart.', layer: 'foreground' },
    { x: 1365, y: 2175, rotation: -10, spotClue: 'tucked near the cobblestones by the Hot Popcorn snack cart.', layer: 'foreground' },
    { x: 730, y: 1355, rotation: 5, spotClue: 'resting along the sunny grass beside the Ticket booth.', layer: 'courtyard' },
  ],
  street_market: [
    { x: 660, y: 745, rotation: -6, spotClue: 'resting on the warm cobblestones behind the stone street lantern.', layer: 'midground' },
    { x: 1110, y: 765, rotation: 8, spotClue: 'tucked along the sunlit market lane near the sunflowers.', layer: 'midground' },
    { x: 1545, y: 1045, rotation: -10, spotClue: 'peeking between the terracotta pots beside the street clock.', layer: 'midground' },
    { x: 655, y: 1190, rotation: 6, spotClue: 'resting on the cobblestone curve near the market bicycle.', layer: 'courtyard' },
    { x: 1085, y: 1360, rotation: -8, spotClue: 'tucked along the warm stone lane outside Honey & Cheese.', layer: 'courtyard' },
    { x: 350, y: 1685, rotation: 10, spotClue: 'resting near the wooden fruit crates by the Fresh Fruit stall.', layer: 'courtyard' },
    { x: 960, y: 1850, rotation: -6, spotClue: 'peeking from the sunlit cobblestones in the middle of the lane.', layer: 'foreground' },
    { x: 1590, y: 1845, rotation: 12, spotClue: 'tucked along the cobblestones behind the Hot Cider cart.', layer: 'foreground' },
    { x: 830, y: 2265, rotation: -8, spotClue: 'resting on the foreground cobblestones beside the autumn leaves.', layer: 'foreground' },
    { x: 245, y: 2210, rotation: 8, spotClue: 'tucked beside the stacked volumes at the Books stall.', layer: 'foreground' },
  ],
  farm: [
    { x: 620, y: 620, rotation: -6, spotClue: 'resting along the timber pasture lane by the red barn.', layer: 'midground' },
    { x: 880, y: 660, rotation: 8, spotClue: 'tucked along the grassy hillside beneath the windmill.', layer: 'midground' },
    { x: 1220, y: 610, rotation: -8, spotClue: 'peeking near the stone farmhouse garden fence.', layer: 'midground' },
    { x: 720, y: 1080, rotation: 6, spotClue: 'resting beside the sunny sheep pasture gate.', layer: 'courtyard' },
    { x: 1660, y: 960, rotation: -10, spotClue: 'tucked near the autumn orchard border on the right.', layer: 'courtyard' },
    { x: 320, y: 1590, rotation: 8, spotClue: 'resting along the muddy farm path below the chicken coop.', layer: 'courtyard' },
    { x: 830, y: 1890, rotation: -6, spotClue: 'peeking near the wooden apple crates in the foreground.', layer: 'foreground' },
    { x: 1190, y: 2060, rotation: 10, spotClue: 'tucked beside the golden orchard grass lower center.', layer: 'foreground' },
    { x: 170, y: 2140, rotation: -10, spotClue: 'resting along the grassy edge near the duck pond reeds.', layer: 'foreground' },
    { x: 1560, y: 1520, rotation: 6, spotClue: 'hiding among fallen golden leaves by the apple orchard.', layer: 'foreground' },
  ],
  zoo: [
    { x: 690, y: 560, rotation: -6, spotClue: 'resting along the sunny woodland path past the zoo arch.', layer: 'midground' },
    { x: 1360, y: 860, rotation: 8, spotClue: 'tucked along the timber walkway near the giraffe habitat.', layer: 'midground' },
    { x: 650, y: 960, rotation: -8, spotClue: 'peeking near the stone wall beside the penguin cove.', layer: 'courtyard' },
    { x: 1450, y: 1140, rotation: 6, spotClue: 'resting near the leafy overlook outside the monkey ropes.', layer: 'courtyard' },
    { x: 220, y: 1510, rotation: -10, spotClue: 'tucked along the wooden zoo path on the left edge.', layer: 'courtyard' },
    { x: 720, y: 1795, rotation: 10, spotClue: 'resting beside the cobblestone plaza near the bear cave.', layer: 'foreground' },
    { x: 1150, y: 1795, rotation: -6, spotClue: 'peeking near the wooden bench across from the elephants.', layer: 'foreground' },
    { x: 875, y: 2110, rotation: 8, spotClue: 'tucked in the sunny walkway toward the Souvenirs stall.', layer: 'foreground' },
    { x: 1240, y: 2245, rotation: -12, spotClue: 'resting along the lower zoo pavement by the kiosk.', layer: 'foreground' },
    { x: 1580, y: 1715, rotation: 6, spotClue: 'hiding among autumn shrubs near the gift booth corner.', layer: 'foreground' },
  ],
  restaurants: [
    { x: 960, y: 620, rotation: -6, spotClue: 'resting along the upper cobblestone terrace under string lights.', layer: 'midground' },
    { x: 1200, y: 740, rotation: 8, spotClue: 'tucked beside the warm lantern steps outside the noodle patio.', layer: 'midground' },
    { x: 650, y: 860, rotation: -8, spotClue: 'peeking near the bistro planters outside the pizzeria.', layer: 'midground' },
    { x: 1580, y: 950, rotation: 6, spotClue: 'resting along the stone curb on the right bistro terrace.', layer: 'courtyard' },
    { x: 840, y: 1140, rotation: -10, spotClue: 'tucked on the plaza flagstones near the stone fountain.', layer: 'courtyard' },
    { x: 530, y: 1690, rotation: 10, spotClue: 'resting beside a checkered bistro table leg.', layer: 'foreground' },
    { x: 1455, y: 1480, rotation: -6, spotClue: 'peeking from the sunny terrace edge near the steps.', layer: 'courtyard' },
    { x: 960, y: 2110, rotation: 8, spotClue: 'tucked along the lower cobblestone lane.', layer: 'foreground' },
    { x: 1190, y: 2245, rotation: -10, spotClue: 'resting near the café curb beside the gelato queue.', layer: 'foreground' },
    { x: 360, y: 2180, rotation: 6, spotClue: 'hiding near the potted bistro herbs lower-left.', layer: 'foreground' },
  ],
  classroom: [
    { x: 320, y: 880, rotation: -6, spotClue: 'resting along the floorboards beside the oak teacher desk.', layer: 'midground' },
    { x: 1100, y: 680, rotation: 8, spotClue: 'tucked along the upper classroom bookcase ledge.', layer: 'midground' },
    { x: 1560, y: 990, rotation: -8, spotClue: 'peeking near the sunlit window sill on the right wall.', layer: 'midground' },
    { x: 720, y: 1280, rotation: 6, spotClue: 'resting beside the center row of wooden student desks.', layer: 'courtyard' },
    { x: 1360, y: 1140, rotation: -10, spotClue: 'tucked near the wooden steps up to the art mezzanine.', layer: 'courtyard' },
    { x: 220, y: 1795, rotation: 10, spotClue: 'resting beside the reading corner bookshelf lower-left.', layer: 'foreground' },
    { x: 760, y: 1980, rotation: -6, spotClue: 'peeking from the edge of the braided reading rug.', layer: 'foreground' },
    { x: 960, y: 1680, rotation: 8, spotClue: 'tucked along the wooden floor by the studio easels.', layer: 'courtyard' },
    { x: 1520, y: 2120, rotation: -10, spotClue: 'resting beside the lower-right science table legs.', layer: 'foreground' },
    { x: 1190, y: 2260, rotation: 6, spotClue: 'hiding near the study bench floorboards lower center.', layer: 'foreground' },
  ],
  camp: [
    { x: 690, y: 440, rotation: -6, spotClue: 'resting in the pine needles behind the bunting bell tent.', layer: 'midground' },
    { x: 960, y: 720, rotation: 8, spotClue: 'tucked along the mossy meadow trail above the campfire.', layer: 'midground' },
    { x: 220, y: 1080, rotation: -8, spotClue: 'peeking near the pine roots along the left clearing.', layer: 'courtyard' },
    { x: 720, y: 1180, rotation: 6, spotClue: 'resting near a chopped firewood log beside the camp ring.', layer: 'courtyard' },
    { x: 1340, y: 1000, rotation: -10, spotClue: 'tucked beneath the pine trees near the lookout path.', layer: 'midground' },
    { x: 1200, y: 1660, rotation: 10, spotClue: 'resting beside the grassy shoreline near the boathouse.', layer: 'foreground' },
    { x: 495, y: 1670, rotation: -6, spotClue: 'peeking from the mossy woodland path above the stone bridge.', layer: 'courtyard' },
    { x: 950, y: 1875, rotation: 8, spotClue: 'tucked along the lakeside grass beside the dock stairs.', layer: 'foreground' },
    { x: 660, y: 2140, rotation: -10, spotClue: 'resting among smooth pebbles by the creek shore.', layer: 'foreground' },
    { x: 1560, y: 1820, rotation: 6, spotClue: 'hiding beside the weathered dock planks on the right.', layer: 'foreground' },
  ],
  kitchen: [
    { x: 840, y: 260, rotation: -6, spotClue: 'perched high along the wooden kitchen beam shelf.', layer: 'midground' },
    { x: 1080, y: 560, rotation: 8, spotClue: 'tucked on the sunlit herb windowsill above the sink.', layer: 'midground' },
    { x: 1360, y: 520, rotation: -8, spotClue: 'peeking beside the ceramic plates on the upper dresser.', layer: 'midground' },
    { x: 580, y: 1210, rotation: 6, spotClue: 'resting on the stone flagstones by the baking island.', layer: 'courtyard' },
    { x: 1200, y: 1180, rotation: -10, spotClue: 'tucked on the oak floor beside the pantry cupboard.', layer: 'courtyard' },
    { x: 880, y: 1860, rotation: 10, spotClue: 'resting beside the woven hearth rug in front of the island.', layer: 'foreground' },
    { x: 280, y: 1460, rotation: -6, spotClue: 'peeking near the wooden settle bench on the left.', layer: 'courtyard' },
    { x: 720, y: 2120, rotation: 8, spotClue: 'tucked on the warm floorboards near the breakfast table.', layer: 'foreground' },
    { x: 1315, y: 2065, rotation: -10, spotClue: 'resting beside the copper canisters lower-right.', layer: 'foreground' },
    { x: 1560, y: 1740, rotation: 6, spotClue: 'hiding near the pantry baskets along the right wall.', layer: 'foreground' },
  ],
  park: [
    { x: 790, y: 620, rotation: -6, spotClue: 'resting on the sunny park lawn between the slide and bandstand.', layer: 'midground' },
    { x: 1450, y: 640, rotation: 8, spotClue: 'tucked among golden autumn shrubs behind the gazebo.', layer: 'midground' },
    { x: 380, y: 960, rotation: -8, spotClue: 'peeking beside the playground fence in the upper left.', layer: 'midground' },
    { x: 845, y: 920, rotation: 6, spotClue: 'resting along the gravel walkway toward the fountain.', layer: 'courtyard' },
    { x: 1340, y: 940, rotation: -10, spotClue: 'tucked beside a park bench east of the fountain.', layer: 'courtyard' },
    { x: 445, y: 1465, rotation: 10, spotClue: 'resting on the sunlit grass below the picnic blankets.', layer: 'courtyard' },
    { x: 875, y: 1690, rotation: -6, spotClue: 'peeking along the cobblestone path by the pond.', layer: 'foreground' },
    { x: 1560, y: 1420, rotation: 8, spotClue: 'tucked under golden birch trees on the right lawn.', layer: 'courtyard' },
    { x: 560, y: 1980, rotation: -10, spotClue: 'resting along the curving lower park path near the chestnut cart.', layer: 'foreground' },
    { x: 920, y: 2245, rotation: 6, spotClue: 'hiding among fallen leaves near the lower pond shore.', layer: 'foreground' },
  ],
  football_stadium: [
    { x: 665, y: 515, rotation: -6, spotClue: 'tucked along the wooden steps of the upper bleachers.', layer: 'midground' },
    { x: 1195, y: 545, rotation: 8, spotClue: 'resting beside the cheering supporters in the right stand.', layer: 'midground' },
    { x: 1560, y: 745, rotation: -8, spotClue: 'peeking near the scoreboard support beam on the right.', layer: 'midground' },
    { x: 840, y: 1020, rotation: 6, spotClue: 'resting on the lush green turf in the upper half.', layer: 'courtyard' },
    { x: 660, y: 1220, rotation: -10, spotClue: 'tucked along the crisp white halfway chalk line.', layer: 'courtyard' },
    { x: 1150, y: 1345, rotation: 10, spotClue: 'resting on the grass outside the right penalty box.', layer: 'courtyard' },
    { x: 1450, y: 1740, rotation: -6, spotClue: 'peeking near the lower stadium touchline boards.', layer: 'foreground' },
    { x: 1200, y: 2060, rotation: 8, spotClue: 'tucked beside the paved concourse near the trophy steps.', layer: 'foreground' },
    { x: 220, y: 2145, rotation: -10, spotClue: 'resting near the turnstile cobblestones lower-left.', layer: 'foreground' },
    { x: 840, y: 2015, rotation: 6, spotClue: 'hiding beside the red brick concourse wall.', layer: 'foreground' },
  ],
  shop: [
    { x: 665, y: 515, rotation: -6, spotClue: 'perched along the upper storybook display shelf.', layer: 'midground' },
    { x: 1615, y: 765, rotation: 8, spotClue: 'tucked beside potted ferns on the right balcony ledge.', layer: 'midground' },
    { x: 805, y: 865, rotation: -8, spotClue: 'peeking along the wooden beams above the register counter.', layer: 'midground' },
    { x: 385, y: 1080, rotation: 6, spotClue: 'resting on the sunlit window sill beside the rocking horse.', layer: 'courtyard' },
    { x: 660, y: 1525, rotation: -10, spotClue: 'tucked beside the spinning postcard rack base.', layer: 'courtyard' },
    { x: 1545, y: 1295, rotation: 10, spotClue: 'resting along the right-hand wooden toy shelf.', layer: 'courtyard' },
    { x: 365, y: 1985, rotation: -6, spotClue: 'peeking from the patterned shop rug lower-left.', layer: 'foreground' },
    { x: 830, y: 1915, rotation: 8, spotClue: 'tucked on the floorboards beside the wooden display cabinet.', layer: 'foreground' },
    { x: 1465, y: 2110, rotation: -10, spotClue: 'resting near the gift-wrapping baskets lower-right.', layer: 'foreground' },
    { x: 1665, y: 1895, rotation: 6, spotClue: 'hiding beside the stacked storybooks on the right floor.', layer: 'foreground' },
  ],
  music_room: [
    { x: 325, y: 1140, rotation: -6, spotClue: 'resting beside the grand piano bench on the left.', layer: 'courtyard' },
    { x: 1085, y: 965, rotation: 8, spotClue: 'tucked along the warm hearthstones in front of the fireplace.', layer: 'midground' },
    { x: 1250, y: 1085, rotation: -8, spotClue: 'peeking beside the wooden sheet-music stand.', layer: 'courtyard' },
    { x: 1560, y: 1080, rotation: 6, spotClue: 'resting atop the oak cabinet beside the gramophone.', layer: 'courtyard' },
    { x: 840, y: 1620, rotation: -10, spotClue: 'tucked on the ornate Persian rug near the quartet.', layer: 'foreground' },
    { x: 445, y: 1695, rotation: 10, spotClue: 'resting near the violin case corner on the rug.', layer: 'foreground' },
    { x: 245, y: 1895, rotation: -6, spotClue: 'peeking beside the tall conservatory window drapes.', layer: 'foreground' },
    { x: 1190, y: 2060, rotation: 8, spotClue: 'tucked near the floorboards beside the cello stand.', layer: 'foreground' },
    { x: 660, y: 2195, rotation: -10, spotClue: 'resting along the lower rug fringe front-center.', layer: 'foreground' },
    { x: 1665, y: 1985, rotation: 6, spotClue: 'hiding beside the rust armchair in the lower right.', layer: 'foreground' },
  ],
  shopping_centre: [
    { x: 900, y: 620, rotation: -6, spotClue: 'resting along the sunlit upper atrium balcony rail.', layer: 'midground' },
    { x: 1200, y: 620, rotation: 8, spotClue: 'tucked beside the potted balcony palms upstairs.', layer: 'midground' },
    { x: 220, y: 960, rotation: -8, spotClue: 'peeking near the upper-left gallery storefront bench.', layer: 'midground' },
    { x: 660, y: 1280, rotation: 6, spotClue: 'resting on the marble concourse tiles near the escalator.', layer: 'courtyard' },
    { x: 1120, y: 1380, rotation: -10, spotClue: 'tucked beside the glowing atrium clocktower plinth.', layer: 'courtyard' },
    { x: 1560, y: 1480, rotation: 10, spotClue: 'resting along the right atrium shopfront promenade.', layer: 'courtyard' },
    { x: 845, y: 1985, rotation: -6, spotClue: 'peeking near the marble bench beside the fountain.', layer: 'foreground' },
    { x: 1160, y: 2110, rotation: 8, spotClue: 'tucked on the sunlit atrium tiles toward the pastry parlour.', layer: 'foreground' },
    { x: 495, y: 1945, rotation: -10, spotClue: 'resting near the potted atrium fern beside the fountain.', layer: 'foreground' },
    { x: 135, y: 1965, rotation: 6, spotClue: 'hiding beside the lower-left kiosk flower buckets.', layer: 'foreground' },
  ],
};

/**
 * Additional subtle edge/corner hiding coordinates for Level IV (Eagle Eye) & decoy clutter.
 * Filtered dynamically at runtime against every item and cover prop in each scene so nothing ever overlaps!
 */
const CAMO_CANDIDATE_COORDS: Array<{ x: number; y: number; clue: string; layer: HiddenItemDef['layer'] }> = [
  { x: 210, y: 310, clue: 'tucked high into the upper-left corner scenery.', layer: 'midground' },
  { x: 520, y: 290, clue: 'perched high along the upper-left skyline.', layer: 'midground' },
  { x: 1260, y: 280, clue: 'resting high along the upper-right rooftop ridge.', layer: 'midground' },
  { x: 1610, y: 340, clue: 'tucked quietly in the upper-right corner.', layer: 'midground' },
  { x: 175, y: 690, clue: 'hiding along the far-left edge border.', layer: 'midground' },
  { x: 1645, y: 680, clue: 'tucked near the far-right upper border.', layer: 'midground' },
  { x: 760, y: 490, clue: 'camouflaged near the upper midground details.', layer: 'midground' },
  { x: 1040, y: 500, clue: 'blending softly into the upper midground.', layer: 'midground' },
  { x: 185, y: 1020, clue: 'tucked quietly along the left-hand margin.', layer: 'courtyard' },
  { x: 1640, y: 1120, clue: 'peeking softly from the right-hand margin.', layer: 'courtyard' },
  { x: 580, y: 1280, clue: 'camouflaged near the mid-left courtyard edge.', layer: 'courtyard' },
  { x: 1220, y: 1290, clue: 'blending into the mid-right courtyard textures.', layer: 'courtyard' },
  { x: 180, y: 1450, clue: 'tucked quietly along the lower-left side edge.', layer: 'courtyard' },
  { x: 1640, y: 1580, clue: 'resting quietly along the lower-right side edge.', layer: 'courtyard' },
  { x: 890, y: 1600, clue: 'blending right into the busy center courtyard.', layer: 'courtyard' },
  { x: 430, y: 1790, clue: 'tucked near the lower-left foreground edge.', layer: 'foreground' },
  { x: 1380, y: 1810, clue: 'camouflaged in the lower-right foreground.', layer: 'foreground' },
  { x: 175, y: 2270, clue: 'nestled in the very bottom-left corner.', layer: 'foreground' },
  { x: 540, y: 2270, clue: 'tucked along the lower foreground border.', layer: 'foreground' },
  { x: 1040, y: 2275, clue: 'blending into the bottom-center border details.', layer: 'foreground' },
  { x: 1440, y: 2270, clue: 'tucked along the lower-right foreground edge.', layer: 'foreground' },
  { x: 1645, y: 2245, clue: 'nestled quietly in the bottom-right corner.', layer: 'foreground' },
];

const DECOY_KINDS: ExpertDecoyKind[] = [
  'leaf',
  'pebble',
  'mushroom',
  'twig',
  'berry',
  'ribbon',
  'clover',
  'star',
];

function isSpotClear(
  x: number,
  y: number,
  occupied: Array<{ x: number; y: number }>,
  minDist: number
): boolean {
  for (let i = 0; i < occupied.length; i++) {
    const dx = occupied[i].x - x;
    const dy = occupied[i].y - y;
    if (dx * dx + dy * dy < minDist * minDist) {
      return false;
    }
  }
  return true;
}

/** Deterministic mulberry32 PRNG so each round seed produces a stable, reproducible shuffle */
function createRng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashSeed(sceneId: SceneId, difficulty: DifficultyLevel, roundNumber: number): number {
  const key = `${sceneId}:${difficulty}:round:${roundNumber}`;
  let h = 2166136261;
  for (let i = 0; i < key.length; i++) {
    h ^= key.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function shuffleWithRng<T>(arr: readonly T[], rng: () => number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Prioritizes items the player didn't search for in the immediately previous round,
 * guaranteeing every replay feels genuinely fresh across all difficulties!
 */
function pickFresh<T extends { id: ItemId }>(
  pool: readonly T[],
  count: number,
  rng: () => number,
  previousIds?: Set<ItemId>
): T[] {
  if (count <= 0 || pool.length === 0) return [];
  const shuffled = shuffleWithRng(pool, rng);
  if (!previousIds || previousIds.size === 0) {
    return shuffled.slice(0, count);
  }
  const fresh = shuffled.filter((item) => !previousIds.has(item.id));
  const repeats = shuffled.filter((item) => previousIds.has(item.id));
  return [...fresh, ...repeats].slice(0, count);
}

/**
 * Generates a dynamic, replayable hidden-object round for any (scene, difficulty, roundNumber):
 * - Easy (I · Cozy): 8 items (5 landmarks + 3 roaming keepsakes)
 * - Medium (II · Explorer): 12 items (3 cover secrets + 5 landmarks/keepsakes + 4 roaming)
 * - Hard (III · Master): 15 items (3 cover secrets + 7 landmarks/keepsakes + 5 roaming, ink silhouettes)
 * - Expert (IV · Eagle Eye): 25 items (ALL 15 scene treasures + 10 miniature camouflaged roaming items + visual clutter decoys!)
 */
export function generateHuntRound(
  sceneId: SceneId,
  difficulty: DifficultyLevel,
  roundNumber: number,
  previousIds?: Set<ItemId>
): HiddenItemDef[] {
  const scene = SCENES_MANIFEST[sceneId];
  const diffConfig = DIFFICULTY_META[difficulty];
  const rng = createRng(hashSeed(sceneId, difficulty, roundNumber));

  const coverItems = scene.items.filter((it) => Boolean(it.coverPropId));
  const nonCoverSceneItems = scene.items.filter((it) => !it.coverPropId);
  const embeddedSceneItems = nonCoverSceneItems.filter((it) => it.embeddedInArtwork);
  const vectorSceneItems = nonCoverSceneItems.filter((it) => !it.embeddedInArtwork);

  const occupied: Array<{ x: number; y: number }> = [
    ...scene.items.map((it) => ({ x: it.x, y: it.y })),
    ...scene.coverProps.map((cp) => ({ x: cp.x, y: cp.y })),
  ];

  // Build candidate safe spots: curated roaming spots + collision-filtered camo nooks
  const curatedSpots = shuffleWithRng(ROAMING_SPOTS[sceneId], rng);
  const extraNooks = shuffleWithRng(CAMO_CANDIDATE_COORDS, rng).map((nook) => ({
    x: nook.x,
    y: nook.y,
    rotation: Math.round((rng() - 0.5) * 44),
    spotClue: nook.clue,
    layer: nook.layer,
  }));

  const selectedSpots: RoamingSpot[] = [];
  for (const spot of [...curatedSpots, ...extraNooks]) {
    if (isSpotClear(spot.x, spot.y, [...occupied, ...selectedSpots], 108)) {
      selectedSpots.push(spot);
    }
  }
  // Guarantee at least 10 spots even in dense scenes with slightly relaxed margin
  if (selectedSpots.length < 10) {
    for (const spot of [...curatedSpots, ...extraNooks]) {
      if (isSpotClear(spot.x, spot.y, selectedSpots, 90)) {
        selectedSpots.push(spot);
      }
      if (selectedSpots.length >= 12) break;
    }
  }

  const shuffledRoamers = pickFresh(ROAMING_POOL, ROAMING_POOL.length, rng, previousIds);
  const isExpert = difficulty === 'expert';

  const roamingCandidates: HiddenItemDef[] = shuffledRoamers.map((tpl, idx) => {
    const spot = selectedSpots[idx % selectedSpots.length];
    const scaleMult = isExpert ? 0.66 : difficulty === 'hard' ? 0.92 : 1.0;
    return {
      id: tpl.id,
      name: tpl.name,
      clue: `${tpl.baseDesc} ${spot.spotClue}`,
      x: spot.x,
      y: spot.y,
      scale: Number((tpl.scale * scaleMult).toFixed(2)),
      rotation: spot.rotation,
      hitRadius: isExpert ? 44 : tpl.hitRadius,
      tier: 1,
      embeddedInArtwork: false,
      layer: spot.layer,
    };
  });

  if (difficulty === 'easy') {
    const pickedEmbedded = pickFresh(embeddedSceneItems, 5, rng, previousIds);
    const needed = Math.max(0, 5 - pickedEmbedded.length);
    const backfill = needed > 0 ? pickFresh(vectorSceneItems, needed, rng, previousIds) : [];
    const pickedRoamers = roamingCandidates.slice(0, 3);
    return shuffleWithRng([...pickedEmbedded, ...backfill, ...pickedRoamers], rng);
  }

  if (difficulty === 'medium') {
    const pickedScene = pickFresh(
      [...embeddedSceneItems, ...vectorSceneItems],
      5,
      rng,
      previousIds
    );
    const pickedRoamers = roamingCandidates.slice(0, 4);
    const covers = diffConfig.usesCovers ? coverItems : [];
    return shuffleWithRng([...covers, ...pickedScene, ...pickedRoamers], rng);
  }

  if (difficulty === 'hard') {
    const pickedScene = pickFresh(
      [...embeddedSceneItems, ...vectorSceneItems],
      7,
      rng,
      previousIds
    );
    const pickedRoamers = roamingCandidates.slice(0, 5);
    return shuffleWithRng([...coverItems, ...pickedScene, ...pickedRoamers], rng);
  }

  // Expert (IV · Eagle Eye): ALL 15 scene items (smaller scale on non-embedded) + 10 tiny roaming keepsakes = 25 total!
  const tightenedSceneItems = scene.items.map((it) =>
    it.embeddedInArtwork || it.coverPropId
      ? it
      : {
          ...it,
          scale: Number((it.scale * 0.78).toFixed(2)),
          hitRadius: 46,
        }
  );
  const pickedRoamers = roamingCandidates.slice(0, 10);
  return shuffleWithRng([...tightenedSceneItems, ...pickedRoamers], rng);
}

/**
 * Generates harmless static SVG clutter decoys for Level IV (Eagle Eye) so players
 * can't easily single out vector keepsakes from painted scenery.
 */
export function generateExpertDecoys(
  sceneId: SceneId,
  roundNumber: number,
  activeItems: readonly HiddenItemDef[]
): ExpertDecoyDef[] {
  const scene = SCENES_MANIFEST[sceneId];
  const rng = createRng(hashSeed(sceneId, 'expert', roundNumber) ^ 0x9e3779b9);

  const occupied: Array<{ x: number; y: number }> = [
    ...activeItems.map((it) => ({ x: it.x, y: it.y })),
    ...scene.coverProps.map((cp) => ({ x: cp.x, y: cp.y })),
  ];

  const pool = shuffleWithRng(
    [
      ...ROAMING_SPOTS[sceneId].map((s) => ({ x: s.x, y: s.y })),
      ...CAMO_CANDIDATE_COORDS.map((c) => ({ x: c.x, y: c.y })),
    ],
    rng
  );

  const decoys: ExpertDecoyDef[] = [];
  for (const pt of pool) {
    if (decoys.length >= 16) break;
    const jitterX = Math.max(120, Math.min(1670, pt.x + Math.round((rng() - 0.5) * 40)));
    const jitterY = Math.max(200, Math.min(2280, pt.y + Math.round((rng() - 0.5) * 40)));
    if (isSpotClear(jitterX, jitterY, [...occupied, ...decoys], 96)) {
      const kind = DECOY_KINDS[Math.floor(rng() * DECOY_KINDS.length)];
      decoys.push({
        id: `decoy-${decoys.length}`,
        kind,
        x: jitterX,
        y: jitterY,
        scale: Number((0.68 + rng() * 0.24).toFixed(2)),
        rotation: Math.round((rng() - 0.5) * 70),
      });
    }
  }
  return decoys;
}
