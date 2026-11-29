# Personal Website — Implementation Summary & Editing Guide

This document records the redesigned **Sienna Terracotta Art Nouveau Watercolor** implementation of `acacie-personal-website` and provides a step-by-step guide for updating text, featured projects, experiences, education, works, skills, and contact links without touching React code.

---

## Part 1 — What Was Implemented

### Visual Identity & Framing
- **Sienna Terracotta Watercolor Bookplate**: Procedural wet-edge burnt-sienna watercolor `<canvas>` with darker capillary backrun edges and granulation speckles (`src/components/ornaments/WatercolorBackground.jsx`), layered with reserved ivory star-clematis silhouettes, gold-outlined sage-olive palmate leaves, and a cold-press paper grain SVG filter.
- **Art Nouveau Ornamental Borders**: Mirrored left and right vertical pale-parchment circular acanthus-scroll rails capped with corner rosette tiles (`src/components/ornaments/ArtNouveauChrome.jsx`), framing top and bottom architectural header/footer friezes.
- **Window-in-a-Window Architecture**: Nested ivory (`an-window`), sage-olive (`an-window-sage`), and education (`an-window-edu`) double-ruled windows with corner scroll ornaments.
- **Navigation & Hover Micro-Interactions**:
  - Numberless top navigation buttons (`Home`, `About`, `Experience`, `Works`, `Contact`) styled as miniature windows with clean 1/4-square corner brackets (`NavButtonCorners`).
  - Smooth hover lifts, soft shadows, left accent edges, and nudging `→` arrows on Featured Works cards, Experience/Education rows, Contact channel buttons, Project cards, and the About `Get in Touch` CTA.
- **Dual-Layer Directional Sliding**:
  - Navigating between `Home`, `About`, `Experience`, `Works`, and `Contact` slides the outgoing page off left/right while the incoming page glides smoothly in from the opposite edge (`src/components/FolioShell.jsx`).
  - Switching Works categories (`Game`, `Web`, `Systems`, `Software`, `Data`) or opening/closing a project detail window runs a slower, silky dual-layer slide (`~600–640ms`) clipped cleanly inside the Works frame (`src/components/views/WorksView.jsx`).
- **Responsive Design & Accessibility**: Mobile and tablet breakpoints narrow side rails and collapse multi-column grids cleanly without fixed `100vh` clipping; all images include `alt` text; `prefers-reduced-motion` is respected; email and phone links use real `mailto:` and `tel:` anchors.

### Issues Resolved from `CURRENT_STATE.md`
- Replaced the empty `/portfolio` stub with nested Level-3 project detail views inside **Works** (and kept `/portfolio` aliased to `/works` for backwards compatibility).
- Removed the `.slice(0, 3)` project cap so **all 18 projects** across all 5 categories are browseable.
- Removed the broken `/Images/doctor.png` reference on Jihao Studio and added graceful fallback frames when an experience or project has no image.
- Updated `index.html` `<title>` to `Acacie Song — Software & Gameplay Engineer` and replaced the default Vite favicon with a custom Sienna Terracotta `AS` monogram (`public/favicon.svg`).
- Removed obsolete legacy `.EXE` components (`src/components/main-page/`, `src/components/portfolio-page/`, `src/components/General.*`, `src/App.css`).

### File Structure
Every UI component has a single responsibility and its own co-located `.css` stylesheet (zero inline styles in JSX):

