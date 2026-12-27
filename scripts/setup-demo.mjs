import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const DEMO_ENV = [
  'DEMO_MODE=true',
  'ALLOW_LOCAL_DEMO=true',
  'SCRAPING_ENABLED=false',
  'NEXT_PUBLIC_APP_URL=http://localhost:3000',
  '',
].join('\n');

export function setupDemo(root) {
  const hasExistingEnvironment = fs.readdirSync(root).some(name =>
    /^\.env/i.test(name) && name !== '.env.example');
  if (hasExistingEnvironment) {
    throw new Error('An environment file already exists. Nothing was changed. Use a fresh checkout for the demo.');
  }
  // Exclusive creation is intentional: never overwrite an existing secret file.
  fs.writeFileSync(path.join(root, '.env.local'), DEMO_ENV, { flag: 'wx', mode: 0o600 });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    setupDemo(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'));
    console.log('Local demo settings created. Run npm run dev, then open http://localhost:3000.');
  } catch {
    console.error('Demo setup stopped without overwriting any file. Use a fresh checkout with write access.');
    process.exitCode = 1;
  }
}
