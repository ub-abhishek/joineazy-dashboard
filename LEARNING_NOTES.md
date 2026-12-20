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
## Step 3–4: Git repo + Tailwind CSS

**What we did and why**
- Made the project a Git repo so every working step is saved as a commit.
- Added Tailwind CSS so I can style elements with small ready-made classes
  instead of writing separate CSS files.

**Commands I ran**
```
git init                                  # make this folder a Git repo
git add .                                 # stage all changed files
git commit -m "message"                   # save a snapshot
git status                                # see what's changed / untracked
npm install tailwindcss @tailwindcss/vite # install Tailwind + Vite plugin
rm src/App.css                            # delete a file (permanent!)
ls src                                    # list files in a folder
```

**Key code**
```js
// vite.config.js
import tailwindcss from '@tailwindcss/vite'  // load the Tailwind plugin
export default defineConfig({
  plugins: [react(), tailwindcss()],         // Vite runs React + Tailwind
})
```
```css
/* src/index.css */
@import "tailwindcss";   /* pulls in all Tailwind classes */
```
```jsx
// src/App.jsx
function App() {                       // a component = function returning JSX
  return (
    <div className="min-h-screen bg-slate-100 p-8">   {/* full height, grey bg, padding */}
      <h1 className="text-3xl font-bold text-blue-600">Assignment Dashboard</h1>
    </div>
  )
}
export default App                     // lets main.jsx import and show it
```

**New terms**
- Repository (repo): a folder whose history Git tracks.
- Staging area: changes picked with `git add`, waiting to be committed.
- Untracked file: exists in the folder but Git isn't saving it yet.
- Tailwind CSS: utility classes, each doing one style job (e.g. `p-8` = padding).
- Plugin: an add-on that extends a tool (here, Vite).
- Component: a function that returns JSX (what shows on screen).
- JSX: HTML-like code written inside JavaScript.
- className: JSX's version of `class` (`class` is reserved in JS).
- export default: makes a component usable in other files.
- Hot reload: Vite updates the page automatically when I save.
- Parse error: code that breaks the language's grammar, so it can't be read.
- Stack trace: list of functions running when an error happened.

**Mistakes and fixes**
- Typed `sudo dng install` → "command not found". It was a typo; the right
  command is `dnf`. Lesson: "command not found" → check spelling first.
  - Created the notes file after committing, so it wasn't saved. `git status`
  showed it as "untracked". Fixed by committing it separately.
- `node -v` said "not found" in VS Code's terminal: my VS Code is a Flatpak,
  and its sandbox can't see system Node. Fix: run npm commands in the Fedora
  Terminal.
  - PARSE_ERROR "Expected corresponding JSX closing tag for 'p'" at App.jsx:5.
  I typed </p1> instead of </p>. JSX needs every tag closed with the exact
  same name. Read the file:line:column in the error first.

  ## Step 5: Seed users + mock login (state)

**What we did and why**
- Made `src/data/users.js` with 2 admins and 5 students (seed data), each with
  a unique id so other data can refer to users by id.
- Built a login screen: click a user to log in, Log out to go back.
- Used state (`useState`) to remember who is logged in.

**Key code**
```jsx
import { useState } from "react"
const [currentUser, setCurrentUser] = useState(null) // null = nobody logged in

if (currentUser === null) {               // conditional rendering
  return ( /* login screen */ )
}

{users.map((user) => (                    // turn each user into a button
  <button
    key={user.id}                          // unique key for list items
    onClick={() => setCurrentUser(user)}   // log in as this user
  >
    {user.name} ({user.role})
  </button>
))}

<button onClick={() => setCurrentUser(null)}>Log out</button>
```

**New terms**
- Seed data: starting data written by hand.
- State: data React remembers; changing it re-draws the component.
- Setter (setCurrentUser): the only way to change state.
- Hook: built-in function starting with `use` (useState gives memory).
- Array destructuring: `const [a, b] = ...` names two returned values.
- .map(): makes a new array by transforming each item (data → buttons).
- key: unique id React needs on each item in a list.
- onClick: click handler written directly on the element.
- Conditional rendering: showing different JSX depending on state.
- `{ }` in JSX: run JavaScript and show the result.

**Known limitation (fixed next step)**
- Refreshing logs me out because state lives only in memory.

## Step 6: Remember login with localStorage + useEffect

**What we did and why**
- State is wiped on refresh, so we also save the logged-in user's id in
  localStorage, which survives refreshes.
- On startup, useEffect reads the saved id and logs that user back in.
- Added a loading state while checking storage.

**Key code**
```jsx
const [isLoading, setIsLoading] = useState(true)   // checking storage?

useEffect(() => {                                   // runs once after first draw
  const savedId = localStorage.getItem("currentUserId")      // "s3" or null
  if (savedId !== null) {
    const savedUser = users.find((user) => user.id === savedId) // or undefined
    if (savedUser !== undefined) setCurrentUser(savedUser)
  }
  setIsLoading(false)
}, [])                                              // [] = run only once

function handleLogin(user) {
  setCurrentUser(user)                              // update screen
  localStorage.setItem("currentUserId", user.id)    // remember
}
function handleLogout() {
  setCurrentUser(null)
  localStorage.removeItem("currentUserId")          // forget
}
```

**New terms**
- localStorage: browser storage per website that survives refreshes. Text only.
- setItem / getItem / removeItem: save / read / delete a key.
- Origin: protocol + host + port. Apps on the same localhost port share localStorage.
- useEffect: hook that runs code after React draws the component.
- Dependency array `[]`: when the effect re-runs; empty = once.
- .find(): first item that matches, or undefined.
- Loading state: what to show while data is being fetched.

**Mistakes and fixes**
- The login didn't survive a refresh. My App.jsx was still the old version:
  the Step 6 code was never pasted in. Lesson: if nothing changes, check that
  the new code is actually in the file and saved.
- DevTools showed `token` and `user` keys from an older project on the same port.