# Briefs

A brief is one line that says what a piece of code is for. You read it on the map, and agents can read it too.

## What a brief looks like

Files, functions, classes, features and capabilities can each have one. A brief has at most 60 characters, for example “Builds the greeting for a visitor”.

They are saved in your project under `.carbon/briefs`. Commit them, so your team and your agents have the same ones.

## What the marks mean

| On the card | What it means |
| --- | --- |
| The brief | It fits the code as it is now. |
| “No brief yet” | There is no brief and no doc comment. With a doc comment, the card shows its first sentence. |
| “Brief out of date” | The code changed, and then stayed the same for 30 seconds. |

A mark never starts an agent. It waits until you do something about it.

## Let an agent write them

The bar above the map can ask for the brief of the file you used last, or for everything on the map that is missing or out of date. The request goes to the open chat. It contains paths and names, never code, and covers at most 20 files, features and capabilities at a time. Ask again for the next ones.

The agent works in its own copy, so the briefs change when you accept.

If a brief is out of date but still true, choose **Still correct**. That needs no agent.

## Write one yourself

Carbonide never deletes or replaces a line that a person wrote. When you rename code, its brief moves along.

## The brief skills

Agents learn how to write briefs from two skills. Carbonide asks once per project whether it may add them, and shows every file with its exact text first. Nothing is written before you say yes.

| File | Who reads it |
| --- | --- |
| `.carbon/skills/update/`, `.carbon/skills/initialize/` | Any agent that is sent there |
| `AGENTS.md` | Codex, Cursor, and Claude Code when there is no `CLAUDE.md` or `CLAUDE.local.md` |
| `.claude/rules/carbonide-briefs.md` | Claude Code |

In `AGENTS.md`, Carbonide only touches the block between its own markers. It never edits `CLAUDE.md`, and never stages or commits anything.

To change your mind later, open the command palette and choose **Add brief skills**, **Update brief skills** or **Remove brief skills**. Removing them keeps your briefs.
