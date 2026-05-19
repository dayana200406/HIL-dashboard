# HIL Dashboard (v1)

Single internal web app that wraps three [Metabase](https://www.metabase.com/) public dashboards behind Firebase Authentication. The React shell handles login, layout, and routing only; all chart logic stays in Metabase.

## Recommended folder structure

```
├── public/
├── src/
│   ├── components/       # AppShell, ProtectedRoute
│   ├── config/           # Dashboard URL helpers (env + defaults)
│   ├── context/          # AuthProvider + useAuth
│   ├── lib/              # Firebase initialization
│   ├── pages/            # LoginPage, DashboardEmbedPage
│   ├── App.jsx           # Route table
│   ├── main.jsx          # Root + BrowserRouter + AuthProvider
│   ├── index.css         # Global layout + theme tokens
│   └── vite-env.d.ts     # Vite env typings (optional)
├── .env.example
├── .gitignore
├── eslint.config.js
├── index.html
├── netlify.toml
├── package.json
└── vite.config.js
```

## Required npm packages

| Package            | Role                                      |
| ------------------ | ----------------------------------------- |
| `react` / `react-dom` | UI                                         |
| `vite` / `@vitejs/plugin-react` | Dev server and production build |
| `react-router-dom` | `/login`, `/dashboard/:tab` routing       |
| `firebase`         | Firebase Auth (email + password)          |

Install (already reflected in `package.json`):

```bash
npm install firebase react-router-dom
```

## Step-by-step local setup

1. **Clone or open this folder** in Cursor (or any editor).
2. **Install dependencies:** `npm install`
3. **Environment:** copy `.env.example` to `.env` and fill in Firebase keys (see below). Metabase URLs are optional; defaults match your public dashboards.
4. **Run the app:** `npm run dev` and open the printed local URL (usually `http://localhost:5173`).
5. **Sign in** with a Firebase user that has Email/Password enabled in the Firebase console.

## Firebase setup guide

1. Go to [Firebase Console](https://console.firebase.google.com/) and create a project (or pick an existing one).
2. **Register a web app:** Project overview → Add app → Web. Copy the config object fields.
3. **Enable Authentication:** Build → Authentication → Sign-in method → enable **Email/Password**.
4. **Create users:** Authentication → Users → Add user (team accounts).
5. Map config into `.env` (Vite only exposes variables prefixed with `VITE_`):

   - `apiKey` → `VITE_FIREBASE_API_KEY`
   - `authDomain` → `VITE_FIREBASE_AUTH_DOMAIN`
   - `projectId` → `VITE_FIREBASE_PROJECT_ID`
   - `storageBucket` → `VITE_FIREBASE_STORAGE_BUCKET`
   - `messagingSenderId` → `VITE_FIREBASE_MESSAGING_SENDER_ID`
   - `appId` → `VITE_FIREBASE_APP_ID`

6. **Authorized domains:** Authentication → Settings → Authorized domains — add your Netlify domain (e.g. `your-site.netlify.app`) before production testing.

No Firestore or Realtime Database is required for v1.

## React routing

- `/login` — login form (redirects to the requested dashboard if already signed in).
- `/dashboard/case-coverage`, `/dashboard/tat`, `/dashboard/errors` — authenticated shell + iframe.
- `/` and unknown paths redirect to Case Coverage.
- `ProtectedRoute` wraps the layout and redirects anonymous users to `/login`.

## Netlify deployment

1. Push the repository to GitHub (or connect Netlify to your Git provider).
2. In Netlify: **Add new site** → Import from Git → pick the repo.
3. Build settings (also in `netlify.toml`):

   - **Build command:** `npm run build`
   - **Publish directory:** `dist`

4. **Environment variables:** Site settings → Environment variables — add the same keys as in `.env` (`VITE_FIREBASE_*`, optional `VITE_METABASE_*`). Redeploy after changes.
5. Confirm **SPA fallback** is active (`[[redirects]]` in `netlify.toml` sends all routes to `index.html`).

## Example Metabase iframe

Public dashboards load in a full-width iframe:

```html
<iframe
  title="Metabase: Case Coverage"
  src="https://meta.5cn.co.in/public/dashboard/79976dc0-9ba3-43a6-8f87-58d4eb849ee5"
  loading="lazy"
  referrerpolicy="strict-origin-when-cross-origin"
  allow="fullscreen"
></iframe>
```

In this project, the `src` comes from `getDashboardUrls()` in `src/config/dashboardUrls.js` (env overrides with safe defaults).

## `.env` example

See `.env.example` in the repo root. Duplicate it as `.env` for local development; never commit real secrets.

## UI notes (v1)

- **Inter** via Google Fonts in `index.html`.
- **Slate sidebar** (`#0f172a`) and **light main surface** (`#f1f5f9`) with **blue** accents (`#2563eb`).
- **Cards** use `12px` radius and a soft combined shadow; no heavy gradients on the chrome (only small logo tiles).
- **Responsive:** sidebar stacks above content on narrow viewports; iframe keeps a readable minimum height.

## Scripts

| Command         | Description        |
| --------------- | ------------------ |
| `npm run dev`   | Vite dev server    |
| `npm run build` | Production bundle  |
| `npm run preview` | Serve `dist` locally |
| `npm run lint`  | ESLint             |

## Dashboard source links (reference)

- Case Coverage: `https://meta.5cn.co.in/public/dashboard/79976dc0-9ba3-43a6-8f87-58d4eb849ee5`
- TAT: `https://meta.5cn.co.in/public/dashboard/a2e3e07d-78ad-4617-9ed9-03db8182b255`
- Errors: `https://meta.5cn.co.in/public/dashboard/47d86f19-f93e-4b4f-9a38-87414df0efee`

## Version 1 scope

- Public Metabase URLs only (no signed embedding or backend proxy).
- Frontend remains independent of Metabase query definitions; swap URLs or edit dashboards in Metabase without React changes.
