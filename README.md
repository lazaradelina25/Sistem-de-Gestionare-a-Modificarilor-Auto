# Sistem de Gestionare a Modificărilor Auto

A web app for managing car services and modifications: maintenance, repairs and tuning work.
It helps car owners keep a clear history of what was done to their car and what is still planned.

## Data model

| Field    | Type         | Notes                                                  |
| -------- | ------------ | ------------------------------------------------------ |
| title    | text         | required, max 100 chars (e.g. "Oil and filter change") |
| done     | boolean      | toggled from the list, default false                   |
| type     | fixed values | maintenance, repair, modification                      |
| category | relation     | Engine, Brakes, Suspension, Electronics                |
| user     | relation     | the owner of the item (from week 11)                   |

Extra fields: date, mileage, cost.

Sample data used across all stages:

1. Oil and filter change, active, maintenance
2. Brake pads replacement, done, repair
3. Sport suspension installation, active, modification

## How to run

    docker compose up -d
    cd backend && npm install && npm run dev
    cd frontend && npm install && npm run dev

Apoi deschide adresa afișată în terminal (http://localhost:5173).

## AI usage

| Tool            | Used for                                                                |
| --------------- | ----------------------------------------------------------------------- |
| Claude / Gemini | HTML/CSS for stage 1, README draft, fixing the stylesheet path, Git help |

Details per stage: see the ai-log/ folder.

## Status

- [x] Stage 1: static mockup
- [x] Stage 2: data logic in JavaScript
- [x] Stage 3: Vite and React project
- [x] Stage 4: components rendered from data
- [x] Stage 5: local state and events
- [x] Stage 6: data from a mock API
- [x] Stage 7: form and validation
- [x] Stage 8: routing and detail page
- [x] Stage 9: own backend with Express
- [x] Stage 10: MariaDB and full CRUD
- [x] Stage 11: authentication with JWT
- [ ] Stage 12: Docker Compose

## Stage 5 checklist

| ID | Requirement | Where (permalink) | How to check |
| -- | ----------- | ----------------- | ------------ |
| S5-R1 | list kept in useState, in App | App.jsx | read |
| S5-R2 | toggling changes state and card look | App.jsx, InterventieCard.jsx | click a checkbox |
| S5-R3 | delete removes the item | App.jsx, InterventieCard.jsx | click Delete |
| S5-R4 | header counter derived, not in state | App.jsx | toggle, watch header |
| S5-R5 | immutable updates (no push, splice, assignment) | App.jsx | read |
| S5-R6 | light/dark toggle: state + data-theme on html | App.jsx, App.css | click the button, both system themes |
| S5-R7 | no console warnings; README + AI log | README.md, ai-log/etapa-05.md | F12, Console |
| S5-R8 | commit "Stage 5" pushed | commit history | commit history |

## Stage 6: data from a mock API
The list is served by json-server from db.json. The app fetches it on load and shows a loading state and an error state.

    npm run api    # terminal 1, http://localhost:3001
    npm run dev    # terminal 2, http://localhost:5173

## Stage 7: form and validation
Tasks/Interventions can be added from the page. The form is controlled and validated, and every change (add, toggle, delete) goes to the API before it shows up in the list.

## Stage 7 checklist

| Req | Description | File(s) | Action / Evidence |
|---|---|---|---|
| S7-R1 | controlled form: value + onChange on every field | InterventieForm.jsx | title & category controlled state |
| S7-R2 | empty title shows an error, nothing is sent | InterventieForm.jsx | validation function prevents submit |
| S7-R3 | added item shows in the list and survives refresh | App.jsx, api.js | createInterventie POST request |
| S7-R4 | toggle and delete survive refresh | App.jsx, api.js | updateInterventie PATCH & deleteInterventie DELETE |
| S7-R5 | button disabled while sending, form cleared only on success | InterventieForm.jsx | disabled attribute & reset after submit |
| S7-R6 | tw.json and the data-testid attributes | tw.json, Card, Form, List | tw.json in root, data-testid added |
| S7-R7 | README Stage 7 section + AI log | README.md, ai-log/etapa-07.md | updated documentation |
| S7-R8 | commit "Stage 7" pushed | commit history | stage 7 pushed to remote |

## Stage 8: routing and detail page
Three pages behind React Router: the list, a detail page at `/interventii/:id`, and an about page, plus a 404 page. Component styles moved to CSS Modules.

## Stage 8 checklist

| Req | Description | File(s) | Action / Evidence |
|---|---|---|---|
| S8-R1 | SPA Navigation without reload | Layout.jsx, App.jsx | NavLink to /, /despre |
| S8-R2 | Detail page on title click | InterventieCard.jsx, InterventieDetaliuPage.jsx | Link to /interventii/:id |
| S8-R3 | Detail page refresh & 404 handling | InterventieDetaliuPage.jsx | useParams, fetchInterventie |
| S8-R4 | Custom 404 Page | NotFoundPage.jsx, App.jsx | Route path="*" |
| S8-R5 | CSS Modules per component | src/components, src/pages | *.module.css files |
| S8-R6 | data-testid & route match tw.json | Layout.jsx, Card, Pages | data-testid="nav", "detail", "not-found" |
| S8-R7 | README Stage 8 section + AI log | README.md, ai-log/etapa-08.md | updated |
| S8-R8 | Commit pushed | Git history | commit pushed |

## Stage 9: own backend
json-server is gone. The API is an Express server in backend/, with REST routes, server side validation and CORS. Data is still kept in memory and resets on restart.

## Stage 9 checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S9-R1 | npm run dev in backend/ starts the API on 3001 | backend/package.json, server.js | run it, open /health |
| S9-R2 | all five routes answer with the right codes | backend/src/routes/interventii.js | curl commands from README |
| S9-R3 | invalid data returns 400 with a clear message | backend/src/validation.js | POST with empty title |
| S9-R4 | React app works with json-server removed | frontend/package.json, api.js | stop everything but backend |
| S9-R5 | no CORS errors in the browser console | backend/src/app.js (cors) | open console |
| S9-R6 | README Stage 9 section + AI log | README.md, ai-log/etapa-09.md | read |
| S9-R7 | commit "Stage 9" pushed | commit history | link to the commit |

## Stage 10: MariaDB and full CRUD

Data moved from memory to a MariaDB database in Docker (`database/schema.sql`, `docker-compose.yml`), with three tables (`users`, `categorii`, `interventii`). Categories are stored in their own table (`GET /categorii`), and the detail page supports editing and deleting items.

## Stage 10 checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S10-R1 | docker compose up -d starts MariaDB and loads schema | docker-compose.yml, database/schema.sql | docker compose ps (healthy) |
| S10-R2 | backend connects via pool using .env | backend/src/db.js, backend/.env.example | npm run dev prints "Conectat la MariaDB" |
| S10-R3 | GET /categorii returns seeded categories | backend/src/routes/categorii.js | open http://localhost:3001/categorii |
| S10-R4 | all CRUD routes use parameterized SQL and JOIN | backend/src/routes/interventii.js | add, toggle, edit, delete + restart API |
| S10-R5 | invalid foreign key returns HTTP 400 | backend/src/app.js | POST with nonexistent categorie_id |
| S10-R6 | frontend form loads categories and saves categorie_id | InterventiiPage.jsx, InterventieForm.jsx | add item with category, refresh |
| S10-R7 | detail page edits and deletes items with confirmation | InterventieDetaliuPage.jsx | edit fields and delete from detail page |
| S10-R8 | README Stage 10 section + AI log (no .env committed) | README.md, ai-log/etapa-10.md, .gitignore | check git status and GitHub repo |
| S10-R9 | commit "Stage 10: MariaDB and full CRUD" pushed | commit history | check GitHub commits |

## Stage 11: authentication

Register and login with hashed passwords and JWT. Every intervention belongs to a user, and the user id always comes from the token, never from the request body. Demo accounts: `ana@sistemauto.local` and `bogdan@sistemauto.local`, password `parola123`.

## Stage 11 checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S11-R1 | register creates an account; password stored only as a bcrypt hash | backend/src/routes/auth.js | SELECT parola_hash FROM users |
| S11-R2 | wrong login returns 401 with a message that does not say what was wrong | backend/src/routes/auth.js | wrong password, unknown email |
| S11-R3 | protected route returns 401 without token | backend/src/app.js, middleware/auth.js | curl without header |
| S11-R4 | two users see different lists | backend/src/routes/interventii.js (req.user.id) | log in as Ana, then Bogdan |
| S11-R5 | another user's item gives 404 on read, update and delete | backend/src/routes/interventii.js (loadInterventie) | curl with Ana's token on Bogdan's id |
| S11-R6 | user_id comes only from req.user.id | backend/src/routes/interventii.js | search for DEMO_USER_ID, req.body.user_id |
| S11-R7 | refresh keeps the session, logout closes it | frontend/src/auth/AuthContext.jsx | refresh, then Ieșire |
| S11-R8 | README Stage 11 section + AI log | README.md, ai-log/etapa-11.md | read |
| S11-R9 | commit "Stage 11: authentication with JWT" pushed | commit history | check GitHub commits |