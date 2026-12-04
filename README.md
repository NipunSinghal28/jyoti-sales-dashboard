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
