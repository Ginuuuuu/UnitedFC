# UnitedFC Project Rules

This document is the permanent development guideline for all future development phases of the **UnitedFC** codebase. Every contributor and automated assistant must follow these rules.

---

## 1. Design Rules

### Approved Colour Palette

The colours below are the **only** permitted brand colours in the project:

| Element          | Colour         | Hex       | CSS Variable   |
| ---------------- | -------------- | --------- | -------------- |
| Main background  | Warm Ivory     | `#FBF7F6` | `--background` |
| Secondary / Text | Charcoal Ink   | `#221E1E` | `--secondary`  |
| Brand buttons    | Deep Maroon    | `#66142A` | `--primary`    |
| Warm highlights  | Champagne Sand | `#CCAE9B` | `--accent`     |

- Always reference colours through centralized CSS variables or their mapped Tailwind theme tokens (`bg-background`, `bg-navbar` / `bg-section`, `bg-surface`, `bg-primary`, `bg-secondary`, `text-on-primary`, `text-accent`, `text-heading`, `text-text`).
- The top navigation bar (`Navbar`) uses only warm ivory (`#FBF7F6`) fading cleanly to transparent (never maroon).
- **Card Radius Rules**: Use `rounded-[6px]` (`6px` corner radius) across all cards (`Matches`, `DIVUP`, `Founding Team`, `Fan-Owned`, `Community`, `Join`, `News`, `Contact`, Legal pages, Player Profile Section 2 performance dashboard, and global consent cards). Keep `Home` (`/`), `Story` (`/story`), and the main `Squad` (`/squad` & player hero) open and unboxed.
- **Strictly do not use divider lines, horizontal or vertical hairline rules (`border-t`, `border-b`, `border-y`, `border-l`, `border-r`, `divide-y`, `divide-x`, `<hr>`), or accent indicator bars (`h-[2px]`, `h-[3px]`, `border-l-2`, `border-t-2`) anywhere on the website.** Separate content cleanly through whitespace, grid rhythm, typography, and subtle tonal surface cards/washes.
- Never introduce additional brand colours, arbitrary Tailwind colour values, or inline hex values in components.

### Approved Typography System

All typography is loaded centrally via `next/font/google` in `src/app/layout.jsx`:

- **Sitewide Content (Sections 2+, Tables, Forms, Cards, Footer)**:
  - `Space Grotesk` — Headings and display type (`font-heading`, `--font-heading`)
  - `Manrope` — Sub-headings, UI labels, metrics, emphasis (`font-subheading` / `font-sports`, `--font-subheading`)
  - `Inter` — Body copy, tables, forms, documentation (`font-body` / `font-sans`, `--font-body`)
- **First Sections & Navigation Bar (`.hero-original-typography`)**:
  - Preserves original `League Spartan`, `DM Sans`, `Bebas Neue`, and `Parisienne` inside page first sections (`HeroSection`, `EditorialPageHero`, Player Card Section 1, `OfflinePage`) and `Navbar`.
- Do not load fonts independently inside individual components.
- Do not introduce additional font families without explicit approval.

---

## 2. Architecture Rules

- Follow the established Next.js App Router directory structure under `src/`:
  - `src/app/` — route segments, layouts, global styles, and API route handlers.
  - `src/components/` — reusable UI, home, and layout components separated by responsibility.
  - `src/config/` — centralized site and navigation configuration.
  - `src/constants/` — shared immutable route and design constants.
  - `src/data/` — structured content data separated from presentation components.
  - `src/hooks/` — reusable client hooks.
  - `src/lib/` — server-only infrastructure modules (`redis`, `postgres`) isolated from UI components.
  - `src/schemas/` — Zod runtime validation schemas.
- Keep business logic, validation schemas, and infrastructure connections separate from React UI components.
- Never expose server credentials (`REDIS_URL`, `DATABASE_URL`, PostgreSQL credentials) to client-side code.
- Keep configuration centralized and avoid duplicating constants or settings across files.
- Use JavaScript (`.js` / `.jsx`) consistently across the codebase.

---

## 3. Code Quality Rules

- Write human-readable code with clear, descriptive variable, function, and file names.
- Avoid unnecessary abbreviations, overly clever one-liners, and speculative abstractions.
- Keep functions small, focused, and shallowly nested with early returns.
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
- Run validation checks (`npm run lint`, `npm run format:check`, `npm run build`) before committing.
- Update `README.md` and `PROJECT_RULES.md` whenever project architecture or conventions change.

---

## 5. Git Rules

- Commit each meaningful, validated milestone separately with a clear commit message.
- Never commit secrets, credentials, or `.env*` files (only `.env.example` belongs in Git).
- Never force-push to any branch.
- Never amend existing commits unless explicitly authorized.
- Do not commit unfinished, untested, or broken code.
