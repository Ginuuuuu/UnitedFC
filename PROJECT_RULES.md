# UnitedFC Project Rules

This document is the permanent development guideline for all future development phases of the **UnitedFC** codebase. Every contributor and automated assistant must follow these rules.

---

## 1. Design Rules

### Approved Colour Palette

The five colours below are the **only** permitted brand colours in the project:

| Purpose            | Colour         | Hex       | CSS Variable             |
| ------------------ | -------------- | --------- | ------------------------ |
| Primary Background | White          | `#FFFFFF` | `--color-background`     |
| Alternate Sections | Warm Off-white | `#F5F2EF` | `--color-background-alt` |
| Primary Brand      | Deep Burgundy  | `#5A0008` | `--color-primary`        |
| Gold Accents       | Muted Gold     | `#C79A72` | `--color-accent`         |
| Typography         | Charcoal       | `#242124` | `--color-text`           |

- Always reference colours through centralized CSS variables or their mapped Tailwind theme tokens (`bg-background`, `bg-background-alt`, `text-primary`, `bg-primary`, `text-accent`, `text-text`, etc.).
- Never introduce additional brand colours, arbitrary Tailwind colour values, or inline hex values in components.
- Never use gradients unless explicitly approved in a future design phase.
- Use opacity variations of approved colours only when necessary while maintaining contrast and readability.

### Approved Typography System

The four Google Font families below are the **only** approved fonts in the project, loaded centrally via `next/font/google` in `src/app/layout.tsx`:

| Role              | Font Family    | Weights            | CSS Variable     |
| ----------------- | -------------- | ------------------ | ---------------- |
| Main Headings     | League Spartan | 600, 700, 800      | `--font-heading` |
| Body & UI         | DM Sans        | 400, 500, 600, 700 | `--font-body`    |
| Sports Statistics | Bebas Neue     | 400                | `--font-sports`  |
| Cursive Accent    | Parisienne     | 400                | `--font-accent`  |

- Do not load fonts independently inside individual components.
- Do not introduce additional font families without explicit approval.

---

## 2. Architecture Rules

- Follow the established Next.js App Router directory structure under `src/`:
  - `src/app/` — route segments, layouts, global styles, and API route handlers.
  - `src/components/` — reusable UI and layout components separated by responsibility.
  - `src/config/` — centralized site and navigation configuration.
  - `src/constants/` — shared immutable route and design constants.
  - `src/lib/` — server-only infrastructure modules (`redis`, `postgres`) isolated from UI components.
  - `src/schemas/` — Zod runtime validation schemas.
  - `src/types/` — shared TypeScript interfaces and inferred schema types.
- Keep business logic, validation schemas, and infrastructure connections separate from React UI components.
- Never expose server credentials (`REDIS_URL`, `DATABASE_URL`, PostgreSQL credentials) to client-side code.
- Keep configuration centralized and avoid duplicating constants or settings across files.
- Use strict TypeScript across the codebase.

---

## 3. Code Quality Rules

- Write human-readable code with clear, descriptive variable, function, and file names.
- Avoid unnecessary abbreviations, overly clever one-liners, and speculative abstractions.
- Keep functions small, focused, and shallowly nested with early returns.
- Define explicit reusable TypeScript types instead of using `any`.
- Avoid duplicating logic or configurations.
- Keep imports organized and maintain consistent formatting with Prettier and ESLint.
- Add comments only where the intent or non-obvious rationale genuinely needs explanation.
- Do not add dependencies without a clear, necessary purpose.
- Handle errors explicitly (including connection and pool errors for Redis and PostgreSQL).

---

## 4. Development Rules

- Always inspect existing files and configuration before modifying anything.
- Never overwrite or delete existing work without explicit authorization.
- Keep changes strictly within task scope; do not make unrelated modifications or implement unrequested features.
- Run validation checks (`npm run typecheck`, `npm run lint`, `npm run format:check`, `npm run build`) before committing.
- Update `README.md` and `PROJECT_RULES.md` whenever project architecture or conventions change.

---

## 5. Git Rules

- Commit each meaningful, validated milestone separately with a clear commit message.
- Never commit secrets, credentials, or `.env*` files (only `.env.example` belongs in Git).
- Never force-push to any branch.
- Never amend existing commits unless explicitly authorized.
- Do not commit unfinished, untested, or broken code.
