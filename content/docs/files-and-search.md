# Files and search

Look around in your project from the sidebar. Files open read-only, because agents do the editing.

## The file tree

**Files** in the sidebar shows your project. Files that wait for a review are marked with their added and removed lines. If several runs changed the same file, it has a row for each run, and a click opens the version of that run.

In a project with more than 10,000 files and folders, the rest loads when you open a folder or choose **Show more files**.

## Open files

A file opens in a tab next to the map. At the side you see what the file does, what it uses, and what uses or wraps it. For a changed file you can switch between the version of the run and the one in your project.

Your open files come back the next time you open the project. To change a file, write a comment or a message to an agent.

## Previews

Markdown, JSON, HTML, CSV, PDF and ZIP files have a preview. HTML runs no scripts and loads nothing from the internet.

A click on a file name with a line number in a reply, such as `app/page.tsx:12`, opens the file at that line.

## Search the project

**Search** in the sidebar finds text in your files, with options for matching case and whole words. A click opens the file at that line.

It leaves out what Git ignores, binary files, links, and files over 2 MB, and shows up to 1,000 lines.

## Command palette

<kbd>Ctrl</kbd> <kbd>K</kbd> opens the command palette. It has the commands of the menus, except the ones under **Edit**, and it finds threads by title, branch and message text.
