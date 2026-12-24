import fs from 'fs';
import path from 'path';
import {
  DIFFICULTY_ORDER,
  SCENE_ORDER,
  SCENES_MANIFEST,
  type DifficultyLevel,
} from '../src/data/sceneManifest';
import { generateExpertDecoys, generateHuntRound } from '../src/data/huntEngine';

const EXPECTED_COUNT: Record<DifficultyLevel, number> = {
  easy: 8,
  medium: 12,
  hard: 15,
  expert: 25,
};

let errors = 0;
let warnings = 0;

function fail(msg: string) {
  console.error(`ERROR: ${msg}`);
  errors++;
}

function warn(msg: string) {
  console.warn(`WARN: ${msg}`);
  warnings++;
}

for (const sceneId of SCENE_ORDER) {
  const scene = SCENES_MANIFEST[sceneId];
  const filePath = path.resolve(
    process.cwd(),
    'public',
    scene.imageUrl.split('?')[0].replace(/^\/+/, '')
  );
  if (!fs.existsSync(filePath)) {
    fail(`${sceneId}: missing image asset at ${filePath}`);
  }

  const seenItemIds = new Set<string>();
  for (const item of scene.items) {
    if (seenItemIds.has(item.id)) {
      fail(`${sceneId}: duplicate item id "${item.id}"`);
    }
    seenItemIds.add(item.id);
    if (item.x < 0 || item.x > scene.worldWidth || item.y < 0 || item.y > scene.worldHeight) {
      fail(`${sceneId}: item "${item.id}" out of bounds (${item.x}, ${item.y})`);
    }
    if (item.coverPropId && !scene.coverProps.some((cp) => cp.id === item.coverPropId)) {
      fail(`${sceneId}: item "${item.id}" references unknown cover "${item.coverPropId}"`);
    }
  }

  const seenCoverIds = new Set<string>();
  for (const cover of scene.coverProps) {
    if (seenCoverIds.has(cover.id)) {
      fail(`${sceneId}: duplicate cover id "${cover.id}"`);
    }
    seenCoverIds.add(cover.id);
    if (!seenItemIds.has(cover.revealsItemId)) {
      fail(`${sceneId}: cover "${cover.id}" reveals unknown item "${cover.revealsItemId}"`);
    }
  }

  for (let i = 0; i < scene.items.length; i++) {
    for (let j = i + 1; j < scene.items.length; j++) {
      const a = scene.items[i];
      const b = scene.items[j];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (dist === 0) {
        fail(`${sceneId}: "${a.id}" and "${b.id}" share identical coordinates`);
      } else if (dist < 90) {
        warn(`${sceneId}: "${a.id}" and "${b.id}" are ${dist.toFixed(1)}px apart`);
      }
    }
  }

  for (const diff of DIFFICULTY_ORDER) {
    for (let round = 1; round <= 5; round++) {
      const items = generateHuntRound(sceneId, diff, round);
      const expected = EXPECTED_COUNT[diff];
      if (items.length !== expected) {
        fail(`${sceneId}:${diff}#${round}: expected ${expected} items, got ${items.length}`);
      }
      const roundIds = new Set<string>();
      for (const it of items) {
        if (roundIds.has(it.id)) {
          fail(`${sceneId}:${diff}#${round}: duplicate item "${it.id}" in round`);
        }
        roundIds.add(it.id);
        if (it.x < 0 || it.x > scene.worldWidth || it.y < 0 || it.y > scene.worldHeight) {
          fail(`${sceneId}:${diff}#${round}: out-of-bounds item "${it.id}" (${it.x}, ${it.y})`);
        }
      }

      if (diff === 'expert') {
        const decoys = generateExpertDecoys(sceneId, round, items);
        if (decoys.length < 16) {
          warn(`${sceneId}:expert#${round}: only ${decoys.length}/16 decoys generated`);
        }
      }
    }
  }
}

console.log(
  `Validated ${SCENE_ORDER.length} scenes × ${DIFFICULTY_ORDER.length} difficulties × 5 rounds (${
    SCENE_ORDER.length * DIFFICULTY_ORDER.length * 5
  } rounds) — ${errors} error(s), ${warnings} warning(s).`
);

if (errors > 0) {
  process.exit(1);
}
