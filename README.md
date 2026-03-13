# Sumithra Makeover – Full Stack Project

A complete **React (Vite) + Node.js + Express + MongoDB** project for Sumithra Makeover Beauty Studio.

```
sumithra-makeover-fullstack/
├── frontend/     ← React + Vite + Tailwind (connects to backend API)
└── backend/      ← Node.js + Express + MongoDB + Swagger
```

---

## 🚀 Quick Start

### Step 1 – Start the Backend

```bash
cd backend
npm install
cp .env.example .env        # Edit MONGO_URI if needed
node utils/seeder.js        # (Optional) Seed sample data
npm run dev                 # Starts on http://localhost:5000
```

Swagger Docs → http://localhost:5000/api-docs

### Step 2 – Start the Frontend

```bash
cd frontend
npm install
cp .env.example .env        # VITE_API_URL=http://localhost:5000/api
npm run dev                 # Starts on http://localhost:3000
```

---

## 🔗 Frontend ↔ Backend Integration

| Frontend Component | Backend API Called              |
|--------------------|---------------------------------|
| Services.jsx       | GET /api/services               |
| Offers.jsx         | GET /api/offers?isActive=true   |
| Gallery.jsx        | GET /api/gallery?category=...   |
| Contact.jsx        | POST /api/appointments          |
| Contact.jsx        | POST /api/contact (no date)     |

All components include **graceful fallback** — if the backend is offline, static data is shown so the UI never breaks.

---

## 🔐 Admin Credentials (after seeding)

| Field    | Value                         |
|----------|-------------------------------|
| Email    | admin@sumithramakeover.com    |
| Password | Admin@123                     |

---

## 📦 Tech Stack

| Layer     | Technology                                  |
|-----------|---------------------------------------------|
| Frontend  | React 18, Vite, Tailwind CSS, Lucide Icons  |
| Backend   | Node.js, Express.js                         |
| Database  | MongoDB + Mongoose                          |
| Auth      | JWT + bcryptjs                              |
| Uploads   | Multer                                      |
| Docs      | Swagger UI                                  |
