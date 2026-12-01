# Book App Web

This is the canonical sample app for the GitHub Copilot app for Beginners course.

It is intentionally small so learners can focus on app workflows instead of backend setup. The app uses Vite, React, TypeScript, and Vitest.

Search by title or author, filter by genre and reading status, and use **Sort by** to
choose title A-Z, author A-Z, or rating high-to-low. **Default order** keeps the original
reading-list order. Equal sort values keep their original relative order, and stats
always describe the books currently shown.

## Run the app

Use the current Node.js LTS.

```bash
npm install
npm run dev -- --host 127.0.0.1 --port 5173
```

## Validate changes

```bash
npm test -- --run
npm run build
```

## Course scenarios

The app starts in a stable state. Tests should pass by default.

The course still needs predictable issue and PR practice, so seeded scenario text lives in:

- `../app-course-issues.md`
- `../app-course-pr-scenarios.md`

Those files describe bugs learners can introduce or fix in a branch without making the default sample fail.
