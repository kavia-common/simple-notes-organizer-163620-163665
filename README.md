# simple-notes-organizer-163620-163665

This workspace contains a minimalistic Vite-based frontend for a Simple Notes app.

How to run locally:
- Copy notes_frontend/.env.example to notes_frontend/.env and set VITE_API_BASE_URL to your backend API.
- From notes_frontend directory:
  - npm install
  - npm run dev
- Open the provided local URL.

Features:
- Create, Edit, Delete notes
- List and Search notes
- Category sidebar filter
- Light theme, minimal UI, card/grid layout
- Modals for Create/Edit

Environment:
- VITE_API_BASE_URL is required for API calls. If not provided, the app will default to "/api" which assumes a dev proxy.

Notes API endpoints expected:
- GET    /notes
- GET    /notes/search?q=&category=
- POST   /notes
- PUT    /notes/:id
- DELETE /notes/:id
- GET    /categories