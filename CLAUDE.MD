# Project Overview

## Project Name
**Re-productive** (reproductive-physics)

## Description
A Docusaurus-based educational platform for Physics education, providing AI-generated task creation methodology and a ready-made task database. The site is in Kazakh language and focuses on delivering interactive exercises, functional tasks, and creative assignments for physics students.

**Tagline (Kazakh):** "Физика пәні бойынша ЖИ арқылы тапсырма құрастыру әдістемесі және дайын тапсырмалар базасы"
**Translation:** "Methodology for creating physics tasks using AI and a database of ready-made tasks"

## Technology Stack
- **Framework:** Docusaurus 3.9.2
- **UI Library:** React 19.0.0
- **Language:** JavaScript/JSX with TypeScript type checking
- **Search:** @easyops-cn/docusaurus-search-local (local search plugin)
- **Styling:** Custom CSS
- **Build Tool:** Docusaurus CLI
- **Package Manager:** npm/yarn
- **Node Version:** >=20.0

## Project Structure

```
reproductive-physics/
├── docs/                           # Documentation markdown files
│   ├── metodology/                 # Teaching methodology
│   │   ├── reproductive/           # Reproductive learning methods
│   │   ├── productive/             # Productive learning methods
│   │   └── miscellaneous/          # Additional materials
│   ├── prepared-tasks/             # Ready-made task database
│   │   ├── interactive/            # Interactive exercises
│   │   ├── functional/             # Functional tasks
│   │   └── creative/               # Creative assignments
│   └── documents/                  # Educational documents
├── src/                            # React components and pages
│   ├── css/                        # Custom styles
│   └── pages/                      # Custom React pages
├── blog/                           # Blog posts (disabled)
├── static/                         # Static assets
│   └── img/                        # Images
├── docusaurus.config.js            # Main configuration
├── sidebars.js                     # Sidebar configuration
└── package.json                    # Dependencies
```

## Key Features

### Content Organization
1. **Interactive Exercises** - Hands-on physics exercises for students
2. **Functional Tasks** - Problem-solving assignments
3. **Creative Tasks** - Creative physics projects
4. **Methodology Section** - Teaching approaches and methods
5. **Subject Knowledge** - Core physics content
6. **Digital Literacy** - Technology integration

### Configuration Highlights
- **Locale:** Kazakh (kk) as default
- **Search:** English language search with local plugin
- **Theme:** Light mode only (dark mode disabled)
- **Blog:** Disabled
- **Organization:** dauletra
- **Project Owner:** Daulet (@daulet.fa on Instagram)

## Development Commands

```bash
# Install dependencies
npm install
# or
yarn

# Start local development server
npm start
# or
yarn start

# Build for production
npm run build
# or
yarn build

# Serve production build
npm run serve
# or
yarn serve

# Clear cache
npm run clear
# or
yarn clear

# Deploy to GitHub Pages
npm run deploy
# or
yarn deploy
```

## Important Files

### Configuration
- **docusaurus.config.js** - Main Docusaurus configuration with site metadata, navbar, footer, and theme settings
- **sidebars.js** - Sidebar navigation structure for different task categories
- **package.json** - Project dependencies and scripts

### Content
- **docs/** - All educational content organized by type and grade level
- **docs/prepared-tasks/interactive/grade-9/** - 9th grade interactive tasks
- **docs/prepared-tasks/functional/grade-9/** - 9th grade functional tasks
- **docs/metodology/** - Teaching methodology documentation

## Navigation Structure

The site features a dropdown navigation for tasks:
- Interactive Exercises (interactiveSidebar)
- Functional Tasks (functionalSidebar)
- Creative Tasks (creativeSidebar)

Additional sections:
- Methodology (metodologySidebar)
- Subject Knowledge
- Digital Literacy

## Deployment

The project is configured for Firebase Hosting deployment:
- **Hosting Platform:** Firebase
- **Project ID:** re-productive
- **Production URL:** https://re-productive.web.app
- **Build Directory:** build/
- **Alternative Deployment:** GitHub Pages also supported
  - Organization: dauletra
  - Repository: reproductive-physics

### Firebase Deployment
```bash
# Build the project
npm run build

# Deploy to Firebase
firebase deploy
```

## Recent Changes

Based on git status (as of last commit):
- Modified: `docs/prepared-tasks/creative/index.md`
- Modified: `docusaurus.config.js`
- Modified: `sidebars.js`
- Modified: `src/components/HomepageFeatures/index.js`
- Modified: `src/components/HomepageFeatures/styles.module.css`
- Modified: `src/pages/index.js`
- Modified: `src/pages/index.module.css`

New files:
- Added: `.claude/` - Claude Code configuration
- Added: `.firebase/` - Firebase cache
- Added: `.firebaserc` - Firebase project configuration
- Added: `CLAUDE.MD` - This file (project documentation for AI)
- Added: `firebase.json` - Firebase hosting configuration

## Development Notes

### For AI Assistants
1. Content is primarily in **Kazakh** language - respect the language when editing
2. The site uses Docusaurus v3.9.2 with future.v4 flag enabled for forward compatibility
3. Blog functionality is disabled - focus on docs and tasks
4. Search is configured for English language only (local search plugin)
5. Dark mode is intentionally disabled (disableSwitch: true)
6. When adding tasks, follow the existing structure in docs/prepared-tasks/
7. Grade levels are organized in subdirectories (e.g., grade-9/)
8. All tasks should follow the established markdown format
9. The site is deployed on Firebase Hosting at https://re-productive.web.app
10. Navigation is in Kazakh - main sections are "Тапсырмалар" (Tasks) and "Әдістеме" (Methodology)

### Conventions
- Use **Kazakh** for content titles and descriptions (primary language)
- Follow existing sidebar structure in sidebars.js
- Place images in static/img/
- Use MDX format for interactive components
- Maintain consistent frontmatter in markdown files
- Navigation labels are in Kazakh (e.g., "Тапсырмалар", "Әдістеме")
- Footer sections and copyright are in Kazakh

## Contact & Attribution

- **Project Lead:** Daulet (Instagram: @daulet.fa)
- **Location:** Taraz, Kazakhstan
- **Copyright:** Re-productive. Барлық құқықтар қорғалған (All rights reserved)

## License & Usage
Refer to site footer for:
- Terms of Use
- Copyright Information
- Author Attribution

---

## Quick Reference

### Key URLs
- **Production:** https://re-productive.web.app
- **Instagram:** https://instagram.com/daulet.fa

### Main Sidebar IDs
- `interactiveSidebar` - Interactive Exercises
- `functionalSidebar` - Functional Tasks
- `creativeSidebar` - Creative Tasks
- `methodologySidebar` - Methodology

### Key Directories
- `docs/prepared-tasks/interactive/` - Interactive exercises
- `docs/prepared-tasks/functional/` - Functional tasks
- `docs/prepared-tasks/creative/` - Creative assignments
- `docs/metodology/` - Teaching methodology
- `src/components/` - React components
- `src/pages/` - Custom pages
- `static/img/` - Images and assets

### Firebase Configuration
- Project ID: `re-productive`
- Build directory: `build/`
- Hosting: Firebase Hosting with SPA routing
- Cache headers configured for static assets (1 year)
