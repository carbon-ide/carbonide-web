# Where data is stored

Carbonide keeps its own data on your computer, outside your project. Only briefs and their skills go into the project.

## Carbonide's user folder

| System | Folder |
| --- | --- |
| macOS | `~/Library/Application Support/carbonide-app` |
| Windows | `%APPDATA%\carbonide-app` |
| Linux | `~/.config/carbonide-app` |

| What | Good to know |
| --- | --- |
| Settings and open projects | In `carbonide-state.json`. |
| Threads | One folder per project, with one file per thread. A damaged file is set aside, and the other threads stay. |
| Places of cards | One file per project. |
| Themes | In the `themes` folder. You can edit the files yourself. |
| Agent runs | The copies that agents work in, and the backups that Accept makes. |
| Secrets of MCP servers | In `mcp-secrets.json`, encrypted with the keychain of your system. |
| Logs | In the `logs` folder. Carbonide keeps the newest 10 crash reports there. They stay on this computer. |

## In your project

| Path | What it is |
| --- | --- |
| `.carbon/briefs` | Your [briefs](briefs.md). Commit them. |
| `.carbon/skills` | The brief skills, if you said yes to them. |
| `AGENTS.md` | A block between Carbonide's markers, if you said yes. |
| `.claude/rules/carbonide-briefs.md` | The same for Claude Code, if you said yes. |

## In Git

Before each message, Carbonide saves the files of the agent's copy under `refs/carbonide/checkpoints` in your repository. That is how **Edit from here** can bring them back. Your branches get no commits from this.

Accept and Discard remove these saves with the run. Git frees the space later, by default after two weeks or more. In a project with large files, this can take as much space again as the files themselves.

## What leaves your computer

Carbonide itself sends your code nowhere. The agents you use send what they need to their own services, on your own plan. If you set up a model for thread titles, that address gets the text it needs for a title.

Carbonide never reads the files in which agents keep your sign-in.
