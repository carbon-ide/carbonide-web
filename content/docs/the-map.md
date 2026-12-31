# The map

Every file in your project is a card, and lines show which files use each other. The map updates when you save.

![The sample project on the map. An agent changed Button.tsx, and the change waits for your review.](figure:map)

## Read a card

| | Part | What it tells you |
| --- | --- | --- |
| 1 | Title | The route, the method, or the main function of the file, such as `/about`, `GET POST /api/hello` or `greet(name)`. |
| 2 | File name | The file that the card stands for. |
| 3 | Brief | One line that says what the file is for. Without a brief you see the first sentence of the doc comment, or else “No brief yet”. |
| 4 | Line | One file uses the other. Here the home page uses `greet`. |
| 5 | Changed file | An agent changed it. Lines to it get an arrow and another color, and its changes open on the map. |

A card says **Brief out of date** once its code changed and then stayed the same for 30 seconds. Choose **Still correct** to keep the line, or ask your agent for a new one. See [Briefs](briefs.md) for how they are written and saved.

## Follow the lines

Lines run at right angles and show which file uses which. Open a card to see its file in a tab. At the side you see what the file does, what it uses, and what uses or wraps it.

Drag a card to give it another place. Carbonide remembers the places for each project in its own app data, so your repository stays clean.

## See what a change touches

When an agent is done, its changed files open on the map with their edits. Choose **This change** above the map to hide everything else. What stays is the changed files, the files they use, and the files that use them.

> **Accept counts for the whole run**
>
> Accept and Discard on the map do the same as in the chat. They cover every file of the run, so the button says how many files that is.

## Large projects

With more than 60 files, folders become cards. The number on a line says how many links it stands for. Open a folder to look inside, and use the path above the map to go back.

![Folders as cards. Twelve links go from app to components.](figure:folders)

## Ask about lines

Open a file from its card and pick the lines you mean. Click a line, drag over more, or use the arrow keys with Shift. Then choose the button, or press Enter, and the lines go along with your next message.

![Line 9 of app/page.tsx is picked and ready to send.](figure:lines)

## Move with the keyboard

| Keys | What it does |
| --- | --- |
| <kbd>Up</kbd> <kbd>Down</kbd> <kbd>Left</kbd> <kbd>Right</kbd> | Go from card to card |
| <kbd>Enter</kbd> | Open the card |
| <kbd>Shift</kbd> <kbd>Arrow</kbd> | Move the card |
| <kbd>+</kbd> or <kbd>-</kbd> | Zoom in or out |
| <kbd>0</kbd> | Show the whole map |

## Coming next

- **Agent feature preview.** New parts show up on the map as outlines, and nothing is written until you say yes.
- **Infrastructure visualization.** The databases and servers that your code runs on, on the same map.
