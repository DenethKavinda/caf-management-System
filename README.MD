
# Smart Cafe Management System

A full-stack web application for managing cafe operations, including menu items, reservations, user access, delivery flow, inventory, inquiries, feedback, and payments.

## Project Overview

This project is split into two main parts:

- **BackEnd**: Node.js + Express REST API with MongoDB (Mongoose)
- **frontend**: React application for customer and admin workflows

The system supports role-based operations (admin/user flows) and centralizes operational features in one platform.

## Key Features

- User authentication and login/signup flow
- Admin-facing management modules
- Menu management with image upload support
- Table reservation handling
- Inventory management
- Delivery and driver management
- Payment handling endpoints
- Customer inquiry and feedback modules
- User and admin-user management routes

## Tech Stack

### Frontend

- React (Create React App)
- React Router
- Axios and Fetch APIs
- Leaflet (map support)
- jsPDF + autoTable (document/PDF generation)

### Backend

- Node.js
- Express
- MongoDB + Mongoose
- Multer (file uploads)
- JWT + bcryptjs (auth/security)
- Nodemailer
- CORS + body-parser

## Repository Structure

```text
BackEnd/
  Controllers/
  Model/
  Routes/
  uploads/
  app.js
  server.js
  db.js
  package.json

frontend/
  public/
  src/
    api/
    Components/
  package.json
```

## Getting Started

## Prerequisites

- Node.js 18+ (or newer LTS)
- npm 9+
- MongoDB connection (local or Atlas)

## 1. Clone and open

```bash
git clone <your-repo-url>
cd "Website ITP"
```

## 2. Install dependencies

### Backend

```bash
cd BackEnd
npm install
```

### Frontend

```bash
cd ../frontend
npm install
```

## 3. Configure database

Current backend code in `BackEnd/app.js` uses a hardcoded MongoDB Atlas connection string.

For safer setup, move DB credentials to environment variables and update connection code accordingly.

Example `.env` (recommended):

```env
MONGODB_URI=mongodb://localhost:27017/smartCafe
PORT=5000
```

## 4. Run the application

### Start backend (Terminal 1)

```bash
cd BackEnd
npm run start
```

Backend runs on:

- `http://localhost:5000`

### Start frontend (Terminal 2)

```bash
cd frontend
npm start
```

Frontend runs on:

- `http://localhost:3000`

The frontend API clients currently call `http://localhost:5000/api/...`.

## Available Scripts

### Backend (`BackEnd/package.json`)

- `npm run start` - Start backend with nodemon (`app.js`)
- `npm run dev` - Start backend with nodemon (`server.js`)
- `npm test` - Placeholder script

### Frontend (`frontend/package.json`)

- `npm start` - Run React dev server
- `npm run build` - Production build
- `npm test` - Run tests
- `npm run eject` - Eject CRA config

## API Route Groups (Backend)

Base URL: `http://localhost:5000/api`

- `/auth`
- `/menu`
- `/admin`
- `/reservations`
- `/inquiries`
- `/feedback`
- `/payments`
- `/deliveries`
- `/inventory`
- `/users`
- `/admin-users`
- `/drivers`

## Notes

- Uploaded files are served from `/uploads`.
- Some scripts/files appear to be legacy or alternate startup paths (`server.js`, `db.js`).
- Before production use, move secrets to environment variables and add validation/error-hardening.

## Resume Description (Copy-Ready)

Developed a full-stack Smart Cafe Management System using React, Node.js, Express, and MongoDB. Implemented role-based authentication and operational modules for menu, reservations, inventory, delivery, payment, feedback, and inquiry management through RESTful APIs and responsive UI workflows.