```text
public/
  favicon.svg                         # Custom Sienna Terracotta AS monogram favicon
  Images/                             # All images (profile, companies, schools, skills, contacts, projects)
src/
  App.jsx                             # BrowserRouter entry rendering FolioShell
  index.css                           # Global Sienna Terracotta tokens, paper/window/button primitives & slide keyframes
  components/
    layout/
      FolioShell.jsx + .css           # Outer bookplate frame, URL routing, and dual-layer page slider
      FolioHeader.jsx + .css          # Brand monogram/title and top window-styled navigation bar
      FolioFooter.jsx + .css          # Bottom editorial quote and location frieze
      PageTopBar.jsx + .css           # Shared "← Home" button and section eyebrow / tab bar
    ornaments/
      SvgDefs.jsx                     # Shared SVG cold-press paper grain filter & acanthus border pattern
      AcanthusSideBorder.jsx + .css   # Left & right mirrored acanthus scroll rails + corner rosette tiles
      WatercolorBackground.jsx + .css # Wet-edge sienna watercolor canvas + botanical silhouettes + paper grain
      WindowCorners.jsx + .css        # Full Art Nouveau corner scroll ornaments for main windows
      NavButtonCorners.jsx + .css     # Clean 1/4-square corner brackets for navigation buttons
      ProjectMediaFrame.jsx + .css    # Framed project screenshot/GIF mat with typography fallback
      TeamSizeBadge.jsx + .css        # Right-aligned team size / solo collaboration badge with person icon
      FormattedText.jsx               # Parses **bold** and \n line breaks in JSON strings
    home/
      HomeView.jsx + .css             # Home page grid orchestrator
      HeroWindow.jsx + .css           # Main Sienna hero window (identity, description, quote, CTAs)
      ExperiencePreviewCard.jsx + .css # Right-top sage-olive Experience preview card
      FeaturedWorksCard.jsx + .css    # Right-bottom ivory Featured Works card (2 picks from siteConfig.json)
    about/
      AboutView.jsx + .css            # About page layout & profile bio
      PortraitCard.jsx + .css         # Left sage-olive arched avatar mat, quick facts & Get in Touch CTA
      TechnicalDomains.jsx + .css     # Interactive domain pills with skill logos & active detail card
    experience/
      ExperienceView.jsx + .css       # Orchestrates separated Experience & Education windows + detail pane
      JourneyListWindow.jsx + .css    # Reusable framed list window (sienna for Experience, sage for Education)
      JourneyDetailWindow.jsx + .css  # Right nested detail window with logo, stack, and impact bullets
    works/
      WorksView.jsx + .css            # Category tabs and dual-layer sliding aperture
      ProjectCard.jsx + .css          # Single framed project card
      ProjectDetailWindow.jsx + .css  # Level-3 nested project detail window
    contact/
      ContactView.jsx + .css          # Correspondence card container and sienna banner
      ContactChannelsList.jsx + .css  # Left hover-animated channels list with logo squares
      ContactDetailPanel.jsx + .css   # Right channel detail mat, external/mailto/tel link & clipboard copy
  data/
    siteConfig.json                   # All editable Home/About/Contact copy & Featured Works selection
    experiences.json                  # Work & volunteer experience entries
    educations.json                   # Education entries
    skills.json                       # Technical domain buttons, logos, tools, and descriptions
    contacts.json                     # Contact channels, logos, URLs/handles, and notes
    projects/
      index.js                        # Central category registry & lookup helpers
      gameProjects.json               # Game projects
      webProjects.json                # Web projects
      systemsProjects.json            # Systems projects
      softwareProjects.json           # Software projects
      dataProjects.json               # Data projects
```

---

## Part 2 — How to Edit & Maintain Your Website

Every piece of text and portfolio data lives in `src/data/`. You can update your site by editing these JSON files—no React changes required.

> **Tip — Bold Text Anywhere**: Inside `home.description`, `about.paragraphs`, `experiences.json` features, `educations.json` features, and project `features` / `complete-features`, wrap any phrase in `**double asterisks**` to make it **bold** (e.g., `"Built features for **Call of Duty**"`).

---

### 1. Editing Homepage Text (Name, Role, Description, Quote)
Open `src/data/siteConfig.json`:

```json
{
  "identity": {
    "monogram": "AS",
    "name": "Acacie Song",
    "role": "Software & Gameplay Engineer",
    "schoolBadge": "McGill University · B.Sc. Computer Science",
    "location": "Montreal, QC",
    "quote": "To me, coding is a form of art: taking an idea and turning it into something real.",
    "footerLocation": "McGill CS · Montreal"
  },
  "home": {
    "description": "Building gameplay systems, full-stack web apps, and low-level infrastructure—from C++ & GSC features on **Call of Duty** at Beenox to cloud software at **Ericsson** and 21+ hackathons & game jams.",
    "experiencePreviewCount": 2,
    "featuredWorks": [ ... ]
  }
}
```
- **Description under "Software & Gameplay Engineer"**: Edit `home.description`.
- **Experience preview box on Home**: Automatically displays the first `home.experiencePreviewCount` entries (currently `2`) from `src/data/experiences.json`. Reorder `experiences.json` to change which roles appear at the top.

---

### 2. How "Featured Works" on Home Chooses the 2 Projects
Open `src/data/siteConfig.json` and edit `home.featuredWorks`:

```json
"featuredWorks": [
  {
    "category": "Game",
    "projectId": "oio/ois..u",
    "tag": "Top-4 · $1k",
    "shortTech": "Unity · AI Co-op",
    "accent": "sienna"
  },
  {
    "category": "Web",
    "projectId": "Okaraoke",
    "tag": "Audio · Web",
    "shortTech": "TS · Python · Aubio",
    "accent": "sage"
  }
]
```

