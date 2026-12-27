import path from 'node:path';
import { fileURLToPath } from 'node:url';

const endpoint = 'http://127.0.0.1:3000/api/bootstrap';
const errorMessage = 'Demo not confirmed. Start the fresh synthetic demo on local port 3000 and try again.';

export async function verifyDemo(fetcher = fetch) {
  try {
    const response = await fetcher(endpoint, {
      method: 'GET', redirect: 'error', credentials: 'omit',
      cache: 'no-store', signal: AbortSignal.timeout(5000),
    });
    if (!response.ok || response.redirected || (response.url && response.url !== endpoint)) throw new Error();
    const data = await response.json();
    if (data?.mode !== 'demo' || !Array.isArray(data.workspaces) || data.workspaces.length === 0) throw new Error();
  } catch {
    // Never echo the response body, local configuration or underlying network error.
    throw new Error(errorMessage);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    await verifyDemo();
    console.log('PASS: synthetic ReelRadar demo is responding at http://localhost:3000.');
  } catch {
    console.error(errorMessage);
    process.exitCode = 1;
  }
}
