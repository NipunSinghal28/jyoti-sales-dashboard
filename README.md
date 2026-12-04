# NORTHLINE | Sales Workspace

## Setup
- Install Node.js 20+.
- Run `npm install`.
- Run `npm run dev` and open the Vite URL.

## Build and preview
- Run `npm run lint`.
- Run `npm run build`.
- Run `npm run preview` to verify the production build locally.

## API fixtures
The dashboard reads `GET /api/summary.json` and `GET /api/transactions.json` from the Vite `public` directory. The supplied JSON fixtures are the source of truth and should not be modified. Empty-state fixtures are in `public/api/empty/`.

## Main components
- `App.jsx`: fetch lifecycle, filter state, inclusive date filtering, invalid date-range feedback, loading/error/retry states.
- `SummaryGrid.jsx` and `StatCard.jsx`: summary cards based on the full summary fixture; table filters do not change these totals.
- `TransactionsTable.jsx`: accessible transaction table and no-results state.
- `Sidebar.jsx` and `Header.jsx`: dashboard navigation shell.
- CSS Modules in `src/styles/` and `App.module.css`: component and responsive styling.

## Filters
Status and date filters are combined with AND logic. The from/to dates are inclusive. Reset clears all filters. An invalid reversed date range displays feedback and no matching rows.

## Responsive behavior
The summary grid uses four columns at desktop width, two columns at tablet widths, and one column below 600px. The transaction table scrolls inside its own container.


# Jyoti Sales Dashboard

A responsive and interactive sales analytics dashboard developed for Jyoti Pandey. The application provides a centralized view of sales performance, transaction activity, payment statuses, and key business metrics.

**Live Dashboard:** https://jyoti-sales-dashboard.vercel.app/

**GitHub Repository:** https://github.com/NipunSinghal28/jyoti-sales-dashboard

---

## 1. Project Overview

The Jyoti Sales Dashboard is designed to present sales and transaction information through a clean, user-friendly dashboard interface.

It enables users to monitor important business metrics, review individual transactions, and filter records based on transaction status and dates.

## 2. Key Features

- **KPI Cards:** Display paid revenue, total transactions, pending transactions, and refunded transactions.
- **Transaction Management:** View transaction records with relevant details.
- **Status Filtering:** Filter transactions by Paid, Pending, and Refunded status.
- **Date Filtering:** Narrow down transaction records using date filters.
- **API Integration:** Load dashboard information from structured JSON files.
- **Responsive UI:** Dashboard layout designed to work across different screen sizes.
- **Production Deployment:** Hosted on Vercel for online access.

## 3. Technology Stack

| Technology | Purpose |
|---|---|
| React | Frontend development |
| Vite | Development server and build tool |
| JavaScript | Application logic |
| CSS | Styling and responsive layout |
| JSON | Dashboard data storage |
| Git & GitHub | Source code management |
| Vercel | Application hosting and deployment |

## 4. Project Structure

```text
jyoti-sales-dashboard/
│
├── public/
│   └── api/
│       ├── summary.json
│       └── transactions.json
│
├── src/
│   ├── Components and UI
│   ├── Application logic
│   └── Styling
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── .gitignore
└── README.md
```

The `src/` directory contains the React application, dashboard components, application logic, and styling.

The `public/api/` directory contains the JSON data files used by the dashboard.

## 5. Data Structure

The application uses two JSON files:

### summary.json

Stores the dashboard's key performance indicators.

Example:

```json
{
  "currency": "INR",
  "paidRevenue": 56280,
  "totalTransactions": 36,
  "pendingTransactions": 6,
  "refundedTransactions": 8
}
```

### transactions.json

Stores individual transaction records, including:

- Transaction ID
- Transaction date
- Product name
- Quantity
- Unit price
- Transaction amount
- Payment status
- Sales channel

Example:

```json
{
  "id": "TXN-1001",
  "date": "2026-11-01",
  "product": "Travel pouch",
  "quantity": 3,
  "unitPrice": 890,
  "amount": 2670,
  "status": "Paid",
  "channel": "Retail"
}
```

## 6. Local Installation and Setup

### Prerequisites

- Node.js and npm
- Git
- A code editor such as Visual Studio Code

### Step 1: Clone the repository

```bash
git clone https://github.com/NipunSinghal28/jyoti-sales-dashboard.git
```

### Step 2: Navigate to the project directory

```bash
cd jyoti-sales-dashboard
```

### Step 3: Install dependencies

```bash
npm install
```

### Step 4: Start the development server

```bash
npm run dev
```

Open the local URL displayed in the terminal to access the dashboard.

## 7. Production Build

To generate an optimized production build, execute:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

The generated production files are stored in the `dist/` directory.

## 8. Deployment

The application is deployed using Vercel.

**Deployment URL:** https://jyoti-sales-dashboard.vercel.app/

The source code is maintained in GitHub. Subsequent changes pushed to the connected GitHub repository can trigger automatic Vercel deployments.

## 9. Updating Dashboard Data

To update the dashboard data:

1. Open `public/api/summary.json` to update the KPI values.
2. Open `public/api/transactions.json` to add, edit, or remove transaction records.
3. Ensure that the summary figures remain consistent with the transaction records.
4. Test the updated application locally.
5. Commit and push the changes to GitHub.

## 10. Project Deliverables

| Deliverable | Link |
|---|---|
| Source Code | https://github.com/NipunSinghal28/jyoti-sales-dashboard |
| Live Dashboard | https://jyoti-sales-dashboard.vercel.app/ |
| Documentation | README.md |

---

**Project:** Develop Responsive Dashboard UI Panel Layout for Jyoti Pandey

**Job ID:** HijtkE4yeRrEHZ98FoLn

**Assignment ID:** IFzkejCLU2PGEVObCCETXPCG3rH2_HijtkE4yeRrEHZ98FoLn

**Developed by:** Nipun Singhal
