import 'dotenv/config';
import express, {type NextFunction, type Request, type Response} from 'express';
import path from 'path';
import {fileURLToPath} from 'url';
import {SCENES_MANIFEST, type SceneId} from './src/data/sceneManifest';
import {ROAMING_ITEM_DESCRIPTIONS} from './src/data/huntEngine';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT ?? 3001);
const AI_PROVIDER = (process.env.AI_PROVIDER ?? 'ollama').trim().toLowerCase();
const OLLAMA_MODEL = (process.env.OLLAMA_MODEL ?? 'llama3.2:3b').trim();
const REQUEST_TIMEOUT_MS = 45_000;

function parseOllamaBaseUrl(): string | null {
  const raw = process.env.OLLAMA_BASE_URL?.trim();
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;
    return parsed.origin + parsed.pathname.replace(/\/+$/, '');
  } catch {
    return null;
  }
}

const OLLAMA_BASE_URL = parseOllamaBaseUrl();

const app = express();
app.disable('x-powered-by');
app.use(express.json({limit: '16kb'}));

// Bounded in-memory per-IP rate limiter (20 requests per minute, with stale-entry pruning).
const rateWindowMs = 60_000;
const maxRequestsPerWindow = 20;
const maxTrackedIps = 5_000;
const requestLog = new Map<string, number[]>();
let lastPruneMs = 0;

function pruneRateLog(now: number): void {
  if (now - lastPruneMs < rateWindowMs && requestLog.size < maxTrackedIps) return;
  lastPruneMs = now;
  for (const [key, timestamps] of requestLog.entries()) {
    const active = timestamps.filter((t) => now - t < rateWindowMs);
    if (active.length === 0) {
      requestLog.delete(key);
    } else {
      requestLog.set(key, active);
    }
  }
  if (requestLog.size > maxTrackedIps) {
    const overflow = requestLog.size - maxTrackedIps;
    let removed = 0;
    for (const key of requestLog.keys()) {
      requestLog.delete(key);
      removed++;
      if (removed >= overflow) break;
    }
  }
}

function rateLimit(req: Request, res: Response, next: NextFunction): void {
  const ip = req.ip ?? 'unknown';
  const now = Date.now();
  pruneRateLog(now);

  const timestamps = (requestLog.get(ip) ?? []).filter((t) => now - t < rateWindowMs);
  if (timestamps.length >= maxRequestsPerWindow) {
    res.status(429).json({error: 'Too many requests. Please wait a moment before trying again.'});
    return;
  }

  timestamps.push(now);
  requestLog.set(ip, timestamps);
  next();
}

interface CanonicalHintInput {
  sceneTitle: string;
  itemName: string;
  canonicalClue: string;
}

function stripControlChars(value: string): string {
  return value.replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim();
}

function resolveCanonicalHintInput(body: unknown): CanonicalHintInput | null {
  if (!body || typeof body !== 'object') return null;
  const {sceneId, itemName} = body as Record<string, unknown>;

  if (typeof sceneId !== 'string' || typeof itemName !== 'string') return null;
  const cleanSceneId = sceneId.trim();
  const cleanItemName = itemName.trim();
  if (!cleanSceneId || !cleanItemName || cleanSceneId.length > 64 || cleanItemName.length > 80) {
    return null;
  }

  if (!Object.prototype.hasOwnProperty.call(SCENES_MANIFEST, cleanSceneId)) {
    return null;
  }

  const scene = SCENES_MANIFEST[cleanSceneId as SceneId];
  const manifestItem = scene.items.find((it) => it.name === cleanItemName);
  if (manifestItem) {
    return {
      sceneTitle: scene.title,
      itemName: manifestItem.name,
      canonicalClue: manifestItem.clue,
    };
  }

  if (Object.prototype.hasOwnProperty.call(ROAMING_ITEM_DESCRIPTIONS, cleanItemName)) {
    return {
      sceneTitle: scene.title,
      itemName: cleanItemName,
      canonicalClue: ROAMING_ITEM_DESCRIPTIONS[cleanItemName],
    };
  }

  return null;
}

async function generateOllamaHint(baseUrl: string, input: CanonicalHintInput): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  const systemPrompt =
    'You are a cosy hidden-object game narrator. Give a brief, atmospheric 1-2 sentence hint in British English to help the player spot the requested item without giving away exact coordinates.';
  const userPrompt = `Scene: ${input.sceneTitle}\nItem to find: ${input.itemName}\nReference description: ${input.canonicalClue}`;

  try {
    const response = await fetch(`${baseUrl}/api/chat`, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      signal: controller.signal,
      body: JSON.stringify({
        model: OLLAMA_MODEL,
        stream: false,
        messages: [
          {role: 'system', content: systemPrompt},
          {role: 'user', content: userPrompt},
        ],
      }),
    });

    if (!response.ok) {
      throw new Error(`Ollama returned HTTP ${response.status}`);
    }

    const data = (await response.json()) as {message?: {content?: string}};
    const content = data.message?.content ? stripControlChars(data.message.content).slice(0, 320) : '';
    if (!content) {
      throw new Error('Ollama returned an empty response');
    }
    return content;
  } finally {
    clearTimeout(timer);
  }
}

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    ok: true,
    provider: AI_PROVIDER,
    configured: AI_PROVIDER === 'ollama' ? Boolean(OLLAMA_BASE_URL) : false,
  });
});

app.post('/api/hint', rateLimit, async (req: Request, res: Response) => {
  const validated = resolveCanonicalHintInput(req.body);
  if (!validated) {
    res.status(400).json({error: 'Invalid hint request payload.'});
    return;
  }

  try {
    if (AI_PROVIDER !== 'ollama') {
      res.status(501).json({error: `AI provider "${AI_PROVIDER}" is not configured on this server.`});
      return;
    }

    if (!OLLAMA_BASE_URL) {
      res.status(503).json({error: 'AI hint service is not configured.'});
      return;
    }

    const hint = await generateOllamaHint(OLLAMA_BASE_URL, validated);
    res.json({hint, provider: 'ollama'});
  } catch (err) {
    const message = err instanceof Error && err.name === 'AbortError'
      ? 'The hint service timed out. Please try again.'
      : 'Unable to generate a hint right now.';
    res.status(502).json({error: message});
  }
});

// Return JSON 404 for unknown API routes instead of falling through to index.html.
app.all('/api/*', (_req: Request, res: Response) => {
  res.status(404).json({error: 'API route not found.'});
});

if (process.env.NODE_ENV === 'production') {
  const distDir = path.resolve(__dirname, 'dist');
  app.use(express.static(distDir));
  app.get('*', (_req: Request, res: Response) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Diorama API server listening on http://localhost:${PORT} (provider: ${AI_PROVIDER})`);
});
