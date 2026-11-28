# Personal Website — Current State Audit

> Audit of `acacie-personal-website` prior to full visual redesign. No application code was modified.

## 1. Overview & Tech Stack

- **Framework & Build**: React `19.2.8` + Vite `8.2.0` (`@vitejs/plugin-react` `6.0.4`), path alias `@src` → `./src`
- **Routing**: `react-router-dom` `7.18.2` (`BrowserRouter` with `/` and `/portfolio`)
- **Styling**: Plain component-scoped CSS files (no Tailwind or CSS-in-JS); global CSS variables in `src/index.css`
- **Data Layer**: Static JSON files under `src/data/` (`contacts.json`, `educations.json`, `experiences.json`, `skills.json`, and 5 category files in `src/data/projects/`)
- **Code Health**: `npm run lint` (ESLint `10.8.0`) passes cleanly with **0 errors and 0 warnings**.
- **Git Status**: 8 commits on history (`314f890 updates ericsson, linkedin` is `HEAD`), plus **1 uncommitted modification** in `src/data/projects/gameProjects.json` (adding `Fighting Game` at the top and moving `Tick & Stitch` and `Wound The Waters` below the 3-card cutoff).

---

## 2. Current Design & Visual Identity

- **Theme**: Retro desktop OS / `.EXE` window motif (`"Acacie Song Portfolio.EXE"`, `"Installed Programs"`), with white rounded-rectangle `.window` boxes, thick black borders, and decorative title-bar circles.
- **Color Palette**:
  - Primary green: `#6b9370` (`--primary-color`), deep green container background `rgb(59, 78, 64)`
  - Secondary / highlight: `#f6f39a` (pale yellow) and `#f5b17e` (warm peach on project card hover)
  - High-contrast black borders & text on white window panels
- **Typography**: `"Lucida Console"` monospace across the app.
- **Avatar**: Pixel-art portrait (`public/Images/profileImg.png`).

---

## 3. Site Structure & Existing Content

### Route `/` (`MainPage`)
Composed of four vertically stacked, `100vh` sections:

1. **About Me (`AboutMeSection`)**
   - Title bar: `Acacie Song Portfolio.EXE`
   - Left panel (`Digital Me` window): pixel-art profile image.
   - Right panel (`About Me` window): short introduction — Acacie, McGill Computer Science student, 21+ competitions (hackathons, game jams, CTFs), philosophy that *"coding is a form of art: taking an idea and turning it into something real."*
   - Commented-out elements: banner image (`acacieBanner.jpg`) and inline contacts strip.

2. **Profile (`ProfileSection` — `"Installed Programs"`)**
   - **Education** (top-left, sliced to first 2 of 3 entries):
     - McGill University — *Bachelor of Science: Computer Science* (expected December 2027)
     - Collège Maisonneuve — *CEGEP - Health Science* (2021–2023)
     - *(Hidden by `.slice(0, 2)`)*: Jean-Eudes — *Secondary School* (2016–2021)
   - **Skills** (bottom-left, 5 categories):
     - Game (`C# (Unity) / C++ (Unreal)`)
     - Web (`JavaScript / TypeScript / React / HTML / CSS`)
     - Data (`Python`)
     - Systems (`C / C++ / MIPS`)
     - Software (`Java / OCaml`)
   - **Experience** (right column, 4 entries):
     - Ericsson Canada Inc. — *Software Developer Intern (TypeScript, Node.js, Kubernetes)* (`09-12/2026`)
     - Beenox (Activision) - Call of Duty — *Gameplay Programmer Intern (C++, GSC)* (`01-08/2026`)
     - Jihao Studio — *Game Development Instructor (Contract)* (`09-12/2026`)
     - Otakuthon — *Web Developer (Volunteer)* (`01/2024-04/2024`)

