# Troubleshooting

What to do when something does not work. Details of a problem are often in the Console tab of the bottom panel.

## Start and open

| What you see | What to do |
| --- | --- |
| `npm install` fails or warns about Node.js | Check `node --version`. You need 22.13 or later, 24, or 26 and later. 23 and 25 do not work. |
| The project does not open | It must be a Next.js app with a `package.json`, or a new Git repository without code. |
| A clone finished, but no project opened | It is not a Next.js app. The folder stays on disk, and the message says where. |
| The folder of a project is missing | Your threads are still there. Put the folder back, or choose **Close project** in the **File** menu. |

## Agents

| What you see | What to do |
| --- | --- |
| No agent is listed | None is signed in. See [Connect an agent](connect-an-agent.md). |
| Cursor is not ready, but `agent login` worked | That sign-in does not count here. Set `CURSOR_API_KEY`, or sign in through the Cursor SDK. |
| Cursor does not start in the Windows app from WSL | Start the Linux app instead. |
| Claude cannot start child threads | Your `claude` is older than 2.1.326. Update it. |
| It is not known if the agent got a message | The connection closed. **Send again** sends it once more. Carbonide does not do that by itself. |
| The agent does not use a new skill or server of the project | It works in an earlier copy. Accept or discard its edits, or start a new thread. |

## Accept and Discard

| What you see | What to do |
| --- | --- |
| A program still runs and holds back Accept | The message names the program and its process number. End it yourself, then try again. |
| Carbonide asks to restart the background process | A Cursor session did not close. If you agree, every working agent ends. Their edits stay in their runs. |
| A run was accepted, but its copy is still there | Something changed in the copy after your review. Look at it, then choose **Remove copy**. |
| The state of an Accept cannot be read | Restart Carbonide if the message says so. Otherwise you can only discard the run. |

## Map and briefs

| What you see | What to do |
| --- | --- |
| Folders instead of files | The project has more than 60 files. Open a folder to look inside. |
| “Brief out of date” on many cards | Ask an agent for all of them from the bar above the map. |
| The actions for briefs wait | Git is in the middle of a merge or a rebase. Finish it first. |

## Terminal

| What you see | What to do |
| --- | --- |
| The terminal cannot start | You opened the Windows app from WSL, where only the Linux files are installed. Start the Linux app. |
| Shortcuts do not work | The terminal has the focus and takes the keys. Press <kbd>Ctrl</kbd> <kbd>&#96;</kbd> to leave it. |

## Report a problem

[Open an issue](https://github.com/carbon-ide/carbonide-app/issues) on GitHub. Say what you did, what you expected, and which system you use. If the app reported a crash, the newest file in the `logs` folder helps. Read it before you post it, because it can contain names of your files. [Where data is stored](where-data-is-stored.md) says where that folder is.
