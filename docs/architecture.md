# System Architecture

## High-Level Overview

The Beatific Extension is a client-side React application that operates within the Chrome Extension environment (Manifest V3). It primarily functions as a "New Tab" replacement, retrieving user data from a remote API and persisting session state via `localStorage`.

### Directory Structure

```
extension/
├── public/              # Static assets (manifest.json, icons)
├── src/
│   ├── api/             # API client & REDUX STORE
│   │   ├── slices/      # Redux Toolkit slices
│   │   └── store.ts     # Main store configuration
│   ├── background/      # Extension background scripts
│   ├── components/      # Reusable React components
│   ├── pages/           # Route-based page components
│   ├── main.tsx         # Entry point for New Tab page
│   └── App.tsx          # Main routing & layout
└── dist/                # Production build output
```

```mermaid
graph TD
    User[User] -->|Opens New Tab| UI[React App (New Tab)]
    UI -->|Reads/Writes| LocalStore[localStorage (Tokens & Settings)]
    UI -->|HTTPS / JSON| API[Remote Backend API]

    subgraph Chrome Extension MV3
        UI
        BG[Background Worker]
    end

    BG -.->|Lifecycle Events| UI

    style UI fill:#f9f,stroke:#333,stroke-width:2px
    style API fill:#bbf,stroke:#333,stroke-width:2px
```

## Data Flow

1.  **Initialization**:

    - User opens a new tab.
    - React app initializes (`src/main.tsx`).
    - State is hydrated from Redux store / `localStorage`.

2.  **Authentication**:

    - Login credentials submitted via UI.
    - `src/api/authApi.ts` POSTs to Backend.
    - Backend returns JWT.
    - Frontend stores JWT in `localStorage` key `authToken`.

3.  **Data Fetching**:
    - Components/Pages trigger async Redux thunks or use API hooks.
    - `src/api/*` modules attach `Authorization: Bearer <token>` header.
    - Response data updates Redux Global State.
    - UI re-renders.

## Module Responsibilities

| Module            | Location                      | Responsibility                                                                                                 |
| ----------------- | ----------------------------- | -------------------------------------------------------------------------------------------------------------- |
| **UI Components** | `src/components/`             | Presentational logic, dashboards, widgets.                                                                     |
| **Pages**         | `src/pages/`                  | Route-level views (e.g., Main Dashboard, Login).                                                               |
| **API Layer**     | `src/api/`                    | Typed functions for HTTP requests. Handles request construction and error transformations.                     |
| **State**         | `src/store.ts`, `src/slices/` | Redux store configuration and state slices (User, Settings, etc.).                                             |
| **Background**    | `src/background/`             | Service worker for handling extension-level events (install, update, context menus) independent of the UI tab. |

## State Management

The application uses **Redux Toolkit** for global state management.

- **Store Location**: `src/api/store.ts` (unconventional, collocated with API logic).
- **Key Slices**:
  - `auth`: Manages authentication status and user profile data.
  - `planner`: Handles todo lists, schedules, and drag-and-drop state.
  - `dailyQuestion`: Manages the daily reflection inputs.
  - `relaxSounds`: Controls audio playback state and volume.
  - `form`: Temporary state for complex multi-step forms.

## Extension Permissions

The `manifest.json` requests the following permissions:

| Permission | Purpose                                                                                                         |
| ---------- | --------------------------------------------------------------------------------------------------------------- |
| `storage`  | **Critical**. Used to persist user preferences and occasionally auth tokens (though `localStorage` is primary). |
| `tabs`     | Used by the Background Worker to programmatically open the New Tab page (e.g., on clicking the extension icon). |

## Security & Secrets

### Token Storage

- **Tokens**: JWTs are stored in `localStorage`.
  - _Note_: This is susceptible to XSS. Ensure all dependencies are trusted and CSP is strict.
- **Secrets**: **NEVER** store API secrets or private keys in the client-side code (`.env` variables in the build are public).

### Environment Variables

- `VITE_API_BASE_URL`: Public-facing URL for the backend. Safe to expose.
- _Avoid_: Do not add keys beginning with `VITE_SECRET_` unless they are intended to be public.

## Build & Deployment

- **Tooling**: Vite + `@crxjs/vite-plugin`.
- **Development**:
  - `yarn dev` starts a websocket server for HMR.
  - The extension loads into Chrome from the `dist` folder.
- **Production**:
  - `yarn build` creates a static, minified bundle in `dist/`.
  - JS/CSS assets are hashed for caching.
  - **Manifest**: Automatically validated and copied to `dist/`.
