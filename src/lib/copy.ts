export const tagline = "Visualize your agent’s work, in realtime";
export const githubRepoUrl = "https://github.com/carbon-ide/carbonide-app";

export const installLines = [
  `git clone ${githubRepoUrl}`,
  "cd carbonide-app",
  "npm install",
  "npm run launch",
];
export const installCommands = installLines.join("\n");
