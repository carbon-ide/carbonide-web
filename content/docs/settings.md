# Settings

Every change counts at once and is remembered. Open the settings with Ctrl and comma, or from the File menu.

## Find a setting

The search at the top looks through all sections. **Permissions** is only there while a project is open.

| Section | What you find there |
| --- | --- |
| Appearance | Mode, themes, code font, text size, and a button that resets the panel sizes |
| Chat | Markdown while you type, queue or steer, what a screen reader reads, and how changes look |
| Terminal | Reading the terminal to a screen reader |
| Permissions | The mode for new chats in this project, and whether agents may start child threads without asking |
| Threads | What happens at a usage limit, and how threads get their titles |
| Shortcuts | The key that sends, keys for the effort, and all chat shortcuts |
| Tools | MCP servers, and the skills of the open project |

## Window and panels

Drag the edge between two panels to change their size. A double-click on the edge brings back the default. Carbonide remembers the sizes for each project.

A panel closes when you drag it far below its smallest size. Its button in the title bar brings it back.

## Accessibility

- **Text size** changes the whole window.
- **Chat** can read agent messages and the current step to a screen reader, and show the status of the chat in the window title.
- **Show changes in blue and orange** replaces the usual colors, for color blindness.
- The map, the panels and the thread list all work with the keyboard. See [Shortcuts and commands](shortcuts-and-commands.md).

## Thread titles

A title comes from your first message. To let a model write titles, enter an address that takes OpenAI-style chat completions. It must be on your own computer, or use `https` with your own key.

Enter the name of the environment variable that holds the key, not the key itself. The name must end in `_API_KEY`.