**How it works:**
1. `category` must match one of the keys in `src/data/projects/index.js`: `"Game"`, `"Web"`, `"Systems"`, `"Software"`, or `"Data"`.
2. `projectId` must match the exact `"id"` of a project inside that category's JSON file (for example, `"fightingGameRedRidingHood"` in `gameProjects.json`, or `"DistributedDNS"` in `systemsProjects.json`).
3. `tag` is the small top-left badge text (optional—falls back to the project's `highlight` or `category`).
4. `shortTech` is the short stack subtitle shown at the bottom of the card (optional—falls back to the project's `language`).
5. `accent` controls the border/tag color: `"sienna"` (terracotta) or `"sage"` (sage-olive).

Clicking either Featured Works card automatically slides to **Works** and opens that exact project's detail window.

---

### 3. Adding or Editing Projects (Works)
1. *(Optional)* Add your screenshot or GIF to `public/Images/projects/` (for example `public/Images/projects/myNewGame.png`).
2. Open the matching file in `src/data/projects/`:
   - `gameProjects.json`
   - `webProjects.json`
   - `systemsProjects.json`
   - `softwareProjects.json`
   - `dataProjects.json`
3. Add a new object to the top (or wherever you want it ordered) of the JSON array:

```json
{
  "id": "myNewGame",
  "title": "My New Game",
  "subtitle": "2D Puzzle Platformer",
  "highlight": "Winner · Best Design",
  "language": "C# (Unity)",
  "date": "11/2026",
  "teamSize": 4,
  "img": "/Images/projects/myNewGame.png",
  "features": [
    "Built a custom **physics puzzle engine** in Unity and C#.",
    "Designed 12 levels with dynamic lighting and sound feedback."
  ],
  "complete-features": [
    "Optional longer bullet points shown when the user clicks View Details."
  ],
  "links": [
    "https://github.com/AcacieS/my-new-game",
    "https://acaciesong.itch.io/my-new-game"
  ]
}
```

**Notes:**
- `teamSize` is optional and defaults to `1` (`1 👤` on cards, `1 · Solo` in detail view) if omitted. Set it to a higher number (e.g., `"teamSize": 4`) for team projects, or `"teamSize": 0` to hide the badge.
- `img` is optional—if omitted, the card renders a clean framed typography mat automatically.
- `complete-features` is optional—if omitted, the detail window displays `features`.
- Button labels (`Open GitHub ↗`, `Open Itch.io ↗`, `Open Devpost ↗`) are chosen automatically based on each URL in `links`.
- **Adding a brand-new category**: Create `src/data/projects/myCategoryProjects.json`, then import and add it to `PROJECT_CATEGORIES` in `src/data/projects/index.js`.

---

### 4. Adding or Editing Experience
1. *(Optional)* Put the company logo in `public/Images/Companies/`.
2. Open `src/data/experiences.json` and add an object (top of the list = shown first in Experience and in the Home preview):

```json
{
  "id": "NewCompany",
  "img": "/Images/Companies/newcompany.png",
  "companyName": "Company Name",
  "title": "Software Engineer Intern",
  "stack": "C++ · Python · Docker",
  "date": "05-08/2027",
  "shortDate": "2027",
  "features": [
    "Implemented **feature X**, improving latency by 25%.",
    "Collaborated across teams to ship production tooling."
  ]
}
```
- If you don't have a logo yet, set `"img": ""` (no broken image icon will appear).

---

### 5. Adding or Editing Education
Open `src/data/educations.json` (rendered in its own sage-olive **Education** window separate from Experience):

```json
{
  "id": "GradSchool",
  "img": "/Images/Schools/school.png",
  "schoolName": "University Name",
  "title": "Degree Title",
  "location": "Montreal, QC",
  "date": "2027-2029",
  "features": [
    "Relevant coursework or honors."
  ]
}
```

---

### 6. Editing About Me, Portrait & Technical Domains
- **Portrait, Bio & Quick Facts**: Edit the `"about"` block in `src/data/siteConfig.json`. To swap your portrait, place an image in `public/Images/` and update `"profileImage": "/Images/yourPhoto.png"`.
- **Technical Domains & Skill Logos**: Edit `src/data/skills.json`. Each item's `"id"` matches the category key opened when clicking `Open <Domain> Projects →`, and `"img"` points to its icon in `public/Images/Skills/`.

---

### 7. Editing Contact Channels & Logos
Open `src/data/contacts.json`:
```json
{
  "id": "Github",
  "name": "GitHub",
  "img": "/Images/Contacts/github.webp",
  "reference": "github.com/AcacieS",
  "link": "https://github.com/AcacieS",
  "copyLabel": "Copy Link",
  "note": "Source code across C++, C#, TypeScript, C, Java, and Python."
}
```
- Use `"mailto:..."` for email and `"tel:..."` for phone numbers in `"link"`.
- `"reference"` is both displayed as the readable address and copied when the visitor clicks the copy button.

---

## Part 3 — Local Commands

Run from `acacie-personal-website`:
- **Start local dev server**: `npm run dev`
- **Lint code**: `npm run lint`
- **Build for production**: `npm run build`
- **Preview production build**: `npm run preview`
