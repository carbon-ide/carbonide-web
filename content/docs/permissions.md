# Permissions

You decide what an agent may do without asking. Whatever you pick, your own files change only when you accept.

## The four modes

Pick a mode under the message field. The chat offers only the modes that your agent enforces itself.

| Mode | What it means |
| --- | --- |
| Supervised | The agent asks before it changes files or runs commands. Claude and Codex may run a command that only reads without asking. New chats start here. |
| Auto-accept edits | The agent may edit files in its copy. It asks for anything beyond that. |
| Auto | The agent's own review decides what is fine, instead of you. |
| Full access | The agent asks for nothing. |

> **Full access reaches further than the copy**
>
> The agent works in a copy, but a command that it runs can still reach the rest of your computer. Use this mode only when you are fine with that.

## Answer a request

A request shows the whole command or path, and what it changes when Carbonide can tell.

- **Allow once** and **Deny** answer only this request.
- **Always allow** also allows the very same request later in this thread, until you change the mode or close Carbonide. You see it only when the agent says exactly which command or path it means.

If you type a reply while a request waits, the reply declines the request and goes to the agent.

## Set a default for a project

**Permissions** in **Settings** has the mode for new chats in the open project. It belongs to that folder. A default for one project never counts for another.

When you switch to an agent that does not have the mode you chose, the chat goes back to **Supervised**.

## Cursor

- **Supervised** asks before each command, deletion and MCP call. The Cursor SDK does not ask about file edits, web requests or image generation, so Carbonide turns those tools off in this mode. The agent changes files through commands that you approve.
- **Auto** uses Cursor's own review. A Cursor team admin can turn that review off, and Carbonide cannot see it. Choose **Supervised** if you need to be asked.
- MCP tools on your team's allowlist run without asking, also in **Supervised**.
- There is no **Auto-accept edits** for Cursor.

## Projects you do not trust yet

Hooks and MCP servers of a project can run commands. From a project, chat does not load the MCP servers or plugins of Claude and Cursor. Codex loads the servers in the project's `.codex/config.toml` only if you told Codex to trust the project.
