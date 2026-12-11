# UnitedFC — Design System & Tech Stack

Reference specification for **United Thamizhagam FC (UnitedFC)**. All pages, layouts, and components must adhere strictly to this design system and stack.

---

## 1. Colour Palette

Only the approved brand colours (and their tonal surface steps defined in `src/app/globals.css`) may be used across the website:

| Element            | Colour         | Hex       | CSS Variable         | Tailwind Token             |
| ------------------ | -------------- | --------- | -------------------- | -------------------------- |
| Main background    | Warm Ivory     | `#FBF7F6` | `--color-background` | `bg-background`            |
| Section background | Soft Blush     | `#F3EBE7` | `--color-section`    | `bg-section` / `bg-navbar` |
| Cards / Surface    | Warm Linen     | `#E8DAD2` | `--color-surface`    | `bg-surface`               |
| Secondary / Text   | Charcoal Ink   | `#221E1E` | `--color-secondary`  | `text-heading` / `text-text` |
| Brand buttons      | Deep Maroon    | `#66142A` | `--color-primary`    | `bg-primary`               |
| Premium accents    | Champagne Sand | `#CCAE9B` | `--color-accent`     | `text-accent`              |

### Usage Notes

- **Navigation Bar**: Uses Warm Ivory (`#FBF7F6`) fading cleanly to `transparent` (and solid Warm Ivory for mobile drawer), never maroon.
- **Card Radius & Dividers**: Use `6px` corner radius (`rounded-[6px]`) for all cards across inner editorial/governance pages, Matches, and global consent banners (excluding Home, Story, and Squad). Avoid horizontal/vertical divider rules (`border-*`, `divide-*`, `<hr>`) and accent indicator bars across UI elements; separate content cleanly via whitespace, typography, and tonal card surfaces.

---

## 2. Font Families

All typography is loaded centrally via `next/font/google` in `src/app/layout.jsx` and mapped to CSS custom properties:

| Role                                     | Font Family     | Weights                    | CSS Variable / Utility                      |
| ---------------------------------------- | --------------- | -------------------------- | ------------------------------------------- |
| Headings and display type                | `Space Grotesk` | `500`, `600`, `700`        | `--font-heading` / `font-heading`           |
| Sub-headings, UI labels, emphasis        | `Manrope`       | `500`, `600`, `700`, `800` | `--font-subheading` / `font-subheading`     |
| Body copy, tables, forms, documentation  | `Inter`         | `400`, `500`, `600`, `700` | `--font-body` / `font-body`                 |
| First-section hero & navbar preservation | `League Spartan`, `DM Sans`, `Bebas Neue`, `Parisienne` | Original hero weights | `.hero-original-typography` |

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
