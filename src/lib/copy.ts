export const tagline = "Visualize your agent’s work, in realtime";
export const githubOrgUrl = "https://github.com/carbon-ide";
export const githubRepoUrl = `${githubOrgUrl}/carbonide-app`;

export const installLines = [
  `git clone ${githubRepoUrl}`,
  "cd carbonide-app",
  "npm install",
  "npm run launch",
];
export const installCommands = installLines.join("\n");
