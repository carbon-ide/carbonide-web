# Review changes

An agent works in its own copy of your project. Your files change only when you choose Accept.

![The way of a change, from your project to the agent and back.](figure:way)

## How a change reaches you

1. You send a message. Carbonide makes a copy of the project for the agent: a Git worktree, or a plain copy when the project is not in Git.
2. The agent edits files and runs commands in that copy. Your project, the map and your briefs stay as they are.
3. When the turn ends, a box under the messages lists the changed files with their added and removed lines.
4. You look at the changes, and choose **Accept** or **Discard** for the whole run.

Later messages go on in the same copy until you accept or discard. After that, the next message starts a new one. Carbonide never commits for you.

> **The copy limits what an agent changes, not what it can read**
>
> When you open a folder inside a larger repository, the copy holds the whole repository, and the agent can read files outside the folder you opened.

## Look at the changes

![The changes in components/Button.tsx.](figure:changes)

| Where | What you see |
| --- | --- |
| Show on map | The changed files as cards, next to the files they affect. |
| View changes | What changed during one turn. You find it under a message. |
| Open changes | The run compared with its last commit or with a branch, and its last 50 commits that are on no remote. |
| Changes in the sidebar | All files that wait for a review, sorted by thread. |

You can show changes in one column or two, search in them, and hide changes of whitespace. **Settings** has colors for color blindness.

## Write a comment

Click a line number in the changes or in a file, or choose **Comment**. Your comments wait in the message field and go to the agent with your next message.

## Accept

Accept combines the agent's edits with whatever you changed in the meantime, line by line. This is what happens when both of you changed the same file:

| What both changed | What you get |
| --- | --- |
| Different lines | Both changes. |
| The same block of lines | The agent's version of the block. The file you had is kept as a backup. |
| A file without lines, such as an image | The agent's version of the file. The one you had is kept as a backup. |

The run list names each replaced file and the folder with its backup. Files that Git ignores and that the run created are left out.

## Discard

Discard removes the copy and everything in it. Your project was never changed, so there is nothing to undo there. The one exception is a run whose Accept was interrupted: edits that already reached your files stay, and Carbonide names those files first.

## Go back to an earlier message

**Edit from here** on a message removes it and everything after it, and puts its text back in the message field. It can also put the files of the copy back as they were before that message. Your project does not change.

## When Accept is interrupted

If the app closes or the computer stops during an Accept, Carbonide finishes it at the next start, with exactly the edits you reviewed. If that is not possible, the run stays in the list, and you can accept it again or discard it.

> **A program can keep running**
>
> Carbonide ends the agent and what it started before it accepts or discards. On Windows, and with Cursor, a program left in the background may keep running. End it yourself before you choose.
