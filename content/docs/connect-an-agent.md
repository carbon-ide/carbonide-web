# Connect an agent

Carbonide works with Claude, Codex and Cursor. Sign in to the ones you use, and they show up in the chat.

## How it works

Carbonide has no sign-in of its own. It asks each agent whether you are signed in, and never reads, stores or passes on your credentials. The start screen lists the agents under **Agents on this computer**, with the steps for the ones that are not ready.

If several are ready, a new thread uses the default model of the project, or else your last choice, or else the first one that is ready, in the order Claude, Codex, Cursor.

## Claude

Sign in with Claude Code, or set `ANTHROPIC_API_KEY` before you start Carbonide.

Carbonide brings the program that runs Claude. Only when that is missing does it use the `claude` on your `PATH`. A `claude` older than 2.1.326 runs chats, but cannot start [child threads](threads.md#child-threads). On Windows it must be `claude.exe`.

## Codex

Install Codex, then sign in:

```terminal
codex login
```

Carbonide does not change your Codex configuration.

## Cursor

Set `CURSOR_API_KEY`, or sign in through the Cursor SDK. The `agent login` sign-in does not count here.

> **Cursor and WSL**
>
> In WSL, `npm install` only adds the Linux files of Cursor. Start the Linux app to use it. Cursor does not start in the native Windows app there.

## What differs between them

| | Claude | Codex | Cursor |
| --- | --- | --- | --- |
| Shows usage limits | Yes | Yes | No |
| Goes back in its own session | Yes | Yes | No, it starts a new session with the earlier messages as text |
| Loads skills by itself | Yes | Yes | No |
| Edits in Supervised | Asks first | Asks first | Changes files only through commands that you approve |

## The model

Pick the model and its effort under the message field. Until you do, Carbonide sends no model, so the one from the agent's own settings applies. The picker shows this as “Set in Claude” or “Set in Codex”. For Cursor it says “Automatic”.

You can add a Claude or Codex model that is not in the list by its ID, under **More model options**.
