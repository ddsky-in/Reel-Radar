---
name: reelradar-setup
description: Start and verify the ReelRadar synthetic local demo in a fresh checkout. Use for installation, first-run troubleshooting, and a safe local preview. Do not use for live data collection, production deployment, or credential configuration.
---

# ReelRadar local demo setup

Use the repository root as the working directory. Read [AGENTS.md](../../../AGENTS.md) and [the agent setup guide](../../../docs/ai-setup.md).

1. Confirm the user wants a fresh local synthetic demo. Verify Node.js 22+ and npm. Stop if prerequisites are missing; let the user install system software.
2. Run `npm ci` using the checked-in lockfile. Do not change dependencies or use force.
3. Run `npm run demo:setup`. This creates only an ignored local environment file. If setup refuses, stop and suggest a separate fresh clone; never read, print, delete or overwrite existing environment files.
4. Run `npm run dev` using the supplied loopback binding. Keep the process alive for the user. If the agent cannot keep a process running, tell the user to run the command in their terminal.
5. After the server is ready, run `npm run demo:verify` in a separate terminal. Report the observed result. Do not report a successful check that was not executed.
6. Give the user the local URL [http://localhost:3000](http://localhost:3000) and the Ctrl+C stop instruction.

Do not request provider keys, sign into Instagram, enable scraping, start paid jobs, install schedules, deploy, create tunnels, commit, push, publish, or alter authorization or budget checks. Do not bypass tool permissions. Do not read or disclose private files. If a real installation is requested, stop this skill and refer to the [live setup guide](../../../docs/setup.md#live-installation) for separately authorized work.
