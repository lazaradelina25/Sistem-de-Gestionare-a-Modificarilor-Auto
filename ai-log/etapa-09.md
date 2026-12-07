# Jurnal AI - Etapa 9

## Prompturi folosite
- "ajuta ma la aceasta etapa"
- "asta e package.json: da mi l te rog tu corectat deja"
- "bun, dupa asta ce facem?"
- "da mi etapa 09.md"

## Rezultate și ajustări
- Am creat serverul Express în folderul `backend/` (folosind ES Modules).
- Am definit rutele REST (`GET /interventii`, `GET /interventii/:id`, `POST /interventii`, `PATCH /interventii/:id`, `DELETE /interventii/:id`) în `backend/src/routes/interventii.js`.
- Am adăugat validarea datelor pe server în `backend/src/validation.js` (validarea câmpurilor `titlu`, `gata` și `categorie`, respingerea datelor invalide cu HTTP 400 și mesaj `{ "error": "..." }`).
- Am configurat middleware-urile în `backend/src/app.js`: `cors()` pentru permisiunea originii frontend, `express.json()`, ruta de `/health`, tratarea rutei 404 și gestionarea centralizată a erorilor (500).
- Am separat `app.js` de `server.js` pentru separarea responsabilităților de pornire a serverului.
- Am eliminat `json-server` și fișierul `db.json` din `frontend/package.json` și din proiect.
- Am actualizat `frontend/src/api.js` pentru a citi și afișa mesajele de eroare trimise de backend sub forma `body.error`.