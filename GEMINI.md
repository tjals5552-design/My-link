# Gemini Instructional Context - my-link

Welcome! This file acts as the primary instructional context and repository guide for future Gemini CLI sessions in this workspace. It maps out the directory layout, development conventions, architectural insights, and essential run commands.

---

## 🚀 Project Overview

The workspace contains a modern Next.js application, located in the `my-profile` subdirectory, along with global configuration and instruction files.

*   **Primary Subproject:** `my-profile/`
*   **Tech Stack:**
    *   **Framework:** Next.js (v16.2.9) with React (v19.2.4)
    *   **Styling:** Tailwind CSS (v4) with `@tailwindcss/postcss` (v4)
    *   **Language:** TypeScript (v5)
    *   **Linter:** ESLint (v9) using flat config `eslint.config.mjs`

---

## 🤖 Next.js Agent Rules (CRITICAL)

> ⚠️ **IMPORTANT:** This project uses a canary/pre-release version of Next.js 16 with React 19 which contains significant breaking changes compared to older versions. APIs, caching components, configurations, and file structures will differ from your offline training data.

### 1. Direct Documentation Reference
*   **Source of Truth:** Version-matched Next.js documentation is bundled directly inside the project's dependencies at:
    `my-profile/node_modules/next/dist/docs/`
*   **Rule:** Before modifying any routing, caching, server/client components, or Next.js configurations, **ALWAYS** find and read the relevant guide inside `my-profile/node_modules/next/dist/docs/`. Do not rely on training data or external web lookups.

### 2. Client-Side Navigation & Instant Shell Validation
*   **Issue:** Slow client-side navigation cannot be resolved by standard `<Suspense>` boundaries alone if they are misplaced, as shared layouts can block instant transitions.
*   **Solution:** Export `unstable_instant` from routes to validate the static shell structure during development and build time.
*   **Reference:** Read `my-profile/node_modules/next/dist/docs/01-app/02-guides/instant-navigation.md` before making client navigation changes.
*   **Example Route Config:**
    ```tsx
    export const unstable_instant = { prefetch: 'static' }
    ```

---

## 🛠️ Building, Running & Testing

All major actions must be executed from or targeted at the `my-profile` subdirectory.

| Task | Command | Description |
| :--- | :--- | :--- |
| **Development** | `npm run dev` (run inside `my-profile/`) | Starts the Next.js development server. |
| **Production Build** | `npm run build` (run inside `my-profile/`) | Compiles and optimizes the app for production. |
| **Production Start** | `npm run start` (run inside `my-profile/`) | Runs the built production server locally. |
| **Linting** | `npm run lint` (run inside `my-profile/`) | Runs ESLint checks using the flat configuration. |

---

## 📂 Key Directory & File Structure

```txt
C:\Users\82109\Documents\my-link\
├── README.md                 # Workspace-level readme
├── GEMINI.md                 # This instruction file (Team-shared/Conventions)
└── my-profile/               # Next.js web application
    ├── AGENTS.md             # Custom agent rules entry point
    ├── CLAUDE.md             # Import reference to AGENTS.md
    ├── next.config.ts        # Next.js application configuration
    ├── tsconfig.json         # TypeScript compiler configuration
    ├── eslint.config.mjs     # ESLint v9 configuration
    ├── app/                  # App Router components & pages
    │   ├── layout.tsx        # Root HTML structure and font loaders
    │   ├── page.tsx          # Homepage client/server component
    │   └── globals.css       # Tailwind v4 import and styles
    └── public/               # Static assets (SVGs, favicon)
```

---

## 🎨 Development & Styling Conventions

### 1. Styling
*   The project uses **Tailwind CSS v4** configured with PostCSS.
*   The core styles are loaded in `my-profile/app/globals.css`.
*   Maintain utility-class-first layout design following the theme defaults.

### 2. Path Aliases
*   The project is configured with a path alias: `@/*` resolves to `./*` relative to the `my-profile/` root directory.
*   **Example:** Use `import Image from "@/public/next.svg"` to import assets and components cleanly.

### 3. TypeScript & Linter Compliance
*   **Strict Types:** TS is set to strict mode. Avoid `any` types or unsafe type casting.
*   **ESLint:** Keep code format clean and free of lint errors before builds.

---

## 📝 Future Tasks & Guidelines

*   **When writing components:** Focus on server component by default where possible. Leverage modern React 19 features correctly (e.g., promises, forms, cache declarations).
*   **Testing:** If adding/modifying route behaviors, verify page structures and instant-navigation shells using build validations.
