# Jurnal AI - Etapa 11

## Rezultate și ajustări
- Am instalat `bcryptjs` și `jsonwebtoken` în `backend/` și am adăugat verificarea la pornire pentru `JWT_SECRET` (minimum 32 de caractere) în `backend/src/server.js`.
- Am actualizat `database/schema.sql` cu doi utilizatori demo (`ana@sistemauto.local` și `bogdan@sistemauto.local`, parola `parola123` salvată ca hash bcrypt) și intervenții separate pe fiecare utilizator.
- Am creat middleware-ul `backend/src/middleware/auth.js` (`requireAuth`) pentru verificarea antetului `Authorization: Bearer <token>`.
- Am implementat rutele `POST /auth/register`, `POST /auth/login` și `GET /auth/me` în `backend/src/routes/auth.js` (cu tratarea coliziunii de email ca HTTP 409 și mesaj generic 401 la autentificare eșuată).
- Am protejat ruta `/interventii` cu `requireAuth` în `backend/src/app.js` și am aplicat regula de proprietate (`req.user.id`) în toate interogările din `backend/src/routes/interventii.js`.
- Am adăugat `AuthContext.jsx`, `ProtectedRoute.jsx`, `LoginPage.jsx`, `RegisterPage.jsx`, `AuthForm.module.css` și am actualizat `api.js`, `main.jsx`, `App.jsx` și `Layout.jsx` în `frontend/`.