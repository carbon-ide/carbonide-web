# Work on the app

carbonide-app is the desktop app. It is written in TypeScript with Electron, React and XYFlow, and it is MIT licensed.

## Run it from the code

You need the same Node.js versions as in [Quick start](quick-start.md). `npm run dev` starts the app and reloads it while you edit.

```terminal
git clone https://github.com/carbon-ide/carbonide-app.git
cd carbonide-app
npm install
npm run dev
```

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the app with hot reload |
| `npm run launch` | Finds your system, prepares Electron and starts the app |
| `npm test` | Runs the unit tests |
| `npm run typecheck` | Checks the types of all parts |
| `npm run build` | Compiles everything to `out/` |
| `npm run preview` | Starts the production build |
| `npm run build:skills` | Rebuilds the script that agents use to write briefs |

## How the parts fit together

The window has no access to Node. It talks to the main process through a small bridge, and the main process passes the heavy work to the host.

![The processes of the app. Carbonide starts the host again when it stops by itself.](figure:processes)

## Folders

| Folder | What is in it |
| --- | --- |
| `src/main` | The window, dialogs, terminals, tests, and the messages between the parts |
| `src/host` | Reads the project, watches files, and runs the agents |
| `src/preload` | The bridge, known to the window as `window.carbonide` |
| `src/shared` | Types and messages that the parts share |
| `src/renderer` | The interface and the map |
| `fixtures` | Sample projects for trying things and for tests |

The [full guide](https://github.com/carbon-ide/carbonide-app/blob/main/docs/guide.md) in the repository says which file does what.

## Before you open a pull request

- Run `npm test` and `npm run typecheck`.
- Take every color from the theme. A test fails when a component has a fixed color.
- After a change to the brief code, run `npm run build:skills` and commit the result.
- After a change to a brief skill, raise `version` in both `SKILL.md` files.
