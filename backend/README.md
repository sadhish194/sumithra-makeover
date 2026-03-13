# Sumithra Makeover – Backend API

A fully structured **Node.js + Express + MongoDB** REST API for the Sumithra Makeover beauty studio website, built using **MVC architecture** with **Swagger UI** documentation.

---

## 🗂️ Project Structure

```
sumithra-makeover-backend/
├── config/
│   ├── db.js               # MongoDB connection
│   └── swagger.js          # Swagger configuration
├── controllers/
│   ├── authController.js       # Admin login / register / me
│   ├── serviceController.js    # Service CRUD
│   ├── offerController.js      # Offers CRUD
│   ├── galleryController.js    # Gallery CRUD
│   ├── appointmentController.js# Appointment CRUD
│   └── contactController.js    # Contact inquiry CRUD
├── middleware/
│   ├── authMiddleware.js       # JWT protect + role-based authorize
│   ├── requestLogger.js        # Request logging
│   ├── errorHandler.js         # Global error handler
│   └── uploadMiddleware.js     # Multer image upload
├── models/
│   ├── User.js                 # Admin/Staff user model
│   ├── Service.js              # Beauty service model
│   ├── Offer.js                # Bridal offers model
│   ├── Gallery.js              # Gallery image model
│   ├── Appointment.js          # Booking model
│   └── Contact.js              # Inquiry model
├── routes/
│   ├── authRoutes.js
│   ├── serviceRoutes.js
│   ├── offerRoutes.js
│   ├── galleryRoutes.js
│   ├── appointmentRoutes.js
│   └── contactRoutes.js
├── utils/
│   └── seeder.js               # DB seeder with sample data
├── uploads/                    # Uploaded images (auto-created)
├── .env.example
├── .gitignore
├── package.json
└── server.js                   # Entry point
```

---

## ⚙️ Setup Instructions

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

```bash
cp .env.example .env
```

Edit `.env` with your MongoDB URI:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/sumithra_makeover
JWT_SECRET=your_secret_key_here
JWT_EXPIRES_IN=7d
ADMIN_EMAIL=admin@sumithramakeover.com
ADMIN_PASSWORD=Admin@123
```

### 3. Seed the database (optional, adds sample data)

```bash
node utils/seeder.js
```

### 4. Start the server

```bash
# Development (with auto-restart)
npm run dev

# Production
npm start
```

---

## 📖 API Documentation

After starting the server, open Swagger UI:

```
http://localhost:5000/api-docs
```

---

## 🔗 API Endpoints Summary

### 🔐 Auth
| Method | Endpoint            | Access  | Description             |
|--------|---------------------|---------|-------------------------|
| POST   | /api/auth/login     | Public  | Admin login → JWT token |
| GET    | /api/auth/me        | Admin   | Get logged-in profile   |
| POST   | /api/auth/register  | Admin   | Register new admin/staff|

### 💄 Services
| Method | Endpoint           | Access  | Description         |
|--------|--------------------|---------|---------------------|
| GET    | /api/services      | Public  | Get all services    |
| GET    | /api/services/:id  | Public  | Get service by ID   |
| POST   | /api/services      | Admin   | Create service      |
| PUT    | /api/services/:id  | Admin   | Update service      |
| DELETE | /api/services/:id  | Admin   | Delete service      |

### 🎁 Offers
| Method | Endpoint         | Access  | Description       |
|--------|------------------|---------|-------------------|
| GET    | /api/offers      | Public  | Get all offers    |
| GET    | /api/offers/:id  | Public  | Get offer by ID   |
| POST   | /api/offers      | Admin   | Create offer      |
| PUT    | /api/offers/:id  | Admin   | Update offer      |
| DELETE | /api/offers/:id  | Admin   | Delete offer      |

### 🖼️ Gallery
| Method | Endpoint          | Access  | Description          |
|--------|-------------------|---------|----------------------|
| GET    | /api/gallery      | Public  | Get all gallery images|
| GET    | /api/gallery/:id  | Public  | Get gallery item     |
| POST   | /api/gallery      | Admin   | Upload image         |
| PUT    | /api/gallery/:id  | Admin   | Update gallery item  |
| DELETE | /api/gallery/:id  | Admin   | Delete image         |

### 📅 Appointments
| Method | Endpoint                | Access  | Description            |
|--------|-------------------------|---------|------------------------|
| POST   | /api/appointments       | Public  | Book an appointment    |
| GET    | /api/appointments       | Admin   | Get all appointments   |
| GET    | /api/appointments/:id   | Admin   | Get appointment by ID  |
| PUT    | /api/appointments/:id   | Admin   | Update status          |
| DELETE | /api/appointments/:id   | Admin   | Delete appointment     |

### 📬 Contact
| Method | Endpoint          | Access  | Description             |
|--------|-------------------|---------|-------------------------|
| POST   | /api/contact      | Public  | Submit inquiry          |
| GET    | /api/contact      | Admin   | Get all inquiries       |
| GET    | /api/contact/:id  | Admin   | Get inquiry (marks read)|
| PUT    | /api/contact/:id  | Admin   | Reply / update inquiry  |
| DELETE | /api/contact/:id  | Admin   | Delete inquiry          |

---

## 🔒 Authentication

All admin-only endpoints require a JWT Bearer token:

```
Authorization: Bearer <your_token_here>
```

Get the token by calling `POST /api/auth/login`.

---

## 🧪 Postman Testing Guide

1. **Login**: `POST /api/auth/login` → copy the `token` from response
2. Set **Authorization** → `Bearer Token` in Postman
3. Test admin endpoints (services, offers, gallery, appointments, contact)

### Query Filters

```
GET /api/services?category=makeup
GET /api/appointments?status=pending
GET /api/appointments?date=2024-06-15
GET /api/gallery?category=bridal&isFeatured=true
GET /api/contact?isRead=false
```

---

## 🛠️ Tech Stack

| Technology       | Purpose                          |
|------------------|----------------------------------|
| Node.js          | Runtime environment              |
| Express.js       | Web framework                    |
| MongoDB          | Database                         |
| Mongoose         | ODM for MongoDB                  |
| JWT              | Authentication tokens            |
| bcryptjs         | Password hashing                 |
| Multer           | Image file uploads               |
| swagger-jsdoc    | Swagger spec from JSDoc comments |
| swagger-ui-express | Swagger UI                     |
| Morgan / Custom  | Request logging                  |
| dotenv           | Environment variables            |

---

## 📅 Development Log

| Day       | Date       | Tasks Completed                                          |
|-----------|------------|----------------------------------------------------------|
| Monday    | 09-03-2026 | Project setup, MVC structure, Express + MongoDB          |
| Tuesday   | 10-03-2026 | All 6 Mongoose models + basic CRUD controllers           |
| Wednesday | 11-03-2026 | REST API routes, controller connections, Postman testing |
| Thursday  | 12-03-2026 | JWT auth middleware, request logger, error handler, RBAC |
| Friday    | 13-03-2026 | Swagger docs for all 21 endpoints                        |

---

## 👨‍💻 Author

Built for **Sumithra Makeover Beauty Studio** – Madurai, Tamil Nadu
