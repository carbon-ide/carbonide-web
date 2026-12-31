# Tests

Run the test script of your project and open a failure at the right line.

## Run your tests

Choose **Run tests** in the **Tests** tab of the bottom panel. It runs the `test` script in your `package.json`, with the package manager of the project and your own shell. Nothing else starts it.

## Read the results

For Vitest and Jest, the tab lists the tests by file. Choose a failure to open its file at the line. The name of the tab shows how many tests there are, and in red how many failed.

| Your script | What you see |
| --- | --- |
| `vitest run` | The list of tests |
| `tsc && vitest run` | The list of tests |
| `vitest run && eslint .` | The output, and whether the script passed |
| `npm run test:unit` | The output, and whether the script passed |

The list needs the test runner to be the last command of the script. For such a run, Carbonide replaces the reporters in your Vitest configuration.

The tab also tells you when files changed since the run started.

## Send a failure to an agent

Choose **Add to chat** on a failure to attach it to your message. Agents see nothing of your tests without that.

## Stop

**Stop** ends the script with everything it started. Closing the project, reloading the window and quitting end the tests too, without a question.
