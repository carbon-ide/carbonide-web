# Terminal

Your own shell, in the folder of the open project. You can have up to 20 terminals per project.

## Open one

<kbd>Ctrl</kbd> <kbd>&#96;</kbd> shows or hides the terminal, also on macOS. The list at the right of the panel has all terminals of the project. A green dot marks one with a running program.

A terminal is called after the program it runs. Double-click its name or press <kbd>F2</kbd> to rename it.

## Copy, paste and search

| Keys | What it does |
| --- | --- |
| <kbd>Ctrl</kbd> <kbd>Shift</kbd> <kbd>C</kbd> | Copy. <kbd>Cmd</kbd> <kbd>C</kbd> on macOS |
| <kbd>Ctrl</kbd> <kbd>Shift</kbd> <kbd>V</kbd> | Paste. <kbd>Cmd</kbd> <kbd>V</kbd> on macOS |
| <kbd>Ctrl</kbd> <kbd>Shift</kbd> <kbd>F</kbd> | Search the output. <kbd>Cmd</kbd> <kbd>F</kbd> on macOS |
| <kbd>Ctrl</kbd> <kbd>Click</kbd> | Open a link in the browser. <kbd>Cmd</kbd> <kbd>Click</kbd> on macOS |

On Windows, <kbd>Ctrl</kbd> <kbd>V</kbd> pastes too, and <kbd>Ctrl</kbd> <kbd>C</kbd> copies when something is selected. Carbonide asks before it pastes several lines, unless the program takes them as one text.

## Send output to an agent

Agents cannot read a terminal or type in it. Select a part of the output and choose **Add to chat** to attach it to your message.

## When you close it

Programs keep running while the panel is hidden. If a program still runs when you close the terminal, the project or the app, Carbonide asks first, and then stops it with everything it started.

A program that detached itself, such as the server of `tmux`, keeps running. Reloading the window ends all terminals.

## Keys and secrets

The shell gets every key it can use, so the shortcuts of the window work again once the focus is elsewhere.

API keys that Carbonide uses for agents or thread titles are not passed to the shell.

## Screen readers

On Windows and macOS, the terminal is read out while a screen reader is in use. On Linux, turn on **Read the terminal to a screen reader** in **Settings**.
