export const githubRepoUrl = "https://github.com/carbon-ide/carbonide-app";

export const installCommands = [
  `git clone ${githubRepoUrl}`,
  "cd carbonide-app",
  "npm install",
  "npm run launch",
].join("\n");
