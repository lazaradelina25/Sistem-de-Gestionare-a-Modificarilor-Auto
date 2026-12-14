# Jurnal AI - Etapa 10

## Rezultate și ajustări
- Am creat schema SQL (`database/schema.sql`) cu 3 tabele (`users`, `categorii`, `interventii`) și chei străine (`ON DELETE CASCADE`, `ON DELETE SET NULL`).
- Am configurat containerul MariaDB prin `docker-compose.yml` și fișierele `.env.example`.
- Am conectat backend-ul Node.js la MariaDB prin pool-ul `mysql2/promise` (`backend/src/db.js`).
- Am rescris rutele din `backend/src/routes/interventii.js` cu SQL parametrizat și `LEFT JOIN` cu `categorii`, și am adăugat `GET /categorii`.
- Am actualizat frontend-ul (`api.js`, `constants.js`, `InterventieForm.jsx`, `InterventieCard.jsx`, `InterventiiPage.jsx`, `InterventieDetaliuPage.jsx`) pentru categorii și editare/ștergere completă.