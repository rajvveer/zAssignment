# FinTrack — Personal Finance Dashboard

A clean, interactive finance dashboard built with React to help users track and understand their financial activity.

![React](https://img.shields.io/badge/React-19-blue)
![Vite](https://img.shields.io/badge/Vite-8-purple)
![License](https://img.shields.io/badge/License-MIT-green)

## Features

### 1. Dashboard Overview
- **Summary cards** showing Total Balance, Total Income, Total Expenses, and Transaction Count
- **Balance Trend chart** — Area chart comparing income vs expenses over time
- **Spending Breakdown** — Donut chart showing expense distribution by category
- **Recent Transactions** — Quick view of latest transactions

### 2. Transactions Section
- Full list of transactions with Date, Description, Category, Type, and Amount
- **Search** by description or category
- **Filter** by type (income/expense) and category
- **Sort** by date, amount, description, or category (ascending/descending)
- **Pagination** with smart page number display
- **Export** to CSV or JSON

### 3. Role-Based UI (RBAC Simulation)
- **Admin** role: Can add, edit, and delete transactions
- **Viewer** role: Read-only access — action buttons are hidden
- Switch roles using the dropdown in the sidebar

### 4. Insights Section
- Highest spending category with percentage breakdown
- Savings rate calculation
- Average expense per transaction
- Best and worst months by savings
- Largest single expense
- Monthly comparison bar chart
- Monthly breakdown with visual bars
- Category ranking with progress bars

### 5. State Management
- React Context + `useReducer` for centralized state
- Handles transactions, role, dark mode, and filters
- **LocalStorage persistence** — data survives page refresh

### 6. UI/UX
- Clean, minimal design with Inter font
- Light and dark mode toggle
- Fully responsive (desktop, tablet, mobile)
- Sidebar navigation with mobile drawer
- Graceful empty states when no data matches filters
- Subtle hover effects and transitions

## Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | UI framework |
| Vite 8 | Build tool / dev server |
| Tailwind CSS v3 | Utility-first styling framework |
| Recharts | Charts (Area, Pie, Bar) |
| Lucide React | Icons |
| LocalStorage | Data persistence |

## Project Structure

```
src/
├── components/
│   ├── Charts.jsx              # Balance trend & spending breakdown charts
│   ├── DashboardPage.jsx       # Dashboard page layout
│   ├── InsightsPage.jsx        # Insights page with metrics & charts
│   ├── Sidebar.jsx             # Navigation sidebar with role selector
│   ├── SummaryCards.jsx        # Summary metric cards
│   ├── TransactionModal.jsx    # Add/Edit transaction form modal
│   ├── TransactionsPage.jsx    # Full transactions page
│   └── TransactionsTable.jsx   # Table with search, filter, sort, pagination
├── context/
│   └── AppContext.jsx          # State management (Context + useReducer)
├── data/
│   └── mockData.js             # Mock transaction data generator
├── utils/
│   └── helpers.js              # Formatting and export utilities
├── App.jsx                     # Root app with page routing
├── index.css                   # Tailwind directives and CSS variables
└── main.jsx                    # Entry point
```

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd assignment

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173/`.

### Build for Production

```bash
npm run build
```

The production build will be output to the `dist/` folder.

## Design Approach

- **Typography-first**: Inter font with careful sizing hierarchy (no fancy gradients — just clean type and spacing)
- **Color system**: CSS custom properties mapped to a Tailwind CSS configuration for systematic light/dark theming
- **Component modularity**: Each component is self-contained and heavily utilizes Tailwind utilities for structural separation
- **Responsive design**: Tailwind responsive modifiers (`md:`, `lg:`, `xl:`) managing CSS Grid and Flexbox layouts implicitly
- **State architecture**: Single source of truth via Context + useReducer pattern, persisted to LocalStorage
- **Accessibility**: Semantic HTML, proper label associations, keyboard-navigable controls

## Optional Enhancements Implemented
- ✅ Tailwind CSS refactor for optimal performance and rapid design iteration
- ✅ Dark mode with system toggle natively supported through Tailwind's `class` strategy
- ✅ Data persistence via LocalStorage
- ✅ Export functionality (CSV and JSON)
- ✅ Smooth transitions and hover animations
- ✅ Advanced filtering and sorting

## License

MIT
