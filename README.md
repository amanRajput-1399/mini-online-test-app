# Mini Online Test App

A full-stack MERN web application for taking online tests, viewing results, and managing quiz questions with JWT-based authentication.

## Key Features
- **Authentication & Session Persistence:** User registration/login using JWT with session state persisted in `localStorage`.
- **Test & Result Flow:** Interactive test-taking screen (`TestScreen`), score/result summary (`ResultScreen`), and user dashboard (`Dashboard`).
- **Question Management:** Admin interface (`AdminAddQuestion`) to add new test questions backed by MongoDB.
- **Clean English UI:** Consistent English interface built with React (Vite).

## Tech Stack
- **Frontend:** React, Vite, JavaScript
- **Backend:** Node.js, Express.js, REST APIs
- **Database:** MongoDB (Mongoose)
- **Auth:** JSON Web Tokens (JWT)

## Project Structure
```text
Online Test App/
├── Backend/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── seed.js
│   ├── server.js
│   └── .env
├── Frontend/
│   ├── src/
│   └── .env
└── .gitignore
