# ReelRadar

**Open-source Instagram content research for creators, content teams and agencies.**

Research competitors, compare Reels and carousels, shortlist ideas, and organize your findings in one self-hosted workspace. Try the interactive local demo using synthetic data before connecting any services.

[Quick start](#quick-start) · [Claude Code setup](#setup-with-claude-code) · [Features](#what-you-can-do) · [Live setup](docs/setup.md) · [Share feedback](https://github.com/ddsky-in/Reel-Radar/issues/new?template=first-run-feedback.yml)

## What you can do

| Feature | How it helps |
| --- | --- |
| Workspaces | Organize research by topic, brand or project. |
| Creator research | Add creators individually or in bulk; preview CSV imports. |
| Reels and carousels | Explore posts, captions, source links, and available metrics in one place. |
| Research filters | Narrow results by metric ranges, freshness and other available criteria. Compare posts with different audience sizes using follower outlier scores. |
| Saved research | Bookmark posts, add tags and notes, and mark research as complete. |
| Optional integrations | Configure your own Apify collection and ElevenLabs transcription workers, with validation gates, budgets and reconciliation. |

ReelRadar helps you research content patterns. It does not guarantee viral results, post to Instagram, or provide a hosted Instagram dataset.

## Quick start

The fastest way to explore ReelRadar is the **local demo**. No Supabase account, Instagram login, API keys or paid provider calls are required. Everything you see in the demo is synthetic.

### 1. Install prerequisites

- [Node.js](https://nodejs.org/en/download), version 22 or newer (includes npm).
- [Git](https://git-scm.com/downloads).

Check your terminal:

```sh
node --version
npm --version
git --version
```

### 2. Download and install

Run these commands in a terminal on Windows, macOS or Linux:

```sh
git clone https://github.com/ddsky-in/Reel-Radar.git
cd Reel-Radar
npm ci
```

### 3. Create local demo settings

```sh
npm run demo:setup
```

This creates a gitignored `.env.local` containing only synthetic demo settings. It refuses to overwrite existing environment files. The manual alternative in the [setup guide](docs/setup.md#manual-demo-configuration) explains the four required settings.

### 4. Start the app

```sh
npm run dev
```

Open **[http://localhost:3000](http://localhost:3000)** in your browser.

Use a fresh local checkout, not a production installation. Keep the server on loopback and do not expose the demo through a tunnel or public hosting. Stop the server with Ctrl+C when finished.

### 5. Explore your first workspace

1. Open a sample workspace such as **AI Tools**.
2. Explore Creators, Reels and Carousels and compare the synthetic metrics.
3. Filter results by views or follower outlier, open a post, and save a research idea.
4. Add a tag or note in Saved research.

Demo creators, captions and metrics are simulated, not verified Instagram data. Live collection and transcription are disabled.

## Setup with Claude Code

If you prefer an AI coding agent, use your own Claude Code installation. Claude Code access is separate from ReelRadar and might require a subscription or billed account. Follow the official [Claude Code quickstart](https://code.claude.com/docs/en/quickstart) to install and sign in.

From a new terminal:

```sh
git clone https://github.com/ddsky-in/Reel-Radar.git
cd Reel-Radar
claude
```

Paste this prompt into Claude Code:

> Set up ReelRadar in this fresh checkout using the README and CLAUDE.md. Check Node.js and npm versions, run npm ci, then npm run demo:setup and start npm run dev on loopback only. Open or verify http://localhost:3000. Use synthetic demo data only. Stop and ask if an environment file already exists or a prerequisite is missing. Do not inspect or print private environment values, configure external providers, request API keys, deploy, install schedules, commit or push changes. Report the working URL and any errors without exposing more local information than necessary.

Approve only the local setup commands you understand. Keep the development server running while exploring. If the agent cannot start a persistent process, ask for the exact command to run in a separate terminal.

[AI agent instructions](CLAUDE.md) · [Manual setup and troubleshooting](docs/setup.md)

## Demo vs. live installation

| | Local demo | Your live installation |
| --- | --- | --- |
| Data | Built-in synthetic fixtures | Your own authorized research data |
| Accounts | None for ReelRadar | Your own Supabase account and configured owner |
| Collection / transcription | Disabled | Optional provider integrations, separately validated and enabled |
| Hosting | Local computer, loopback only | Your own protected deployment |
| Costs | No external provider charges from the demo | Hosting and provider charges depend on your accounts and usage |

ReelRadar is a single-owner installation with multiple workspaces, not a public multi-tenant SaaS. The MIT-licensed source is free to use. Third-party services retain their own pricing and terms.

To configure real data, follow the [production setup guide](docs/setup.md). Each installation uses its own database, owner and credentials. Missing production authentication or configuration fails closed. Do not copy a different installation's data or credentials.

## Metrics

- Follower outlier: `(views + likes + comments) / followers`, where all values are known and followers are positive.
- Engagement: `100 × (likes + comments) / views`, where views are positive and likes/comments are known and nonnegative.
- Unknown, hidden and zero values are distinct. Qualification uses unrounded values.
- Timestamps are stored in UTC and displayed in Asia/Kolkata; staleness begins after 48 hours.

## Privacy and security

Real credentials belong in ignored local environment files or your hosting secret store. Never commit environment files, production exports, private screenshots or provider keys. Demo data is synthetic; custom research data belongs in your protected database. Report vulnerabilities privately according to [SECURITY.md](SECURITY.md).

## Help improve ReelRadar

Try the local demo, then [share first-run feedback](https://github.com/ddsky-in/Reel-Radar/issues/new?template=first-run-feedback.yml). Tell us what worked, where setup was confusing, and what would make your research workflow easier. Remove personal details, keys and private data from screenshots and logs.

For bugs, feature ideas and contributions, see [CONTRIBUTING.md](CONTRIBUTING.md).

## Development

Next.js, React, TypeScript, Tailwind CSS and Supabase. From a clean checkout:

```sh
npm ci
npm run check:public
npm run lint
npm run typecheck
npm test
npm run build
```

The public-distribution guard is designed for a clean checkout without generated credentials or local demo files. Tests use embedded PostgreSQL through PGlite with emulated Supabase Auth; they do not replace hosted Supabase, Deno or concurrent-server validation. The build uses Webpack for Windows compatibility. `npm start` serves a production build on loopback; stop it before rebuilding.

[Architecture](docs/architecture.md) · [Verification record](docs/verification.md) · [Publication checklist](docs/publishing.md) · [Third-party notices](THIRD_PARTY_NOTICES.md)

## License

[MIT](LICENSE). Independent of Instagram, Meta and Anthropic. Operators are responsible for permissions, platform terms, and rights to collected or transcribed content.
