Little Lemon Healthcare System (MERN)

A full-stack healthcare platform with authentication, doctor search, appointment booking (scheduled and instant), profile management, reviews, notifications, screenshots uploads, admin dashboard, and PDF report download.

Features
- Auth: Sign Up, Login, Logout (JWT)
- Profile: view and edit
- Doctors: search by name/specialty
- Appointments: book future or instant, cancel
- Reviews: rating + feedback, one per user, see all
- Notifications: upcoming appointments
- Reports: download sample medical report as PDF
- Screenshots: upload images and view gallery
- Admin: view users and submissions
- Frontend: React + Material UI + React Router
- Backend: Node.js + Express + MongoDB (Mongoose)

Project Structure
```
/Users/chharicharan/Desktop/IBM-CAPSTONE
  backend/
    src/
      models/ (User, Doctor, Appointment, Review)
      routes/ (auth, users, doctors, appointments, reviews, screenshots, reports)
      middleware/ (auth)
      seed/ (seed.js)
      server.js
    package.json
  frontend/
    src/
      pages/ (Home, Login, Signup, Profile, Doctors, Appointments, Reviews, Screenshots, Admin, HealthBlog)
      components/ (Notifications)
      context/ (AuthContext)
      App.jsx, main.jsx
    index.html (SEO meta tags)
    vite.config.js
    package.json
  README.md
```

Prerequisites
- Node.js 18+
- MongoDB running locally or a connection string

Backend Setup
```bash
cd /Users/chharicharan/Desktop/IBM-CAPSTONE/backend
npm install
# Environment
cat > .env << 'EOF'
PORT=4000
MONGO_URI=mongodb://127.0.0.1:27017/little_lemon_healthcare
JWT_SECRET=replace_with_strong_secret
EOF
# Seed sample data (admin, patient, doctors, future appointment)
npm run seed
# Start API
npm run dev
```
API will run at http://localhost:4000

Frontend Setup
```bash
cd /Users/chharicharan/Desktop/IBM-CAPSTONE/frontend
npm install
npm run dev
```
App will run at http://localhost:5173 with proxy to backend.

Usage Walkthrough
- Sign Up or Login (use seeded patient: pat@example.com / Password123)
- Navigate:
  - Appointments: use Doctors page to search + book or instant book; view/cancel under My Appointments
  - Reviews: submit rating + feedback once; button disables after submission
  - Profile: edit and save
  - Screenshots: upload images; visible in gallery and Admin page
  - Reports: download via GET `/api/reports/download` (link can be added to UI)
  - Admin: login as admin@littlelemon.health / Password123 to view users + submissions

Production Build and Deploy (simulate)
Frontend build:
```bash
cd /Users/chharicharan/Desktop/IBM-CAPSTONE/frontend
npm run build
npm run preview # simulate hosting
```
Backend production start:
```bash
cd /Users/chharicharan/Desktop/IBM-CAPSTONE/backend
npm run start
```
For real deployment, host the frontend build output from `frontend/dist` on any static host and deploy the backend on a Node host with the same environment.

GitHub Repository Integration
Example static repo template (replace with your own): `https://github.com/vercel/next-learn-starter`.
Include a `screenshots/` folder in your repo to store uploaded or sample images for peer review.

Tests (Backend)
Basic API health and auth tests using Jest + Supertest (add more as needed):
```bash
cd /Users/chharicharan/Desktop/IBM-CAPSTONE/backend
npm test
```

Security Notes
- JWT secret must be strong and stored securely
- Add rate limiting and input validation hardening in production
- Configure CORS for known origins when deploying

License
MIT

