This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


# 🚗 IconRental — Full-Stack Car Rental Platform

A complete car rental web application built with **Laravel 12 (backend)** and **Next.js 16 (frontend)**, featuring vehicle reservations, excursions, transfers, an AI chatbot powered by Groq, and a full admin dashboard.

---

## 📁 Project Structure

```
iconrental/
├── backend/      ← Laravel 12 REST API  (located at: c:\iconrental\backend)
└── frontend/     ← Next.js 16 App       (located at: c:\stitch-test\frontend)
```

> Both projects are separate repositories. You need to run them **simultaneously**.

---

## ✅ Prerequisites

Make sure the following tools are installed on your machine before starting:

| Tool | Minimum Version | Check with |
|------|----------------|------------|
| PHP | 8.2+ | `php -v` |
| Composer | 2.x | `composer -V` |
| Node.js | 18+ | `node -v` |
| npm | 9+ | `npm -v` |
| MySQL | 8.0+ | `mysql --version` |
| Git | any | `git --version` |

---

## 🗄️ Database Setup (MySQL)

1. Open **phpMyAdmin** (or your MySQL client).
2. Create a new database named:

```sql
CREATE DATABASE iconrental CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

3. Note your MySQL username and password — you'll need them in the backend `.env`.

---

## ⚙️ Backend Setup (Laravel)

### 1. Clone / Copy the project

```bash
# Navigate into the backend folder
cd backend
```

### 2. Install PHP dependencies

```bash
composer install
```

### 3. Create the environment file

```bash
cp .env.example .env
```

### 4. Configure `.env`

Open `.env` and fill in the following sections:

#### 🔑 Application
```env
APP_NAME=Laravel
APP_ENV=local
APP_KEY=                        # Will be auto-generated in the next step
APP_DEBUG=true
APP_URL=http://localhost:8000
FRONTEND_URL=http://localhost:3000
```

#### 🗄️ Database
```env
DB_CONNECTION=mysql
DB_HOST=localhost
DB_PORT=3306
DB_DATABASE=iconrental
DB_USERNAME=root               # ← Change to your MySQL username
DB_PASSWORD=                   # ← Change to your MySQL password
```

#### 📧 Mail (Gmail SMTP) — ⚠️ MUST CHANGE
```env
MAIL_MAILER=smtp
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=your_email@gmail.com        # ← Your Gmail address
MAIL_PASSWORD=your_app_password           # ← Gmail App Password (NOT your login password)
MAIL_ENCRYPTION=tls
MAIL_FROM_ADDRESS="your_email@gmail.com"  # ← Same Gmail address
MAIL_FROM_NAME="Icon Rental"
```

> **How to get a Gmail App Password:**
> 1. Go to your Google Account → Security → 2-Step Verification (must be enabled).
> 2. Then go to **App Passwords**.
> 3. Create a new app password → select "Mail" + "Windows Computer".
> 4. Copy the 16-character password and paste it as `MAIL_PASSWORD`.

#### 🔐 Sanctum (CORS / Session)
```env
SANCTUM_STATEFUL_DOMAINS=localhost:3000,127.0.0.1:3000,localhost:8000,127.0.0.1:8000
SESSION_DOMAIN=localhost
SESSION_DRIVER=database
```

### 5. Generate app key

```bash
php artisan key:generate
```

### 6. Run migrations

```bash
php artisan migrate
```

### 7. Create storage symlink (for uploaded images)

```bash
php artisan storage:link
```

### 8. Start the backend server

```bash
php artisan serve
```

The backend will be available at: **http://localhost:8000**

---

## 🖥️ Frontend Setup (Next.js)

### 1. Navigate to the frontend folder

```bash
cd frontend
```

### 2. Install Node dependencies

```bash
npm install
```

### 3. Create the environment file

Create a file named `.env.local` in the root of the frontend folder:

```bash
# On Windows (PowerShell):
New-Item .env.local
```

### 4. Configure `.env.local`

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api

GROQ_API_KEY=your_groq_api_key_here    # ← MUST CHANGE (see below)
```

