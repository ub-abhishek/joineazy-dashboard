# Assignment & Review Dashboard

A responsive dashboard where **students** track and confirm their assignment submissions and **professors** create assignments and follow each student's progress. Built with **React** and **Tailwind CSS** for the Joineazy Frontend Intern Assignment (Task 1).

- **Live demo:** https://joineazy-dashboard-abhishek.netlify.app/
- **Demo video:** https://drive.google.com/file/d/1E5YCZFoH9ll7ycC9riTeQM_SStcoKtjJ/view?usp=sharing

## Features

**Login and roles**
- Mock login: pick one of the seeded users (2 professors, 5 students). No password is needed.
- The logged-in user is remembered after a page refresh.
- Each user sees only their own data.

**Student view**
- List of assignments given to them: title, description, due date, status and Drive link.
- Two-step submission: **"Yes, I have submitted"**, then an **"Are you sure?"** dialog, then the status changes to **Submitted**.
- Progress indicator such as "1 of 3 submitted (33%)".
- Filter by All / Pending / Submitted. Sorted by due date. Overdue assignments are highlighted in red.

**Professor (admin) view**
- Create, edit and delete assignments, including the Drive link. Delete asks for confirmation.
- Assign to **all students** or to **selected students**.
- For each assignment: every assigned student's status and a class completion progress bar.
- An overall class progress bar across all of the professor's assignments.
- Professors see only the assignments they created.

**General**
- Responsive on mobile and desktop.
- Data is saved in `localStorage` and survives a page refresh.
- Loading state (spinner), empty states ("No assignments yet."), and an error state with a **Reset data** button if saved data is damaged.
- Form validation with clear messages.

## Demo users

| Name | Role |
|---|---|
| Prof. Bismin | Professor |
| Prof. Vipin | Professor |
| Abhishek | Student |
| Abhinav | Student |
| Bianca | Student |
| Alen Joseph | Student |
| Abhijith | Student |

## Tech stack

- [React](https://react.dev/) (with hooks: `useState`, `useEffect`)
- [Tailwind CSS](https://tailwindcss.com/) v4
- [Vite](https://vite.dev/) for the dev server and build
- `localStorage` for data (no backend)
- ESLint for code checks
- Deployed on Netlify

## Setup

You need [Node.js](https://nodejs.org/) version 20.19 or newer.

```bash
git clone https://github.com/ub-abhishek/joineazy-dashboard.git
cd joineazy-dashboard
npm install
npm run dev
```

Then open http://localhost:5173.

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server with hot reload |
| `npm run build` | Build the production files into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Check the code with ESLint |

To start again with the original sample data, delete the `assignments` key in your browser's DevTools (Storage / Application → Local Storage) and refresh.

## Folder structure

```
src/
├── main.jsx              Entry point: renders <App /> into index.html
├── index.css             Loads Tailwind
├── App.jsx               Holds all app state and every data-changing function
├── data/
│   ├── users.js          Seeded users (2 professors, 5 students)
│   └── assignments.js    Seeded assignments
├── utils/
│   ├── storage.js        Load and save assignments in localStorage (JSON)
│   └── dates.js          Today's date, date formatting, overdue check
└── components/
    ├── LoginPage.jsx             Mock login (choose a user)
    ├── Header.jsx                App name, current user, Log out
    ├── StudentView.jsx           Student dashboard: progress, filters, list
    ├── StudentAssignmentCard.jsx One assignment + two-step submission
    ├── AdminView.jsx             Professor dashboard: progress, form, list
    ├── AdminAssignmentCard.jsx   One assignment + each student's status
    ├── AssignmentForm.jsx        Create / edit form with validation
    ├── ProgressBar.jsx           Reusable "x of y" bar
    ├── EmptyState.jsx            Reusable empty-list message
    └── ConfirmDialog.jsx         Reusable "Are you sure?" dialog
```

## Component architecture

```
App                      state: currentUser, assignments, isLoading, error
├── LoginPage            when nobody is logged in
└── Header + StudentView or AdminView (chosen by the user's role)
     StudentView  → ProgressBar, filter buttons, EmptyState, StudentAssignmentCard → ConfirmDialog
     AdminView    → ProgressBar, AssignmentForm, EmptyState, AdminAssignmentCard → ProgressBar, ConfirmDialog
```

- **Data flows down, actions flow up.** `App` owns the data and passes it down as props. Child components never change data themselves. They call functions passed in as props (`onSubmit`, `onCreate`, `onUpdate`, `onDelete`), and `App` makes the change.
- **One place for every change.** Submitting, creating, editing and deleting all finish by calling `updateAssignments()`, which updates React state and saves to `localStorage` together, so the screen and the saved data can't get out of sync.
- **Local UI state stays local.** For example, whether a card's confirmation dialog is open lives in that card. Whether the form is open lives in `AdminView`.
- **Reusable pieces:** `ProgressBar`, `EmptyState` and `ConfirmDialog` are used by both views.

## Data model

```js
// User (fixed seed data)
{ id: "s1", name: "Abhishek", role: "student" }   // role: "student" | "admin"

// Assignment (saved in localStorage under the key "assignments")
{
  id: "as1",
  title: "Python Basics Worksheet",
  description: "Solve the 10 problems on loops and lists.",
  dueDate: "2026-12-28",            // YYYY-MM-DD
  driveLink: "https://drive.google.com/",
  createdBy: "a1",                  // professor's id
  assignedTo: ["s1", "s2", "s3"],   // student ids
  submittedBy: ["s2"]               // student ids who confirmed
}
```

The logged-in user's id is saved under the key `currentUserId`.

## Key design decisions

- **Status is calculated, not stored.** A student has submitted if their id is in `submittedBy`. There is no separate status field that could disagree with it.
- **Users are referenced by id**, not copied into assignments, the same way a database would link tables.
- **Ownership by `createdBy`** makes "professors see only their own assignments" a single filter.
- **Editing keeps the data consistent.** If a professor removes a student from an assignment, that student's submission is removed too, so progress never shows more submissions than students.
- **Props instead of Context or Redux.** The app is small (data goes at most two levels down), so props keep it simple and easy to follow.
- **Storage is isolated in `utils/storage.js`.** Replacing localStorage with a real API would mostly mean rewriting those two functions.
- **A short simulated loading delay (500 ms)** so the loading state behaves like it would with a real API.
- **Dates are stored as `YYYY-MM-DD` text.** This matches `<input type="date">` and sorts and compares correctly as text.
- **Mobile-first Tailwind.** Base styles target phones; `sm:` classes add two-column layouts on larger screens.

## Limitations

- The login is a mock: anyone can choose any user, and there are no passwords.
- `localStorage` belongs to one browser on one device, so changes are not shared between users or devices.

## Possible improvements

- A real backend and database, plus real authentication.
- React Router for separate pages and shareable URLs.
- Context API for shared state as the app grows.
- TypeScript and automated tests (Vitest + React Testing Library).
- Students attach their Drive file link when they confirm a submission.

## Acknowledgements

I was new to React when I started this project. I used an AI assistant (Claude) as a tutor while setting up the project and building the first features, and to help write parts of the component code. I have gone through all of the code and can explain and change any part of it.
