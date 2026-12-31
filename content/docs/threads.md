# Threads

A thread is one chat about one task. Each has its own agent and its own copy of the project, so several can work at once.

## Open and close threads

Start a thread with <kbd>Ctrl</kbd> <kbd>N</kbd>, or with the button next to the tabs at the top of the chat. Open threads have tabs there. A dot on a tab means that the thread works or needs you.

Closing a tab does not end the thread. It stays in the list under **Threads** in the sidebar, and its work goes on.

## The list

| Group | What is in it |
| --- | --- |
| Pinned | Threads that you pinned. Drag them to change their order. |
| Working | Threads whose agent works, that wait for you, that reached a usage limit, or whose message is not sent yet. |
| Done | Settled threads. |
| Snoozed | Threads that come back later. |

Each thread has one line about its state, such as “Needs your answer” or “1 file to review”. Archived threads are in a closed group at the end. The search looks at titles, branches and message text.

## Settle and snooze

A thread settles by itself after 7 days without use, unless you pinned it or chose **Never settle by itself**. A new message brings it back.

A snoozed thread comes back at the time you chose. It comes back earlier when the agent needs an approval or an answer, or when a turn fails. Most of these actions can be undone for 5 seconds.

## Fork a thread

Choose **Fork from here** under a reply to copy the conversation up to that point into a new thread. The fork starts from your project as it is now, without the edits of the first thread that you have not accepted.

## Side chats

A side chat is for a question that should not get in the way. Start a message with `/side`, or select a passage and choose **Ask in side chat**. It knows the conversation so far. Nothing goes back to the thread until you choose **Add result to thread**.

## Child threads

An agent can hand a task to another agent. That child thread has its own copy of the project and its own **Accept**. Type `@` and pick a model to say which one gets the task.

- The agent asks before it starts one, unless the thread is in **Full access**. **Always allow in this project** remembers your answer.
- A child never gets wider permissions than its parent, and cannot start children of its own.
- **Stop turn** on the parent stops its children too.

## Refer to another thread

Choose **Copy thread reference** in the thread tools and paste it into a message, or type `@` and pick a thread. The agent then gets the messages of that thread.

## Usage limits

When a thread reaches the limit of your account, you can resume it now, resume it when the limit resets, or snooze it until then. Pick the default in **Settings**. Carbonide can only resume by itself while it is open with that project.
