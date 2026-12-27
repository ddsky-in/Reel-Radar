# ReelRadar: Claude Code instructions

Read [AGENTS.md](AGENTS.md) for development rules and [README.md](README.md) for setup.

## First-run demo

Follow the shared [agent setup guide](docs/ai-setup.md) and [reelradar-setup skill](.agents/skills/reelradar-setup/SKILL.md).

When someone requests setup, default to the synthetic local demo in a fresh public checkout unless the user explicitly requests their own live installation.

1. Verify Node.js 22+ and npm are available. If not, stop and explain how to install them.
2. Run `npm ci`. Ask before installing system software or changing global configuration.
3. Run `npm run demo:setup` to create the ignored demo configuration. If any environment file already exists, stop and advise using a fresh checkout. Do not read, print or overwrite private settings.
4. Run `npm run dev` on the supplied loopback binding. Verify [localhost:3000](http://localhost:3000) when the server is ready, or tell the user how to start it in a separate terminal.
5. After the server is ready, run `npm run demo:verify` from a second terminal. Confirm which checks succeeded, report errors without secrets, and show the user the local URL.

The demo needs no Instagram login, database, provider account or API key. Do not turn on live integrations, paid jobs, automatic collection, Cron, public tunnels or deployments. Do not commit, push, publish, or change repository settings without separate authorization.

## Live mode and data protection

Only follow [docs/setup.md](docs/setup.md) for a user-authorized live installation. The operator supplies their own accounts and credentials through their own secret stores. Preserve all owner and workspace checks, provider validation gates and spending limits.

Do not read private configuration files unless needed and expressly authorized. Never echo secrets, copy production data to examples, upload local environment files, or include private content in prompts, Git history, screenshots or public issues. Keep Claude-specific local settings and memory out of Git. Never bypass tool permission prompts.

For code changes follow AGENTS.md. Do not claim tests or hosted validation passed unless actually executed successfully.
