# Quick start

Get Carbonide running, open a project, and review your first change from an agent.

> **Carbonide is in early development**
>
> It opens Next.js projects only, and you run it from its source code for now.

## What you need

- **Node.js** 22.13 or later, 24, or 26 and later. Odd-numbered releases such as 23 and 25 are not supported.
- **npm**, which comes with Node.js.
- **Git**, to get the code and to clone projects from GitHub.
- **Claude, Codex or Cursor**, if you want to work with an agent. You can look at the map without one.

## Install and start

Run these four commands in a terminal. The last one prepares the app for your system and opens it.

```terminal
git clone https://github.com/carbon-ide/carbonide-app.git
cd carbonide-app
npm install
npm run launch
```

### On Windows with WSL

The launcher asks whether to start the Linux app or the native Windows app. Name one to skip the question. Choose Linux if you want to use Cursor or the terminal, because `npm install` in WSL only adds their Linux files.

```terminal
npm run launch -- --linux
npm run launch -- --windows
```

## Open a project

Without a project, Carbonide shows the start screen. There are four ways in:

| Choose | What happens |
| --- | --- |
| New project | Describe what you want to build. Carbonide makes the folder in `~/projects`, runs `git init`, and sends your message to an agent. |
| Open a folder | Pick a Next.js app, or a new Git repository without code. You can also drop a folder on the window. |
| Clone from GitHub | Paste an `https` or `ssh` address. Git uses the sign-in it already has, and Carbonide never asks for a token. |
| Try the sample project | Opens a copy of a small Next.js app, so you can try things without risk. |

## Connect an agent

Carbonide uses the agents that you already have. It has no sign-in of its own and does not read their credential files. The start screen shows which ones are ready.

| Agent | How to connect it |
| --- | --- |
| Claude | Sign in with Claude Code, or set `ANTHROPIC_API_KEY`. |
| Codex | Install Codex and run `codex login`. |
| Cursor | Set `CURSOR_API_KEY`, or sign in through the Cursor SDK. The `agent login` sign-in does not count here. |

[Connect an agent](connect-an-agent.md) has the details for each one.

## Make your first change

1. On the start screen, choose **Try the sample project**. The map shows its files as cards.
2. Write in the chat on the right, for example: “Add a page at /contact that uses the Button component.”
3. The agent starts in its own copy of the project. A new chat is in **Supervised**, so it asks before it changes files or runs commands. Choose **Allow once** or **Deny**.
4. When it is done, a box under the messages lists the changed files. Choose **Show on map** to see them next to the files they affect.
5. Choose **Accept** to bring the changes into your project, or **Discard** to drop them. Until then your files stay as they were.

## If something goes wrong

| What you see | What to do |
| --- | --- |
| The project does not open | Check that the folder has a `package.json` and is a Next.js app. Other kinds of projects do not open yet. |
| You cannot send a message | No agent is signed in. Follow the steps under **Agents on this computer** on the start screen. |
| The terminal cannot start | You opened the Windows app from WSL. Start the Linux app instead. |

[Troubleshooting](troubleshooting.md) has more.
