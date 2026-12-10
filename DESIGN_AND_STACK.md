# UnitedFC — Design System & Tech Stack

Reference specification for **United Thamizhagam FC (UnitedFC)**. All pages, layouts, and components must adhere strictly to this design system and stack.

---

## 1. Colour Palette

Only the seven colours listed below may be used across the website:

| Element            | Hex       | CSS Variable         | Tailwind Token                   |
| ------------------ | --------- | -------------------- | -------------------------------- |
| Main background    | `#0B0B0C` | `--color-background` | `bg-background`                  |
| Section background | `#151518` | `--color-section`    | `bg-section` / `bg-navbar`       |
| Cards / Surface    | `#1E1E22` | `--color-surface`    | `bg-surface` / `--color-divider` |
| Primary text       | `#FFFFFF` | `--color-heading`    | `text-heading`                   |
| Secondary text     | `#A6A1A3` | `--color-text`       | `text-text`                      |
| Brand buttons      | `#5A0008` | `--color-primary`    | `bg-primary`                     |
| Premium accents    | `#C79A72` | `--color-accent`     | `text-accent`                    |

### Usage Notes

- **Navigation Bar**: Uses `#0B0B0C` black fading cleanly to `transparent` (and `#0B0B0C` for mobile drawer), never maroon.
- **Zero Cards, Outlines & Divider Lines**: Strictly avoid boxed cards, card frames, border outlines, rings, horizontal/vertical divider rules (`border-*`, `divide-*`, `<hr>`), and accent indicator bars across UI elements. Separate sections and items cleanly via whitespace, typography, and tonal surface contrast.

---

## 2. Font Families

All typography is loaded centrally via `next/font/google` in `src/app/layout.jsx` and mapped to CSS custom properties:

| Role              | Font Family      | Weights                    | CSS Variable     | Fallback Stack                         |
| ----------------- | ---------------- | -------------------------- | ---------------- | -------------------------------------- |
| Main Headings     | `League Spartan` | `600`, `700`, `800`        | `--font-heading` | `ui-sans-serif, system-ui, sans-serif` |
| Body & UI Copy    | `DM Sans`        | `400`, `500`, `600`, `700` | `--font-body`    | `ui-sans-serif, system-ui, sans-serif` |
| Sports Statistics | `Bebas Neue`     | `400`                      | `--font-sports`  | `ui-sans-serif, system-ui, sans-serif` |
| Cursive Accent    | `Parisienne`     | `400`                      | `--font-accent`  | `cursive`                              |

---

## 3. Tech Stack

### Core Framework & Language

- **Framework**: Next.js `16.4.6` (App Router, Turbopack, standalone output mode)
- **UI Library**: React `19.3.1` & React DOM `19.3.1`
- **Language**: JavaScript (`.js` / `.jsx` with `jsconfig.json`)

### Styling, Animation & Icons

- **CSS Framework**: Tailwind CSS `4.3.5` (`@tailwindcss/postcss`) + CSS Modules + multi-breakpoint responsive sheets (`src/styles/responsive/*.css`)
- **Motion / Scroll Choreography**: Motion `14.14.0` (`motion/react`)
- **Iconography**: Lucide React `1.86.0`

### Data, Validation & Infrastructure

- **Validation**: Zod `4.6.7`
- **Database**: PostgreSQL client `pg` `8.23.1` (`server-only`)
- **Cache**: Redis client `redis` `6.4.0` (`server-only`)

### Tooling & Code Quality

- **Linting**: ESLint `9.0.0` (`eslint-config-next`, `eslint-config-prettier`)
- **Formatting**: Prettier `3.10.1`
