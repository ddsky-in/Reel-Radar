# ReelRadar repository instructions

Follow the root AGENTS.md for all development work. For local setup, read docs/ai-setup.md and .agents/skills/reelradar-setup/SKILL.md.

Use a fresh checkout, Node.js 22+, npm ci, npm run demo:setup, then npm run dev on loopback. Verify with npm run demo:verify in a separate terminal if a local server is available. If the agent runs in a remote environment, explain how the user should run these commands locally. Never read or overwrite existing environment files, use live provider credentials, deploy, expose a public tunnel, publish, or push without explicit authorization. Preserve authorization and budget controls and report only actual verification results.
