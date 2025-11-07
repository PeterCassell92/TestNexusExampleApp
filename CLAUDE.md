# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React-based banking application demo built with TypeScript, Vite, and React Router. It simulates a basic enterprise banking interface with dashboard, accounts management, and transaction viewing capabilities.

## Development Commands

### Starting Development
```bash
cd src
npm run dev
```
Development server runs on port 3000 (configured to bind to 0.0.0.0).

### Building for Production
```bash
cd src
npm run build
```

### Preview Production Build
```bash
cd src
npm run preview
```

## Architecture

### Project Structure
The application source code is located in `src/src/` (note the nested src directory):
- `src/src/pages/` - Page-level components (LoginPage, DashboardPage, AccountsPage)
- `src/src/components/` - Reusable UI components (Sidebar, TransactionsTable, DepositModal)
- `src/src/types/` - TypeScript type definitions
- `src/src/utils/` - Utility functions (e.g., transaction data generation)

### Routing Architecture
The app uses React Router v6 with these routes:
- `/` - Redirects to `/login`
- `/login` - Login page (no authentication logic implemented)
- `/dashboard` - Main dashboard with stats and conditional transaction history
- `/accounts` - Account management with deposit/withdraw UI

Routing is configured in [src/src/App.tsx](src/src/App.tsx), which wraps all pages with BrowserRouter.

### State Management
The application uses React hooks for local state management:
- No global state management library (Redux, Zustand, etc.)
- Each page manages its own state independently
- Sidebar expansion state is maintained per-page
- Navigation handled through React Router's `useNavigate` hook

### Data Model
The primary data type is `TransactionRecord` defined in [src/src/types/Transaction.ts](src/src/types/Transaction.ts):
```typescript
interface TransactionRecord {
  id: string;
  reference: string;
  value: number;
  date: Date;
  status: 'Pending' | 'Completed';
}
```

Transaction data is generated client-side using `generateTransactions()` utility, which creates 60 spoofed transactions with the first 2 marked as "Pending" and the rest as "Completed".

### Key Components

**TransactionsTable** ([src/src/components/TransactionsTable.tsx](src/src/components/TransactionsTable.tsx))
- Displays paginated transaction data (20 items per page)
- Implements custom pagination logic with ellipsis for many pages
- Uses `useMemo` for performance optimization
- Formats currency and dates using `Intl` APIs
- All elements include `data-testid` attributes for testing

**Sidebar** ([src/src/components/Sidebar.tsx](src/src/components/Sidebar.tsx))
- Toggleable navigation menu
- Handles routing through callbacks to parent components

**DepositModal** ([src/src/components/DepositModal.tsx](src/src/components/DepositModal.tsx))
- Modal for deposit amount input
- Includes basic validation (positive numbers only)

### Styling
- CSS is defined in `src/src/index.css`
- Uses inline styles for component-specific styling
- No CSS modules or styled-components
- CSS classes: `.app-container`, `.main-content`, `.account-card`, `.account-details`, `.btn`, `.btn-secondary`

### Testing Considerations
The codebase includes extensive `data-testid` attributes throughout components, indicating it's designed to be tested with testing libraries like React Testing Library. However, no test files are currently present in the repository.

## TypeScript Configuration
- Target: ES2020
- Module resolution: bundler mode
- Strict mode enabled with `noUnusedLocals` and `noUnusedParameters`
- React JSX transform configured
- Configuration in [src/tsconfig.json](src/tsconfig.json)

## Important Notes
- All npm commands must be run from the `src/` directory (not the root)
- The application has no backend - all data is generated client-side
- No authentication is implemented; login page is decorative
- Account balances and transactions are hardcoded/generated, not persistent
