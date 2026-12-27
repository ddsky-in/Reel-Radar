import { describe, expect, it, vi } from 'vitest';
import { verifyDemo } from '../scripts/verify-demo.mjs';

describe('read-only demo verification', () => {
  it('uses a fixed loopback GET without credentials or redirects and only confirms a populated demo', async () => {
    const fetcher = vi.fn(async () => Response.json({ mode: 'demo', workspaces: [{ id: 'synthetic' }] }));
    await expect(verifyDemo(fetcher)).resolves.toBeUndefined();
    expect(fetcher).toHaveBeenCalledWith('http://127.0.0.1:3000/api/bootstrap', expect.objectContaining({
      method: 'GET', redirect: 'error', credentials: 'omit', cache: 'no-store', signal: expect.any(AbortSignal),
    }));
  });
  it('does not accept live mode, empty workspaces, unauthorized or malformed responses', async () => {
    for (const response of [
      Response.json({ mode: 'live', workspaces: [{ id: 'fixture' }] }),
      Response.json({ mode: 'demo', workspaces: [] }),
      Response.json({ error: 'fixture-private-value' }, { status: 401 }),
      new Response('not-json'),
    ]) {
      await expect(verifyDemo(async () => response)).rejects.toThrow('Demo not confirmed.');
    }
  });
  it('suppresses private error details and rejects redirects', async () => {
    const redirected = Response.json({ mode: 'demo', workspaces: [{ id: 'synthetic' }] });
    Object.defineProperty(redirected, 'redirected', { value: true });
    const errors = [async () => { throw new Error('fixture-private-value'); }, async () => redirected];
    for (const fetcher of errors) {
      await expect(verifyDemo(fetcher)).rejects.toThrow('Demo not confirmed.');
      await expect(verifyDemo(fetcher)).rejects.not.toThrow('fixture-private-value');
    }
  });
});
