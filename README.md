# Joineazy — Assignment & Review Dashboard

A responsive React dashboard for students and professors to manage coursework, confirm submissions, and track class completion. This is a frontend-only internship assignment built with React, Vite, Tailwind CSS, and browser localStorage.

## Demo accounts

Use **Switch user** in the sidebar to change roles. No password or backend is required.

| Role | Demo users |
| --- | --- |
| Admin / Professor | ananya@joineazy.demo, rahul@joineazy.demo |
| Student | aarav@joineazy.demo, isha@joineazy.demo, kabir@joineazy.demo, meera@joineazy.demo, vivaan@joineazy.demo |

The seeded workspace opens as Aarav Sharma. Sample Drive links are placeholders and can be replaced with real assignment folders.

## Features

- Mock role switching with two admins and five students.
- Students see only assignments assigned to them, with status, due date, description, and submission link.
- Two-step submission confirmation; confirmed submissions persist after refresh.
- Admins see only assignments they created and can create, edit, and delete them.
- Assign tasks to all students or selected students.
- Per-assignment class completion progress and student overview.
- Search, status filtering, due-date sorting, overdue highlighting, responsive layout, and dark mode.
- Confirmation prompts, keyboard Escape handling for the assignment form, and accessible form labels.

## Setup

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Create a production build with `npm run build` and preview it using `npm run preview`.

## Tech stack

React, Vite, Tailwind CSS, JavaScript, Lucide icons, and browser localStorage.

## Project structure

```text
src/
  components/     Reusable sidebar, topbar, progress bar, and assignment form
  context/        Shared user, assignment, and theme state
  data/           Seed demo users and assignments
  App.jsx         Dashboard views and page-level interactions
  main.jsx        React entry point
  styles.css      Responsive styling and dark theme
```

## Architecture notes

- `AppProvider` owns the active demo user, assignment collection, and theme. It hydrates from and writes to `localStorage`.
- Student views are restricted to assignments whose `assignees` contain the active student's ID.
- Admin views are restricted to assignments whose `creatorId` matches the active admin.
- Assignment records use stable IDs, `creatorId`, `assignees`, and `submittedBy` arrays.
- There is intentionally no authentication service or backend. Role switching is a demonstration convenience, not a security boundary; data is local to the current browser.
