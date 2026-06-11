# Full-Stack Expense Tracker

A premium, full-stack Expense Tracker application designed with a beautiful dark mode UI, micro-animations, and full transaction control. Built using **React (Vite + TypeScript + Tailwind CSS)** for the client and **Node.js (Express + TypeScript + Prisma + PostgreSQL)** for the server.

## Features

- **User Authentication**: Secure user registration and login using JWT session tokens stored in local storage.
- **Financial Dashboard**:
  - Net Balance, Total Income, and Total Expense calculators.
  - Interactive charts (Pie Chart for expense category breakdown, Bar Chart for monthly cash flow).
  - Clean transaction form with validations and dynamic fields.
- **Transaction History**: Responsive table with filtering by type, search bar, sorting by date/amount, and delete actions.
- **CSV Data Export**: One-click download of all transaction history in `.csv` format.
- **Security**: Password hashing using bcryptjs and protected API endpoints.

---

## Directory Structure

```text
expense-tracker/
├── client/                  ← React frontend (Vite)
│   ├── src/
│   │   ├── components/      ← TransactionForm, Charts, Table
│   │   ├── pages/           ← Dashboard, Login, Register
│   │   ├── hooks/           ← useTransactions, useAuth
│   │   ├── api/             ← axios instance + API calls
│   │   └── App.tsx
│   └── package.json
│
├── server/                  ← Node.js backend
│   ├── src/
│   │   ├── routes/          ← auth.ts, transactions.ts
│   │   ├── middleware/      ← authMiddleware.ts
│   │   ├── controllers/     ← transactionController.ts
│   │   └── index.ts
│   ├── prisma/
│   │   └── schema.prisma    ← DB schema
│   └── package.json
│
└── README.md
```

---

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)

### Quick Start Instructions

Run the backend and frontend in separate terminals:

#### Terminal 1: Setup & Start Backend Server
1. Navigate to the `server/` directory:
   ```bash
   cd server
   ```
2. Initialize database & run migrations (creates the local `dev.db` SQLite database):
   ```bash
   npx prisma migrate dev --name init
   ```
3. Start the Express development server:
   ```bash
   npm run dev
   ```
   *The server runs on http://localhost:5000.*

#### Terminal 2: Start Frontend Client
1. Navigate to the `client/` directory:
   ```bash
   cd client
   ```
2. Start the Vite React client:
   ```bash
   npm run dev
   ```
   *The client runs on http://localhost:5173.*
   
Open **http://localhost:5173** in your web browser. You can login using the seeded test account:
* **Email**: `test@example.com`
* **Password**: `password123`


---

## API Documentation

### Authentication Routes
- **POST `/api/auth/register`**: Registers a new user. Returns JWT token.
- **POST `/api/auth/login`**: Authenticates user. Returns JWT token.
- **GET `/api/auth/me`**: Retrieves details of the currently authenticated user (requires authorization header).

### Transaction Routes
*All routes below require the header `Authorization: Bearer <token>`.*
- **GET `/api/transactions`**: Fetches all transactions for the user, ordered by date descending.
- **POST `/api/transactions`**: Creates a new transaction (requires `type`, `amount`, `category`, `date`, and optional `note`).
- **DELETE `/api/transactions/:id`**: Deletes a transaction (user must own the transaction).
- **GET `/api/transactions/export`**: Downloads all transaction logs as a `.csv` file attachment.
