# Skills and MCP servers

Give your agents more to work with: skills that tell them how to do something, and servers that bring extra tools.

## Skills

Type `$` in the message field to see the skills of the project and your own. Claude and Codex also load skills by themselves. Cursor does not, so name the skill you want.

**Skills in this project** in **Settings** turns a skill off for the open project. Claude and Codex then do not load it, and it disappears from the list.

## Add an MCP server

An MCP server gives agents extra tools, such as access to your issue tracker.

1. Open **Settings**, then **Tools**, then **MCP servers**.
2. Add the server. If it uses OAuth, choose **Sign in** and finish in your browser.
3. Send a message. The agent restarts with the new server and keeps the conversation.

Every session gets these servers, next to the ones the agent already has. Carbonide never changes the agents' own configuration files. Codex does not support servers that use SSE, so it works without those.

## Where secrets go

The values of environment variables and headers are encrypted with the keychain of your system. If there is no keychain, Carbonide does not save them.

## Servers from a project

| Agent | Servers and plugins from your own setup | From the project |
| --- | --- | --- |
| Claude | Loaded | Not loaded |
| Codex | Loaded | The servers in `.codex/config.toml`, if you told Codex to trust the project |
| Cursor | Not loaded | Not loaded |

A change in the project itself reaches an agent only with a new run, because it works in a copy. Accept or discard its edits first, or start a new thread.

## Pages from a tool

Some tools come with an interactive page. For servers that you added in **Settings**, Claude and Codex show it in the chat. The page runs apart from Carbonide, without network access. Carbonide asks you before the page sends a message, saves a file, or uses a tool that is not marked as read-only.
