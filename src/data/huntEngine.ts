import {
  DIFFICULTY_META,
  DifficultyLevel,
  HiddenItemDef,
  ItemId,
  SceneId,
  SCENES_MANIFEST,
} from './sceneManifest';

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

/**
 * 6 adorable storybook keepsakes & critters that roam across all dioramas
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
];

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
};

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
 * guaranteeing every replay feels genuinely fresh on Easy, Medium, and Hard!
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
 * - Round 1 mixes classic landmarks + fresh roaming critters/keepsakes at curated spots.
 * - Every subsequent round (or clicking "New Mix") swaps WHICH items appear AND WHERE
 *   roaming keepsakes hide—actively avoiding repeats from the previous round.
 * - Easy = 8 items | Medium = 12 items (incl. 3 interactive covers) | Hard = 15 items (incl. 3 covers)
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

  // Build candidate roaming keepsake instances placed into shuffled, non-colliding scenic spots
  const availableSpots = shuffleWithRng(ROAMING_SPOTS[sceneId], rng);
  const shuffledRoamers = pickFresh(ROAMING_POOL, ROAMING_POOL.length, rng, previousIds);
  const roamingCandidates: HiddenItemDef[] = shuffledRoamers.map((tpl, idx) => {
    const spot = availableSpots[idx % availableSpots.length];
    return {
      id: tpl.id,
      name: tpl.name,
      clue: `${tpl.baseDesc} ${spot.spotClue}`,
      x: spot.x,
      y: spot.y,
      scale: difficulty === 'hard' ? tpl.scale * 0.92 : tpl.scale,
      rotation: spot.rotation,
      hitRadius: tpl.hitRadius,
      tier: 1,
      embeddedInArtwork: false,
      layer: spot.layer,
    };
  });

  if (difficulty === 'easy') {
    // 8 total: 5 fresh embedded landmarks + 3 roaming keepsakes/critters (changes every round!)
    const pickedEmbedded = pickFresh(embeddedSceneItems, 5, rng, previousIds);
    const pickedRoamers = roamingCandidates.slice(0, 3);
    return shuffleWithRng([...pickedEmbedded, ...pickedRoamers], rng);
  }

  if (difficulty === 'medium') {
    // 12 total: 3 interactive cover secrets + 5 fresh scene landmarks/keepsakes + 4 roaming critters/keepsakes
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

  // Hard (Master): 15 total: 3 interactive cover secrets + 7 fresh scene landmarks/subtle keepsakes + 5 roaming critters/keepsakes
  const pickedScene = pickFresh(
    [...embeddedSceneItems, ...vectorSceneItems],
    7,
    rng,
    previousIds
  );
  const pickedRoamers = roamingCandidates.slice(0, 5);
  return shuffleWithRng([...coverItems, ...pickedScene, ...pickedRoamers], rng);
}
