# Themes

Use a built-in theme, make your own, or bring one from VS Code.

## Choose a theme

Open **Appearance** in **Settings**. Pick a mode and one theme each for light and dark. In **System**, Carbonide follows your computer.

The arrow keys show a theme in the whole window, <kbd>Enter</kbd> chooses it, and <kbd>Escape</kbd> goes back. Carbonide Light, Carbonide Dark, Graphite and Docs are built in.

## Make your own

**New theme** starts from the current theme and opens it in a tab, with the colors on the left and the file on the right. The whole window wears it while you edit. You can copy the built-in themes, but not change them.

If text has too little contrast with its background, under 4.5 to 1, you get a warning. The theme is saved all the same.

You can also ask an agent for a theme in the chat.

## Bring one from VS Code

**Add from VS Code** takes a theme file, or a theme from a VS Code extension on this computer. It tells you how many colors it matched. The rest comes from Carbonide Light or Carbonide Dark. It runs no code of the extension and loads nothing from the internet.

## Share a theme

**Share** saves a copy of the file where you choose. To use a theme you got from someone, put it in the folder that **Open themes folder** shows.

## The theme file

A theme is a JSON file in the themes folder. Save it, and the open app changes at once.

```themes/kelp.json
{
  "name": "Kelp",
  "type": "dark",
  "extends": "carbonide-dark",
  "colors": { "app.background": "#0E1B1C", "text": "#E2EFEA" },
  "code": { "keyword": "#F2A6C0" },
  "changes": { "added": "#1F4A3B" }
}
```

| Field | What it does |
| --- | --- |
| `name` | The name you see in **Settings**. Required. |
| `type` | `light` or `dark`. Required. |
| `extends` | The theme that fills in the colors you leave out: `carbonide-light`, `carbonide-dark`, `graphite`, `docs`, or the name of another file without `.json`. |
| `colors` | The window and the map. |
| `code` | `keyword`, `string` and `function`. |
| `changes` | `added` and `removed`. |
| `terminal` | The 16 terminal colors, such as `ansiRed` and `ansiBrightRed`. |

Write a color as `#RGB` or `#RRGGBB`. A theme file can have up to 64 KB.

### Names in colors

| Part | Names |
| --- | --- |
| Backgrounds | `app.background`, `panel.background`, `raised.background`, `card.background`, `map.background` |
| Map | `map.grid`, `map.wire` |
| Text and lines | `text`, `text.muted`, `border` |
| Buttons and signals | `button`, `button.text`, `danger`, `needsYou` |

If a file is broken, the last working colors stay, and **Settings** says which value is wrong.
