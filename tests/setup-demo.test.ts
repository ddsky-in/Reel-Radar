import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { DEMO_ENV, setupDemo } from '../scripts/setup-demo.mjs';

const directories: string[] = [];
function fresh() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'reelradar-demo-'));
  directories.push(root);
  fs.writeFileSync(path.join(root, '.env.example'), 'DEMO_MODE=false');
  return root;
}
afterEach(() => { for (const root of directories.splice(0)) fs.rmSync(root, { recursive: true, force: true }); });

describe('safe demo setup', () => {
  it('creates only the minimal local configuration', () => {
    const root = fresh();
    setupDemo(root);
    expect(fs.readFileSync(path.join(root, '.env.local'), 'utf8')).toBe(DEMO_ENV);
    expect(fs.readdirSync(root).sort()).toEqual(['.env.example', '.env.local']);
    expect(DEMO_ENV).toBe('DEMO_MODE=true\nALLOW_LOCAL_DEMO=true\nSCRAPING_ENABLED=false\nNEXT_PUBLIC_APP_URL=http://localhost:3000\n');
  });
  it('never overwrites or reads existing environment values', () => {
    for (const name of ['.env.local', '.env.development.local', '.env', '.ENV.LOCAL']) {
      const root = fresh();
      fs.writeFileSync(path.join(root, name), 'fixture-private-value');
      expect(() => setupDemo(root)).toThrow('An environment file already exists');
      expect(fs.readFileSync(path.join(root, name), 'utf8')).toBe('fixture-private-value');
      expect(fs.readdirSync(root).sort()).toEqual(['.env.example', name].sort());
    }
  });
});
