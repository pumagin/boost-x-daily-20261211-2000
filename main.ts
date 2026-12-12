// Boost-X entry program (Node 22, standard library only).
// The scored work is the four quote posts listed in POSTS.json; this program
// simply copies that list to the output directory, byte for byte, and exits 0.
// It never deletes the output directory, so a mounted output volume is safe,
// and it writes identical bytes on every run.

import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = dirname(fileURLToPath(import.meta.url));

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (!fromEnv) return '/output';
  return resolve(repoRoot, fromEnv);
}

function postsSource(): string {
  const candidates = [
    process.env.MAKEFUN_BOT_DIR ? join(process.env.MAKEFUN_BOT_DIR, 'POSTS.json') : '',
    join(repoRoot, 'POSTS.json'),
    '/bot/POSTS.json',
  ].filter(Boolean);
  const found = candidates.find((path) => existsSync(path));
  if (!found) throw new Error('POSTS.json not found next to main.ts');
  return found;
}

const out = outputDir();
mkdirSync(out, { recursive: true });
copyFileSync(postsSource(), join(out, 'POSTS.json'));
