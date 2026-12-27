# Set up ReelRadar with any AI coding agent

ReelRadar's local demo works without Instagram login, a database account, an API key or live provider requests. The coding agent itself requires its own access and may have usage charges.

## Before you begin

Install Git and Node.js 22+ (includes npm). Use a fresh local checkout; never point an agent at a production installation. Open a terminal:

```sh
git clone https://github.com/ddsky-in/Reel-Radar.git
cd Reel-Radar
```

Choose an agent below. Set up the agent through its official instructions and sign in if required. Open the cloned repository as its workspace. Use normal permission prompts, not unrestricted approval modes.

| Agent | Getting started | Repository guidance |
| --- | --- | --- |
| ChatGPT / OpenAI Codex | [Codex CLI](https://learn.chatgpt.com/docs/codex/cli); start `codex` in the checkout | [AGENTS.md](../AGENTS.md) and [setup skill](../.agents/skills/reelradar-setup/SKILL.md) |
| Claude Code | [Claude Code quickstart](https://code.claude.com/docs/en/quickstart); start `claude` in the checkout | [CLAUDE.md](../CLAUDE.md) |
| Google Antigravity / Gemini CLI | [Antigravity](https://antigravity.google/docs/overview/); open the folder or start `agy` if the CLI is installed. For existing Gemini CLI installations, start `gemini`. | [GEMINI.md](../GEMINI.md), [AGENTS.md](../AGENTS.md) and the shared setup skill |
| Cursor / compatible editor agent | Open the cloned folder in the desktop editor and choose its local agent. [Project rules guide](https://prod.cursor.com/blog/agent-best-practices). | [Project rule](../.cursor/rules/reelradar.mdc) and [AGENTS.md](../AGENTS.md) |
| GitHub Copilot | Open the folder in an IDE with [GitHub Copilot](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/customize-copilot/configure-custom-instructions/add-repository-instructions-in-your-ide) enabled and choose local agent mode if available. | [Copilot instructions](../.github/copilot-instructions.md) |
| Other AI coding agents | Open the local checkout, then provide the universal prompt below. | [AGENTS.md](../AGENTS.md) and [setup skill](../.agents/skills/reelradar-setup/SKILL.md) |

If an agent is chat-only or runs on a remote machine, ask it for local terminal commands instead. A remote agent's localhost is not necessarily your computer. Do not expose the synthetic demo via a public tunnel.

## One prompt for every agent

Copy the following into your chosen coding agent after opening the fresh checkout.

```text
Set up the ReelRadar synthetic demo from this repository on my local computer.
Read AGENTS.md and .agents/skills/reelradar-setup/SKILL.md.
Check Node.js 22+ and npm, then run npm ci and npm run demo:setup.
Do not read or overwrite existing environment files.
Start npm run dev on loopback only. In a separate terminal, run
npm run demo:verify after the server is ready. If you cannot keep
a process running, tell me the commands and which checks are still pending.
Report the local URL and whether each step passed. Use synthetic data only.
Do not enable live providers, ask for keys, or deploy, commit, push or publish.
Do not bypass permission prompts or print credentials or private data.
```

The portable [reelradar-setup skill](../.agents/skills/reelradar-setup/SKILL.md) provides the same workflow. Codex and Antigravity support repository skills in this location. For other agents, explicitly ask them to open the skill file; automatic discovery varies by version and interface.

## Verify the demo

Keep the development server running. Open a second terminal in the repository:

```sh
npm run demo:verify
```

The read-only check contacts the fixed loopback bootstrap endpoint on port 3000. It succeeds only if a demo response with a workspace is returned. It uses no credentials, follows no redirects, and prints no response data. It does not verify hosted or live provider integrations.

Open [http://localhost:3000](http://localhost:3000) yourself, explore the sample research workspaces and stop the server with Ctrl+C when finished.

## If something fails

- Missing prerequisites: install them yourself using the official [Node.js](https://nodejs.org/en/download) and [Git](https://git-scm.com/downloads) pages, then reopen your terminal.
- Existing environment file: preserve it and clone into a separate folder. Do not overwrite or copy it.
- Local server not ready: check the server terminal for the local ready URL; verify again after it starts. Do not terminate unrelated processes.
- Demo verification fails: check that the intended fresh demo is running on port 3000. Do not try to fix this by adding credentials or changing authorization.
- Agent cannot run commands or open localhost: use the manual [quick start](../README.md#quick-start).

Share setup feedback using the [first-run feedback form](https://github.com/ddsky-in/Reel-Radar/issues/new?template=first-run-feedback.yml). Remove private paths, account identifiers, API keys and private content before sharing logs or screenshots.
