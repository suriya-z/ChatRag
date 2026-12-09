import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';

// The product is RuneRAG. Its former names must not appear anywhere in the project.
const FORMER_NAMES = new RegExp(['chat[-_ ]?rag', 'pul' + 'sar'].join('|'), 'i');

// Real addresses and legal texts that belong to someone else and must stay as they are.
const EXTERNAL = [
  /github\.com\/areia-ai\/chatrag/gi,
  /github\.com\/suriya-z\/ChatRag/gi,
  /[\w.@-]*chatrag\.(ai|com)/gi,
  /baileys-chatrag/gi,
];
const SKIP_DIRS = new Set(['node_modules', '.next', '.git', '.taste-skill', '.impeccable', 'dist', 'build', 'out', '.vercel']);
const SKIP_FILES = new Set(['LICENSE', 'TRADEMARKS.md', 'THIRD_PARTY_NOTICES.md', '.env.local', 'brand.test.ts']);
const TEXT = /\.(tsx?|jsx?|mjs|cjs|json|css|html|md|mdc|sql|toml|ya?ml|txt|svg|sh|example)$/i;

function scan(dir: string, hits: string[]) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (FORMER_NAMES.test(entry.name) && !SKIP_DIRS.has(entry.name)) hits.push(`${full} (file name)`);
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) scan(full, hits);
      continue;
    }
    if (SKIP_FILES.has(entry.name) || !TEXT.test(entry.name)) continue;
    const lines = fs.readFileSync(full, 'utf8').split('\n');
    lines.forEach((line, i) => {
      const cleaned = EXTERNAL.reduce((text, pattern) => text.replace(pattern, ''), line);
      if (FORMER_NAMES.test(cleaned)) hits.push(`${full}:${i + 1}`);
    });
  }
}

describe('product name', () => {
  it('never uses a former product name', () => {
    const hits: string[] = [];
    scan(process.cwd(), hits);
    expect(hits.slice(0, 15)).toEqual([]);
  });
});
