# Virtual Stock Trading App (React + Vite + Tailwind)

A fully client-side virtual stock trading simulator. No backend — all data is stored in LocalStorage.

## Features
- **Auth**: Simulated login/register (LocalStorage)
- **Roles**: Admin and User
- **Admin**: View users, add/remove stocks, reset database
- **User**: Stock list with buy/sell, portfolio, leaderboard
- **Starting balance**: ₹1,00,000 per new user
- **Live prices**: Auto-updating every few seconds (random walk)
- **Leaderboard**: Ranks by total portfolio value
- **Global state**: React Context API (auth + stocks)
- **Charts**: Recharts (allocation pie + total value over time)
- **Styling**: Tailwind CSS, responsive
- **Persistence**: All data saved to LocalStorage

## Tech Stack
- Vite + React 18
- React Router v6
- Tailwind CSS 3
- Recharts

## Getting Started

### 1) Install
```bash
npm install
```

### 2) Run Dev Server
```bash
npm run dev
```
Open the printed local URL.

### 3) Default Accounts
- Admin: `admin` / `123`
- User: `surya` / `123`

Or register a new account on the Register page.

## Project Structure
```
src/
  components/
    Navbar.jsx
    StockList.jsx
    Portfolio.jsx
    Leaderboard.jsx
    AdminPanel.jsx
  contexts/
    AuthContext.jsx
    StockContext.jsx
  pages/
    Login.jsx
    Register.jsx
    Dashboard.jsx
    AdminDashboard.jsx
  data/
    stocks.json
  utils/
    storage.js
  App.jsx
  main.jsx
  index.css
```

## How It Works
- **LocalStorage keys** defined in `src/utils/storage.js` keep users, stocks, current user, and price history.
- **Seeding**: On first load, `seedInitialData()` inserts default users and stocks from `src/data/stocks.json`.
- **Auth**: `src/contexts/AuthContext.jsx` provides `login`, `register`, `logout`, and stores `user`.
- **Stocks & Trading**: `src/contexts/StockContext.jsx` manages stock prices (random walk), buy/sell operations, computing portfolio/total values, and history tracking.
- **UI**: Pages and components render dashboards, tables, and charts.

## GitHub Pages Deployment
There are two options. Pick one.

### Option A: Set base with environment variable (no file edits)
1) Build with the base path env.
```bash
# Replace <repo> with your repository name
$env:VITE_BASE="/\u003crepo\u003e/"; npm run build
```
For macOS/Linux:
```bash
VITE_BASE="/\u003crepo\u003e/" npm run build
```
2) Deploy the `dist` folder.
```bash
npm run deploy
```

### Option B: Hardcode the base in `vite.config.js`
Edit `vite.config.js` and set:
```js
export default defineConfig({
  plugins: [react()],
  base: '/<repo>/',
})
```
Then:
```bash
npm run build
npm run deploy
```

### Notes
- This repo includes `404.html` so SPA routes work on GitHub Pages.
- If deploying under a custom domain or root (`/`), keep `base: '/'`.

## Resetting the App
- Use the Admin page's "Reset Database" button to clear LocalStorage and reseed defaults.

## License
MIT
