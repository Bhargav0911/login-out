# React + Node.js Login & Logout Flow

A simple **authentication system** built with **React.js (frontend)** and **Node.js + Express + SQLite (backend)**.  
Features include **Register, Login, Session (stay logged in), and Logout** using cookies & express-session.

---

## 🚀 Features
- Register (sign up) with email + password
- Login with stored credentials
- Passwords hashed securely with **bcrypt**
- Stay logged in using **session + cookies**
- Logout clears session and cookies
- SQLite database (lightweight and file-based)
- Backend: Express.js
- Frontend: React.js (Create React App)

---

## ⚙️ Tech Stack
- **Frontend:** React.js, Create React App
- **Backend:** Node.js, Express
- **Database:** SQLite
- **Authentication:** express-session + cookie-parser
- **Password Security:** bcrypt

---

---

## 🛠️ Setup Instructions

### 1. Clone the repo
```bash
git clone https://github.com/your-username/auth-app.git
cd auth-app
cd backend
npm install
node index.js
cd ../frontend
npm install
npm start
