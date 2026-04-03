# FinanceIQ – Personal Finance Dashboard

A clean, interactive, and fully responsive personal finance dashboard built with **React + Vite + Tailwind CSS**. Designed to track income, expenses, and spending patterns with a premium dark-mode-first UI.

---

## 🚀 Live Preview

> Run locally with `npm run dev` (see setup below)

---

## ✨ Features

### 1. Dashboard Overview
- **4 Summary Cards** — Total Balance, Income, Expenses, Savings Rate with animated count-up numbers and trend indicators
- **Income vs Expenses Chart** — Monthly area chart (Recharts) with gradient fills and custom tooltips
- **Spending by Category** — Donut pie chart with interactive legend and percentage breakdowns
- **Recent Transactions** — Quick-view widget showing the 6 most recent entries

### 2. Transactions Section
- Full **sortable, filterable table** with pagination (10 per page)
- **Real-time search** across description and category
- **Filters**: type (All / Income / Expense), category dropdown, date range (from–to)
- **Sort controls**: by Date, Amount, or Category (ascending/descending)
- Responsive **mobile card layout** for small screens
- **Add Transaction** (Admin only) — modal form with validation
- **Edit Transaction** (Admin only) — pre-filled modal for any row
- **Delete Transaction** (Admin only) — with confirmation dialog
- **Export CSV** — exports currently-filtered data to a downloadable `.csv` file

### 3. Role-Based UI (Simulated RBAC)
| Feature | Admin | Viewer |
|---|:---:|:---:|
| View all data | ✅ | ✅ |
| Add transactions | ✅ | ❌ |
| Edit transactions | ✅ | ❌ |
| Delete transactions | ✅ | ❌ |
| Reset data | ✅ | ❌ |
| Export CSV | ✅ | ✅ |

Toggle roles with the **Admin / Viewer** button in the header (persisted in localStorage).

### 4. Insights Section
- **KPI Cards**: Highest spending category, best month, avg monthly spend, savings rate health
- **Monthly Net Balance** bar chart — green/red bars showing per-month surplus or deficit
- **Top Spending Categories** — horizontal progress bars ranked by total spend
- **Monthly Comparison Table** — last 3 months: income, expenses, balance, savings %
- **Spending Radar Chart** — spider/radar view of category distribution

### 5. State Management
- **React Context + useReducer** — single global store
- Actions: `SET_ROLE`, `SET_FILTER`, `RESET_FILTERS`, `ADD_TRANSACTION`, `UPDATE_TRANSACTION`, `DELETE_TRANSACTION`, `SET_PAGE`, `RESET_TO_DEFAULTS`
- **localStorage persistence** — transactions and selected role survive page refresh

### 6. UI / UX
- **Dark mode** (default) with full **light mode** toggle — persisted per session
- Animated entry effects (`fadeIn`, `slideUp`) on page load
- Animated count-up numbers on summary cards
- Smooth hover states, micro-interactions on all interactive elements
- Custom scrollbar styling
- **Responsive** — works on mobile (320px), tablet, and desktop (1440px+)
- Empty states handled gracefully with icons and messaging
- Form validation with inline error messages

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Dashboard/
│   │   ├── SummaryCards.jsx      # 4 animated KPI cards
│   │   ├── IncomeExpenseChart.jsx # Area chart (Recharts)
│   │   ├── CategoryPieChart.jsx   # Donut chart
│   │   └── RecentTransactions.jsx # Latest 6 transactions widget
│   ├── Transactions/
│   │   ├── TransactionTable.jsx  # Main table with pagination
│   │   ├── TransactionFilters.jsx # Search + filter controls
│   │   ├── TransactionModal.jsx  # Add/Edit modal form
│   │   └── TransactionActions.jsx # Export CSV + Reset buttons
│   ├── Layout/
│   │   ├── Sidebar.jsx           # Navigation + dark mode toggle
│   │   └── Header.jsx            # Top bar + role switcher
│   └── ui/
│       ├── RoleSwitcher.jsx      # Admin/Viewer toggle button
│       └── EmptyState.jsx        # Empty placeholder component
├── context/
│   └── AppContext.jsx            # Global state (Context + useReducer)
├── data/
│   └── mockData.js               # 60+ transactions, categories, colors
├── pages/
│   ├── DashboardPage.jsx
│   ├── TransactionsPage.jsx
│   └── InsightsPage.jsx
├── App.jsx                       # Root shell + routing
├── App.css                       # Light mode overrides
└── index.css                     # Tailwind base + design system
```

---

## 🛠️ Setup & Installation

### Prerequisites
- Node.js 18+ and npm

### Steps

```bash
# 1. Clone or navigate to the project directory
cd finance-dashboard

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev

# 4. Open in browser
# http://localhost:5173
```

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🧰 Tech Stack

| Tool | Purpose |
|---|---|
| React 19 | UI framework |
| Vite | Dev server and bundler |
| Tailwind CSS 3 | Utility-first styling |
| Recharts | Charts (AreaChart, PieChart, BarChart, RadarChart) |
| Lucide React | Icon library |
| localStorage | Data persistence |

---

## 🎨 Design Decisions

- **Dark-first design** with a deep navy/slate palette (`#0a0e1a` → `#243055`) for a premium financial app feel
- **Glass-morphism cards** (`backdrop-blur + translucent bg`) for depth without clutter
- **Color coding**: Emerald for income, Rose for expenses, Purple/Blue accents for brand
- **Inter font** (Google Fonts) for clean, modern readability
- **CSS custom animations** (`fadeIn`, `slideUp`) instead of heavy animation libraries
- **Reusable design tokens** — all colors, shadows, button styles defined once in `tailwind.config.js` and `index.css`

---

## 📊 Mock Data

60+ transactions spanning January–June 2025 across 13 categories:
- **Income**: Salary, Freelance, Investments, Other
- **Expenses**: Food & Dining, Shopping, Transport, Entertainment, Healthcare, Utilities, Rent, Travel, Education

---

## 📝 Optional Enhancements Implemented

- ✅ Dark mode toggle
- ✅ Data persistence (localStorage)
- ✅ CSV export
- ✅ Animations and transitions
- ✅ Advanced filtering (search + type + category + date range)
- ✅ Radar chart spending pattern visualization
