# GleamingKids — Practice Again frontend patch

## Files
- `src/App.jsx` — registers the protected practice route.
- `src/pages/MathematicsLessons.jsx` — adds a Practice Again link to each lesson card.
- `src/pages/MathematicsPractice.jsx` — new 10-question practice screen.

## Install
1. Back up or commit your existing frontend first.
2. Copy these three files into the matching paths in your frontend folder, preserving the directory structure. Do **not** replace the whole frontend.
3. Ensure the backend is running and `/api/practice/start` works with the logged-in parent.
4. Run `npm run build`, then `npm run dev`.
5. Log in, select a child, open Mathematics, click Practice Again, answer all 10 questions, and confirm the final score.
6. Return to the lesson list and verify that existing completion remains unchanged.
7. Commit and push both repos, verify remote commits, and back up PostgreSQL off-device.

## Notes
- The backend creates a practice session when the screen opens. Refreshing starts a new session; unfinished sessions are not resumed in this MVP.
- The backend must have at least 10 active practice questions for the chosen lesson.
- The practice screen does not update lesson completion or lesson scores.
- The backend answer API was verified by code inspection, not by live testing from this environment.
