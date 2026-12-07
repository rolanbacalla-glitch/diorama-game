import 'dotenv/config';
import express, {type NextFunction, type Request, type Response} from 'express';
import path from 'path';
import {fileURLToPath} from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT ?? 3001);
const AI_PROVIDER = (process.env.AI_PROVIDER ?? 'ollama').toLowerCase();
const OLLAMA_BASE_URL = (process.env.OLLAMA_BASE_URL ?? 'http://192.168.1.189:11434').replace(/\/+$/, '');
const OLLAMA_MODEL = process.env.OLLAMA_MODEL ?? 'llama3.2:3b';
const REQUEST_TIMEOUT_MS = 45_000;

const app = express();
app.use(express.json({limit: '16kb'}));

// Simple in-memory per-IP rate limiter (20 requests per minute).
const rateWindowMs = 60_000;
const maxRequestsPerWindow = 20;
const requestLog = new Map<string, number[]>();

function rateLimit(req: Request, res: Response, next: NextFunction): void {
  const ip = req.ip ?? 'unknown';
  const now = Date.now();
  const timestamps = (requestLog.get(ip) ?? []).filter((t) => now - t < rateWindowMs);

  if (timestamps.length >= maxRequestsPerWindow) {
    res.status(429).json({error: 'Too many requests. Please wait a moment before trying again.'});
    return;
  }

  timestamps.push(now);
  requestLog.set(ip, timestamps);
  next();
}

interface HintRequestBody {
  sceneId: string;
  itemName: string;
  itemClue?: string;
}

function validateHintBody(body: unknown): HintRequestBody | null {
  if (!body || typeof body !== 'object') return null;
  const {sceneId, itemName, itemClue} = body as Record<string, unknown>;

  if (typeof sceneId !== 'string' || sceneId.trim().length === 0 || sceneId.length > 64) return null;
  if (typeof itemName !== 'string' || itemName.trim().length === 0 || itemName.length > 80) return null;
  if (itemClue !== undefined && (typeof itemClue !== 'string' || itemClue.length > 200)) return null;

  return {
    sceneId: sceneId.trim(),
    itemName: itemName.trim(),
    itemClue: itemClue?.trim(),
  };
}

async function generateOllamaHint(input: HintRequestBody): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  const systemPrompt =
    'You are a cosy hidden-object game narrator. Give a brief, atmospheric 1-2 sentence hint in British English to help the player spot the requested item without giving away exact coordinates.';
  const userPrompt = `Scene: ${input.sceneId}\nItem to find: ${input.itemName}${
    input.itemClue ? `\nExisting clue: ${input.itemClue}` : ''
  }`;

  try {
    const response = await fetch(`${OLLAMA_BASE_URL}/api/chat`, {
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
    const content = data.message?.content?.trim();
    if (!content) {
      throw new Error('Ollama returned an empty response');
    }
    return content;
  } finally {
    clearTimeout(timer);
  }
}

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ok: true, provider: AI_PROVIDER});
});

app.post('/api/hint', rateLimit, async (req: Request, res: Response) => {
  const validated = validateHintBody(req.body);
  if (!validated) {
    res.status(400).json({error: 'Invalid hint request payload.'});
    return;
  }

  try {
    if (AI_PROVIDER !== 'ollama') {
      res.status(501).json({error: `AI provider "${AI_PROVIDER}" is not configured on this server.`});
      return;
    }

    const hint = await generateOllamaHint(validated);
    res.json({hint, provider: 'ollama'});
  } catch (err) {
    const message = err instanceof Error && err.name === 'AbortError'
      ? 'The hint service timed out. Please try again.'
      : 'Unable to generate a hint right now.';
    res.status(502).json({error: message});
  }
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
