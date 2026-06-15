# 💳 BillFlow — MERN Role-Based SaaS Billing Portal

A complete, production-ready **MERN stack** project featuring a modern role-based SaaS billing portal. Includes JWT authentication, role-based dashboards (Admin / Manager / User), subscription plans, invoice management, analytics charts, and a premium glassmorphism UI with dark/light mode.

![MERN](https://img.shields.io/badge/Stack-MERN-blueviolet)
![React](https://img.shields.io/badge/Frontend-React%2018%20%2B%20Vite-61DAFB)
![Node](https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-339933)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-47A248)
![License](https://img.shields.io/badge/License-MIT-green)

<p align="center">
  <img src="./screenshots/banner.png" alt="BillFlow Banner" width="100%" />
</p>

---

## 📸 Overview

BillFlow is a demo SaaS billing portal that simulates how real subscription-based products manage billing, invoices, and team access. It includes a public landing page, secure authentication, and role-based dashboards with charts, tables, and plan management — all wrapped in a beautiful gradient + glassmorphism design.

The dashboard experience adapts based on the logged-in user's role:

- **User** sees their own subscription, invoices, and billing summary.
- **Manager** sees platform-wide stats, revenue charts, all invoices, and can manage standard user accounts.
- **Admin** has full access — manage all users, roles, plans, and invoices.

---

## 🖼️ Screenshots

### Landing Page
<p align="center">
  <img src="./screenshots/landing-page.png" width="800"/>
</p>

### Sign In & Register
<p align="center">
  <img src="./screenshots/login-page.png" width="48%"/>
  <img src="./screenshots/register-page.png" width="48%"/>
</p>

### Dashboard — Admin/Manager vs User
<p align="center">
  <img src="./screenshots/dashboard-admin.png" width="48%"/>
  <img src="./screenshots/dashboard-user.png" width="48%"/>
</p>

### Invoices
<p align="center">
  <img src="./screenshots/invoices.png" width="800"/>
</p>

### Plans & Pricing
<p align="center">
  <img src="./screenshots/plans.png" width="800"/>
</p>

### Manage Users (Admin/Manager)
<p align="center">
  <img src="./screenshots/manage-users.png" width="800"/>
</p>

---

## 🏗️ Architecture Diagram

```
                     ┌────────────────────────┐
                     │        Browser           │
                     │   (React + Vite App)     │
                     │   localhost:3000          │
                     └───────────┬─────────────┘
                                  │ Axios (JWT in headers)
                                  ▼
                     ┌────────────────────────┐
                     │   Express.js REST API     │
                     │   localhost:5000           │
                     │                            │
                     │  ┌──────────────────────┐  │
                     │  │  authMiddleware.js     │  │  ◄── verifies JWT
                     │  │  (protect, authorize)  │  │      & role access
                     │  └──────────┬───────────┘  │
                     │             ▼              │
                     │  ┌──────────────────────┐  │
                     │  │      Controllers       │  │
                     │  │ auth / user / invoice  │  │
                     │  │ subscription/dashboard │  │
                     │  └──────────┬───────────┘  │
                     │             ▼              │
                     │  ┌──────────────────────┐  │
                     │  │   Mongoose Models       │  │
                     │  │ User / Invoice /        │  │
                     │  │ Subscription            │  │
                     │  └──────────┬───────────┘  │
                     └─────────────┼─────────────┘
                                    ▼
                       ┌────────────────────────┐
                       │        MongoDB           │
                       │   (billing_portal DB)     │
                       └────────────────────────┘
```

**Flow Summary:**
1. The React frontend (Vite) sends requests to the Express API via Axios, attaching the JWT token from `localStorage`.
2. `authMiddleware.js` verifies the token and checks the user's role (`admin`, `manager`, `user`) before allowing access to protected routes.
3. Controllers handle business logic (auth, users, invoices, subscriptions, dashboard stats) and interact with Mongoose models.
4. Mongoose models read/write data to MongoDB (`User`, `Invoice`, `Subscription` collections).
5. Aggregated dashboard data (revenue trends, plan distribution, etc.) is computed server-side and sent back to the frontend for chart rendering.

---

## 🗂️ Project Structure

```
billing-portal/
│
├── backend/                          # Node.js + Express + MongoDB API
│   ├── config/
│   │   └── db.js                     # MongoDB connection setup
│   ├── controllers/
│   │   ├── authController.js         # Register, login, get current user
│   │   ├── userController.js         # User CRUD & profile management
│   │   ├── invoiceController.js      # Invoice CRUD operations
│   │   ├── subscriptionController.js # Plan upgrade/cancel logic
│   │   └── dashboardController.js    # Stats & analytics aggregation
│   ├── middleware/
│   │   └── authMiddleware.js         # JWT verification + role-based access
│   ├── models/
│   │   ├── User.js                   # User schema (roles, plans, password hashing)
│   │   ├── Invoice.js                # Invoice schema
│   │   └── Subscription.js           # Subscription schema
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── invoiceRoutes.js
│   │   ├── subscriptionRoutes.js
│   │   └── dashboardRoutes.js
│   ├── .env.example                  # Sample environment variables
│   ├── .gitignore
│   ├── package.json
│   └── server.js                     # App entry point
│
├── frontend/                         # React + Vite + Tailwind CSS
│   ├── src/
│   │   ├── components/
│   │   │   ├── DashboardLayout.jsx   # Sidebar + topbar layout
│   │   │   ├── StatCard.jsx          # Reusable dashboard stat card
│   │   │   ├── StatusBadge.jsx       # Status pill (Paid/Pending/etc.)
│   │   │   └── ErrorBoundary.jsx     # Global error handler
│   │   ├── context/
│   │   │   ├── AuthContext.jsx       # Auth state, login/register/logout
│   │   │   └── ThemeContext.jsx      # Dark/light mode toggle
│   │   ├── pages/
│   │   │   ├── LandingPage.jsx       # Public homepage (info, pricing, features)
│   │   │   ├── LoginPage.jsx         # Sign in form
│   │   │   ├── RegisterPage.jsx      # Registration form
│   │   │   ├── HomePage.jsx          # Role-based dashboard with charts
│   │   │   ├── BillingPage.jsx       # Subscription overview & actions
│   │   │   ├── InvoicesPage.jsx      # Invoice table, filters, create/download
│   │   │   ├── PlansPage.jsx         # Plan upgrade/downgrade cards
│   │   │   ├── UsersPage.jsx         # Admin/Manager user management
│   │   │   └── ProfilePage.jsx       # Edit profile & password
│   │   ├── utils/
│   │   │   └── api.js                # Axios instance with JWT interceptor
│   │   ├── App.jsx                   # Routes & route guards
│   │   ├── main.jsx                  # App entry point
│   │   └── index.css                 # Global styles, gradients, glassmorphism
│   ├── index.html
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── vite.config.js
│   ├── .gitignore
│   └── package.json
│
├── screenshots/                      # Project screenshots for README
│   ├── banner.png
│   ├── dashboard-admin.png
│   ├── dashboard-user.png
│   ├── invoices.png
│   ├── landing-page.png
│   ├── login-page.png
│   ├── manage-users.png
│   ├── plans.png
│   └── register-page.png
│
└── README.md
```

---

## ✅ Prerequisites

Make sure the following are installed before you begin:

- **Node.js** v18 or higher — [Download](https://nodejs.org/)
- **MongoDB** — installed and running locally
- **npm** (comes bundled with Node.js)
- **Git** (optional, for cloning/pushing to GitHub)

---

## 🚀 Getting Started

### 1️⃣ Clone or Download the Project

```bash
git clone https://github.com/SakshiLanjewar/billing-portal
cd billing-portal
```

### 2️⃣ Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` folder (use `.env.example` as a reference) and fill in your own values:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/billing_portal
JWT_SECRET=replace_with_your_own_secret_key
JWT_EXPIRE=7d
```

> ⚠️ Never commit your real `.env` file or share your actual `JWT_SECRET` / database credentials publicly. Use `.env.example` as a template only.

Start MongoDB (if running locally):

```bash
mongod
```

Run the backend server:

```bash
npm run dev
```

✅ The API will be running at **http://localhost:5000**

---

### 3️⃣ Frontend Setup

Open a **new terminal window**:

```bash
cd frontend
npm install
npm run dev
```

✅ The app will be running at **http://localhost:3000**

---

## 🧪 How to Use the App

1. Open **http://localhost:3000** — you'll land on the **Landing Page** with platform info, features, and pricing.
2. Click **"Get Started"** or **"Register"** to create an account.
   - Use a valid **@gmail.com** email address (e.g. `yourname@gmail.com`)
   - Choose your **Account Role**: `User`, `Manager`, or `Admin`
3. After successful registration, you'll be redirected to the **Sign In** page (you must log in manually — there is no auto-login).
4. Sign in with your registered email and password.
5. You'll land on the **Dashboard (Home page)** with role-based stats and charts.
6. Explore the sidebar:

| Page | Description |
|---|---|
| 🧭 **Dashboard** | Overview stats, revenue charts, plan distribution, recent invoices |
| 💳 **Billing Overview** | Current subscription details, renew or cancel plan |
| 🧾 **Invoices** | View, search, filter, create, mark as paid, delete, and download invoices |
| 📦 **Plans & Pricing** | Upgrade or downgrade your subscription plan |
| 👥 **Manage Users** *(Admin/Manager only)* | View all users, edit roles & plans, remove users |
| 👤 **Profile** | Update name, company, and password |

7. Toggle **🌙 Dark Mode / ☀️ Light Mode** using the icon in the top bar (your preference is saved automatically).

---

## 👥 Role-Based Dashboard Views

The dashboard and sidebar adapt automatically depending on the logged-in user's role:

### 👤 User Role
- Sees personal stats: **Current Plan**, **Subscription Status**, **Total Spent**, **Pending Amount**
- Sees their own **Recent Invoices** table
- Can upgrade/downgrade their own plan and manage their profile
- Does **not** see platform-wide data or the "Manage Users" page

### 🧑‍💼 Manager / 🛡️ Admin Role
- Sees platform-wide stats: **Total Users**, **Total Revenue**, **Pending Invoices**, **Active Subscriptions**
- Sees **Revenue Trend** and **Plan Distribution** charts
- Sees **all** invoices across all users (with name & email)
- Has access to the **Manage Users** page to edit/remove accounts

---

## 🔐 Role-Based Access Control (Permissions Matrix)

| Feature | User | Manager | Admin |
|---|:---:|:---:|:---:|
| View own dashboard | ✅ | ✅ | ✅ |
| View own invoices | ✅ | ✅ | ✅ |
| Create invoice | ✅ | ✅ | ✅ |
| Upgrade / cancel own plan | ✅ | ✅ | ✅ |
| View **all** users | ❌ | ✅ | ✅ |
| View **all** invoices | ❌ | ✅ | ✅ |
| Mark invoice as Paid | ❌ | ✅ | ✅ |
| Edit standard user details/plan | ❌ | ✅* | ✅ |
| Change a user's role | ❌ | ❌ | ✅ |
| Remove standard ("User" role) accounts | ❌ | ✅ | ✅ |
| Remove Admin / Manager accounts | ❌ | ❌ | ✅ |

\* Managers can edit name, company, and plan for accounts with the **User** role only. They cannot edit or remove Admin/Manager accounts, and cannot change anyone's role.

---

## 🛠️ Tech Stack

**Frontend**
- ⚛️ React 18 + Vite
- 🛣️ React Router v6
- 🎨 Tailwind CSS (custom gradient theme + glassmorphism effects)
- 📊 Recharts (dashboard charts & analytics)
- ✨ Lucide React (icons)
- 🔗 Axios (API requests with JWT interceptor)

**Backend**
- 🟢 Node.js + Express
- 🍃 MongoDB + Mongoose
- 🔐 JWT Authentication
- 🔒 bcryptjs (password hashing)
- 🛡️ Role-based middleware (admin / manager / user)

---

## 🔑 Key Features

- 🌐 Modern landing page with feature highlights, pricing, and live stats
- 📝 Registration with Gmail validation + account role selection
- 🔐 Secure JWT-based authentication (no auto-login after registration)
- 📊 Role-based dashboards with charts, tables, and stat cards
- 💼 Subscription management — **Free / Starter / Pro / Enterprise** plans
- 🧾 Invoice generation, search, filtering, status updates, and download
- 👨‍💼 Admin/Manager panel for managing users, roles, and plans
- 👤 Editable user profile with password change
- 🌗 Dark mode / light mode toggle (persisted across sessions)
- 📱 Fully responsive — mobile, tablet, and desktop
- 💎 Premium gradient (purple, blue, cyan, pink) + glassmorphism UI with smooth animations

---

## 💰 Subscription Plans (INR)

| Plan | Price | Highlights |
|---|---|---|
| **Free** | ₹0/mo | 1 Project, Basic Dashboard, Email Support |
| **Starter** | ₹750/mo | 5 Projects, Advanced Analytics, Invoice Export |
| **Pro** ⭐ | ₹2400/mo | Unlimited Projects, Team Management, 24/7 Support |
| **Enterprise** | ₹8200/mo | Custom Integrations, Dedicated Manager, SLA Guarantee |

---

## 📡 API Endpoints

All endpoints are prefixed with `/api`. Routes marked 🔒 require a valid JWT (`Authorization: Bearer <token>`). Roles in brackets indicate which roles can access that route (no bracket = any authenticated user).

### 🔑 Auth Routes (`/api/auth`)

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/auth/register` | Register a new user (Gmail email required) | Public |
| POST | `/api/auth/login` | Log in and receive a JWT token | Public |
| GET | `/api/auth/me` | Get the currently logged-in user's profile | 🔒 |

### 👤 User Routes (`/api/users`)

| Method | Endpoint | Description | Access |
|---|---|---|---|
| PUT | `/api/users/profile` | Update own name, company, or password | 🔒 |
| GET | `/api/users` | Get all users | 🔒 [Admin, Manager] |
| GET | `/api/users/:id` | Get a single user by ID | 🔒 [Admin, Manager] |
| PUT | `/api/users/:id` | Update a user's details/role/plan | 🔒 [Admin, Manager*] |
| DELETE | `/api/users/:id` | Remove a user account | 🔒 [Admin, Manager*] |

\* Managers are restricted to editing/removing accounts with the `user` role only, and cannot change roles.

### 🧾 Invoice Routes (`/api/invoices`)

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/invoices` | Get invoices (own for User; all for Admin/Manager) | 🔒 |
| POST | `/api/invoices` | Create a new invoice | 🔒 |
| PUT | `/api/invoices/:id` | Update invoice status (e.g. mark as Paid) | 🔒 [Admin, Manager] |
| DELETE | `/api/invoices/:id` | Delete an invoice | 🔒 [Admin, Manager] |

### 💼 Subscription Routes (`/api/subscriptions`)

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/subscriptions/me` | Get the current user's subscription | 🔒 |
| GET | `/api/subscriptions` | Get all subscriptions | 🔒 [Admin, Manager] |
| PUT | `/api/subscriptions/upgrade` | Upgrade/downgrade the current user's plan | 🔒 |
| PUT | `/api/subscriptions/cancel` | Cancel the current user's subscription | 🔒 |

### 📊 Dashboard Routes (`/api/dashboard`)

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/dashboard/stats` | Get role-based dashboard statistics (revenue, users, invoices, plan distribution, etc.) | 🔒 |

---

## 🔐 Environment Variables

The backend requires a `.env` file in the `backend` folder (see `.env.example` for the template):

| Variable | Description |
|---|---|
| `PORT` | Port the backend server runs on (default: `5000`) |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret key used to sign JWT tokens — use a long, random string of your own |
| `JWT_EXPIRE` | Token expiry duration (e.g. `7d`) |

> ⚠️ **Never commit your real `.env` file, database credentials, or JWT secret to GitHub.**
> The `.env` file is excluded via `.gitignore`. Always use `.env.example` (with placeholder values only) as the template for collaborators.

---

## 📝 Notes

- This is a **demo project** — no real payment gateway is integrated; invoices are generated automatically whenever a plan changes.
- Passwords are hashed using **bcrypt** before being stored in the database.
- JWT tokens are stored in `localStorage` on the client and attached automatically to every API request via an Axios interceptor.
- All amounts are displayed in **Indian Rupees (₹)**.

---

## 🧯 Troubleshooting

- **MongoDB connection error** → make sure `mongod` is running locally and that `MONGO_URI` in your `.env` points to `mongodb://localhost:27017/billing_portal`.
- **Port already in use** → change `PORT` in `.env` (backend) or stop the process using that port.
- **"Manage Users" / charts not visible** → these are only shown to **Admin** and **Manager** roles. Log in with an Admin/Manager account to see them.
- **Stale or inconsistent invoice data** → drop and recreate the database during development:
```bash
mongosh
use billing_portal
db.dropDatabase()
```

---

## 🛣️ Future Roadmap

- [ ] 💳 Integrate a real payment gateway (Razorpay / Stripe) for actual transactions
- [ ] 📧 Email notifications for invoice generation, plan changes, and renewal reminders
- [ ] 📄 PDF invoice generation and download (instead of plain text)
- [ ] 🔁 Automated recurring billing & renewal cron jobs
- [ ] 🌍 Multi-currency support beyond INR
- [ ] 🔔 In-app notifications/activity feed for admins and managers
- [ ] 📈 More advanced analytics (churn rate, MRR/ARR, growth trends)
- [ ] 🔐 Two-factor authentication (2FA) for login
- [ ] 🧩 Audit logs for user/role/plan changes
- [ ] ☁️ One-click deployment configs (Docker, Render, Vercel/Netlify + Railway)
- [ ] 🧪 Unit & integration tests (Jest, React Testing Library, Supertest)
- [ ] 🌐 Multi-language (i18n) support

---

## 🌐 Live Demo

🚀 **Frontend:** Coming Soon

⚡ **Backend API:** Coming Soon

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).

---

## 🙌 Contributing

Contributions, issues, and feature requests are welcome! Feel free to fork this repo and submit a pull request.

---

<p align="center">Made with ❤️ using the MERN Stack</p>