3. **Projects (`PortfolioSection` — `"Project"`)**
   - Interactive category bar (`PortfolioLanguages`) switching between `Game`, `Web`, `Data`, `Software`, and `Systems`.
   - Renders up to **3 cards** (`slice(0, 3)`) per category, each showing title, optional thumbnail, tech stack, date, `**bold**`-formatted bullet points (`FormattedText`), external links (`GitHub`, `Itch`, `Devpost`), and a `"More Info"` button.
   - **Project Inventory (18 entries across 5 categories; 17 unique)**:
     - **Game (5)**: Fighting Game *(new in working tree)*, 2D AI Co-op Puzzle (`oio/ois..u`, Top-4 finalist, \$1,000 USD), 3D Casual Game (`UnrealLightUp`), Tick & Stitch *(hidden)*, Wound The Waters *(hidden)*
     - **Web (3)**: OKaraoke, Rubik's Cube Website, Restroom Finder Web
     - **Data (3)**: Social Media Data Annotation, OKaraoke *(duplicated from Web)*, Web Scraping Trending News
     - **Software (3)**: Metro System Planning Tool Optimization, 3D Graphics / Shadow Mapping / Mesh Project, Search Engine Development
     - **Systems (4)**: Demand Paging Simulation, Distributed DNS Cache System, Optimization & Implementation of Tower of Hanoi (MIPS), CSV-Backend Database Development *(hidden)*

4. **Contact (`ContactSection` — `"Contact"`)**
   - External links: GitHub (`AcacieS`), Itch.io (`acaciesong.itch.io`), LinkedIn (`acacie-song`)
   - Plain-text references: Email (`acaciesong@gmail.com`), Phone (`+1 (438)876-8826`)

### Route `/portfolio` (`PortfolioPage`)
- Currently an **empty stub** (`<div className="portfolio-page-container"></div>`).

---

## 4. Known Issues, Gaps & Technical Debt

### Broken Features & Routes
- **Blank Portfolio Page**: Clicking `"More Info"` on any project navigates to `/portfolio`, which renders an empty screen.
- **Invalid Route Link**: `oio/ois..u` in `gameProjects.json` sets `"pageLink": "/projects/portfolio"`, which does not match any route in `App.jsx`.
- **Unused Components & Data**: `PortfolioLink.jsx` is unused/commented out; `"complete-features"` fields in several project JSON entries are never rendered.

### Broken Images & Placeholder Content
- **Missing Image Path**: `experiences.json` (Jihao Studio) and `educations.json` (Jean-Eudes) point to `/Images/doctor.png`, which does not exist (only `/Images/projects/doctor.png` exists).
- **Reused / Placeholder Thumbnails & Links**:
  - `Fighting Game` and `3D Casual Game` reuse `/Images/projects/woundTheWater.png`; `Fighting Game` also still points to Wound The Waters' Itch and GitHub links.
  - `Rubik's Cube Website` uses `/Images/projects/doctor.png`.
  - `Software`, `Systems`, and `Data` projects have no thumbnail images.
- **Incomplete Entries**:
  - `Ericsson Canada Inc.` has an empty `features: []` array.
  - `Jihao Studio` date (`09-12/2026`) overlaps with `Ericsson` (`09-12/2026`) — worth verifying.
  - `Tick & Stitch` and `Wound The Waters` have stub features (`"Machine States AI"`, `"BlackMarket Random"`).
  - Placeholder `"date": "id1"` appears on `Rubik's Cube Website`, `Restroom Finder Web`, and `Search Engine Development`.
  - Placeholder `"id": "project3"` in `systemsProjects.json`.
- **Hidden Projects**: Hardcoded `.slice(0, 3)` hides `Tick & Stitch`, `Wound The Waters`, and `CSV-Backend Database Development` with no UI way to view them.

### Layout, Styling & Metadata
- **Fixed `100vh` Sections**: `.section { height: 100vh; }` in `General.css` can clip or overflow content on shorter viewports or taller sections (e.g., Experience).
- **No Responsive Breakpoints**: There are zero active `@media` queries across all CSS files (only a commented-out rule in `src/index.css`).
- **Hover Layout Shift**: `.project-container:hover` sets `font-size: 18px`, causing card reflow on hover.
- **Accessibility & Semantics**: Most `<img>` tags lack `alt` text; email and phone in `Contact.jsx` are plain `<div>` elements instead of `mailto:` / `tel:` links.
- **Metadata & Repo Hygiene**: `index.html` still has `<title>acacie-personal-website</title>` and default `favicon.svg`; `README.md` is a one-line placeholder; `src/assets/` still contains template `react.svg` and `vite.svg`, and `public/Images/acacieBanner.jpg` is unused.
