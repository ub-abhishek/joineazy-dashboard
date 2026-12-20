# Learning Notes – Joineazy Assignment Dashboard

## Step 1–2: Setup (Node.js, Git, Vite + React)

**What we did and why**
- Installed Node.js (runs JavaScript outside the browser) and npm (downloads packages).
- Set my Git name and email so commits are signed by me.
- Created a React project with Vite, which makes the starter files and runs a dev server.

**Commands I ran**
```
sudo dnf install nodejs git        # install Node.js + Git on Fedora
node -v / npm -v / git --version   # check they are installed
git config --global user.name "Abhishek UB"
git config --global user.email "ubabhishek@gmail.com"
npm create vite@latest joineazy-dashboard -- --template react
cd joineazy-dashboard
npm install      # download packages listed in package.json into node_modules
npm run dev      # start dev server at http://localhost:5173
```
Choices in the Vite setup: linter = ESLint, DevTools = No, install and start now = No.

**New terms**
- Node.js: runs JavaScript on my computer, not just in a browser.
- npm: Node Package Manager. Downloads code libraries (packages).
- Package: reusable code someone else wrote (e.g. React).
- package.json: lists my project's packages and scripts.
- node_modules: folder where packages are downloaded. Not committed to Git.
- React: library for building UIs from reusable pieces called components.
- Vite: tool that creates the project and runs a fast dev server.
- Dev server: local web server that reloads the page when I save.
- localhost:5173: "this computer", on port 5173.
- Linter (ESLint): checks code for likely mistakes without running it.
- Git / commit: Git saves snapshots of my project; each snapshot is a commit.

**Mistakes and fixes**
- Typed `sudo dng install` → "command not found". It was a typo; the right
  command is `dnf`. Lesson: "command not found" → check spelling first.
  - Created the notes file after committing, so it wasn't saved. `git status`
  showed it as "untracked". Fixed by committing it separately.
- `node -v` said "not found" in VS Code's terminal: my VS Code is a Flatpak,
  and its sandbox can't see system Node. Fix: run npm commands in the Fedora
  Terminal.