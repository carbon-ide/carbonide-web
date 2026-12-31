# Write to an agent

The message field does more than send text. Add files and lines, steer an agent while it works, or go back to an earlier message.

## Send a message

<kbd>Enter</kbd> sends and <kbd>Shift</kbd> <kbd>Enter</kbd> adds a line. A turn starts only when you send a message, never because of a Git update or another change in the project.

Under the message you pick the model, its effort and the [permissions](permissions.md). The plus next to **Send** opens **More options**, with attachments, drafts and other ways to send.

## Add context

| Type | To add |
| --- | --- |
| `@` | A file, the path of the project, another thread, or a model |
| `$` | A skill, such as `$update` |
| `/` | A command. See [Chat commands](shortcuts-and-commands.md#chat-commands) |

Paste or drag files into the field to attach them. A very long paste becomes a text file. To point at code, pick lines in a file and choose [Ask about line](the-map.md#ask-about-lines). To send output from the terminal, select it and choose **Add to chat**.

## While the agent works

You can write while an agent is busy. The message then does one of two things:

- **Queue.** It waits and goes out when the turn ends. You can edit, remove or send it before that.
- **Steer.** It joins the running turn, when the agent supports that.

Pick the default in **Settings**. <kbd>Ctrl</kbd> <kbd>Shift</kbd> <kbd>Enter</kbd> does the other one. After you stop a turn, or after an error, the queue waits until you choose **Resume**.

## Stop and go on

<kbd>Escape</kbd> or **Stop turn** stops the agent. After an error, **Retry** sends the message again, or asks the agent to go on if it had already begun.

## Change the model

You can change the model or the agent in the middle of a thread. The messages stay on screen. Another model of the same agent goes on in the same session. Another agent, or a model with a smaller context window, starts a new session that gets your first request and the latest messages as text.

To compare models, tick several in the picker. Each one gets your next message in a thread of its own.

## Quote, cite and comment

**Quote** under a reply takes the selected text, or all of it, into your next message. **Cite** does the same for a plan. In changed files, **Comment** adds a review comment, and all comments go out together with your next message.

## Read what the agent did

Each command, edit and search has a short line, such as “Ran npm test, 12 passed”. Open it to see the full command, the output and the changes. **Tool calls** in the thread tools hides the lines you do not need. Approvals, questions and errors always show.

## Go back to an earlier message

**Edit from here** removes a message and everything after it, and puts its text back in the field. It can also put the files of the agent's copy back as they were before that message. Your own project does not change.

## Drafts

<kbd>Up</kbd> and <kbd>Down</kbd> bring back earlier messages. **Stash** in **More options** puts a draft and its attachments aside, also across restarts.