> **How to get a Groq API Key:**
> 1. Go to [https://console.groq.com](https://console.groq.com) and create a free account.
> 2. Navigate to **API Keys** and click **Create API Key**.
> 3. Copy the key and paste it as `GROQ_API_KEY`.
>
> The free tier is sufficient for development use.

### 5. Start the frontend server

```bash
npm run dev
```

The frontend will be available at: **http://localhost:3000**

---

## 🚀 Running Both Servers

Open **two separate terminals** and run:

**Terminal 1 — Backend:**
```bash
cd backend
php artisan serve
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm run dev
```

---

## 🔐 API Keys Summary — What You MUST Change

| Key | File | Description |
|-----|------|-------------|
| `MAIL_USERNAME` | `backend/.env` | Your Gmail address used for sending emails |
| `MAIL_PASSWORD` | `backend/.env` | Gmail App Password (16-char, not your real password) |
| `MAIL_FROM_ADDRESS` | `backend/.env` | Same as `MAIL_USERNAME` |
| `GROQ_API_KEY` | `frontend/.env.local` | AI chatbot API key from console.groq.com |
| `DB_USERNAME` | `backend/.env` | Your local MySQL username |
| `DB_PASSWORD` | `backend/.env` | Your local MySQL password |

> **Note:** The `APP_KEY` in `backend/.env` is machine-specific — always regenerate it with `php artisan key:generate` on a fresh install. Never reuse someone else's key.

---

## 🗂️ Key Features

| Feature | Description |
|---------|-------------|
| 🚗 Vehicle Rentals | Full reservation flow with availability checks |
| 🏔️ Excursions | Group excursion bookings with per-person pricing |
| 🚌 Transfers | Airport/city transfer reservations with driver assignment |
| 🤖 AI Chatbot | Groq-powered assistant (llama-3.1-8b-instant) with real-time fleet data |
| 📊 Admin Dashboard | Statistics, vehicle management, maintenance, documents |
| 👤 Guest Reservations | Visitors can book without an account (CIN-based identification) |
| 📧 Email Notifications | Automated emails on booking confirmation, cancellation, welcome |
| 🔐 Authentication | Laravel Sanctum (token-based) + role management (admin/chauffeur/client) |
| 💰 Promotions | Discount system applied automatically at checkout |

---

## 🛣️ Frontend Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage with hero, catalog preview, chatbot |
| `/catalog` | Full vehicle catalog with filters |
| `/reservations` | Car reservation form |
| `/excursions` | Excursion listings and booking |
| `/transfers` | Transfer booking form |
| `/service` | Services page |
| `/login` | Login page |
| `/signup` | Registration page |
| `/profile` | User profile management |
| `/admin` | Admin dashboard (protected) |
| `/chauffeur` | Driver dashboard (protected) |

---

## 🗃️ Database Tables (via migrations)

The following tables are created automatically by `php artisan migrate`:

- `users` — clients, admins, drivers (role-based)
- `vehicules` — car catalog with pricing, maintenance status
- `excursions` — excursion catalog
- `reservations` — vehicle reservations
- `excursion_reservations` — excursion bookings
- `transfer_reservations` — transfer bookings
- `maintenances` — vehicle maintenance records
- `document_vehicules` — vehicle administrative documents
- `promotions` — discount codes/campaigns
- `sessions`, `cache`, `jobs` — Laravel internals

---

## 🧪 Tech Stack

### Backend
- **Framework:** Laravel 12
- **Auth:** Laravel Sanctum
- **Language:** PHP 8.2+
- **Database:** MySQL 8
- **Mail:** Gmail SMTP

### Frontend
- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **AI:** Groq SDK (`groq-sdk`) — model: `llama-3.1-8b-instant`
- **Icons:** Lucide React

---

## ❓ Troubleshooting

**CORS errors on API calls:**
- Make sure `SANCTUM_STATEFUL_DOMAINS` in `backend/.env` includes `localhost:3000`.
- Make sure both servers are running on the correct ports (8000 and 3000).

**Emails not sending:**
- Verify you're using a Gmail **App Password**, not your Gmail login password.
- Make sure 2-Step Verification is enabled on the Gmail account.

**Images not showing (vehicles/excursions):**
- Run `php artisan storage:link` to create the public storage symlink.

**`php artisan migrate` fails:**
- Double-check `DB_DATABASE`, `DB_USERNAME`, and `DB_PASSWORD` in `backend/.env`.
- Make sure the `iconrental` database exists in MySQL.

**Groq chatbot not responding:**
- Verify the `GROQ_API_KEY` in `frontend/.env.local` is valid and active.
- Restart the Next.js dev server after changing `.env.local`.