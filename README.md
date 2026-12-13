# SohamLabs — AI/ML Engineering Portfolio

**SohamLabs** is a personal AI/ML engineering portfolio built with Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion using the **Obsidian Neural Lab** design system.

It presents four end-to-end AI/ML engineering projects—**SentinelAI**, **VisionGuard AI**, **NeuralSearch**, and **PredictIQ**—with dedicated static case-study routes, verified benchmark metrics, system architecture pipelines, and recruiter-friendly navigation.

---

## Technology Stack

- **Framework**: Next.js 15 (App Router, React Server Components, Static Generation)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion (`MotionConfig reducedMotion="user"`)
- **Icons**: Lucide React
- **Fonts**: `Space Grotesk`, `Inter`, and `JetBrains Mono` via `next/font/google`

---

## Folder Structure

```text
SohamLabs - Personal Website/
├── public/
│   ├── images/projects/        # Optional project screenshots/diagrams
│   └── resume/                 # Drop Soham_Resume.pdf here
├── src/
│   ├── app/
│   │   ├── globals.css         # Obsidian Neural Lab CSS tokens & theme
│   │   ├── layout.tsx          # Root layout, fonts, SEO/OG metadata
│   │   ├── page.tsx            # Main landing page
│   │   ├── not-found.tsx       # Custom 404 route
│   │   ├── opengraph-image.tsx # Dynamic OpenGraph social image
│   │   ├── robots.ts           # Robots configuration
│   │   ├── sitemap.ts          # Dynamic XML sitemap
│   │   └── projects/[slug]/page.tsx # Static project case studies
│   ├── components/
│   │   ├── layout/             # Navbar, MobileMenu, ScrollProgress, Footer
│   │   ├── projects/           # ProjectCard, ProjectDetailHero, ArchitecturePipeline, MetricsGrid
│   │   ├── sections/           # Hero, About, Skills, Projects, Experience, Education, Resume, Contact
│   │   └── ui/                 # MotionPrimitives, SectionHeader, MagneticButton, TechBadge
│   ├── data/
│   │   ├── profile.ts          # Owner bio, availability, social & email config
│   │   ├── projects.ts         # Four featured AI/ML projects & case-study details
│   │   ├── experience.ts       # Internship & applied ML work experience
│   │   ├── skills.ts           # Categorized verified technical skills
│   │   └── education.ts        # Academic history & details
│   ├── lib/
│   │   ├── motion.ts           # Shared Framer Motion easing & variants
│   │   ├── resume.ts           # Server-side check for public/resume/Soham_Resume.pdf
│   │   └── utils.ts            # Class merging & URL configuration checks
│   └── types/
│       └── portfolio.ts        # TypeScript interfaces for all data modules
├── .env.example
├── next.config.ts
├── tsconfig.json
└── package.json
```

---

## Installation & Local Commands

> **Windows PowerShell note**: If PowerShell blocks `npm` script execution (`npm.ps1`), use `npm.cmd` instead.

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run TypeScript typechecking
npm run typecheck

# Run ESLint
npm run lint

# Build for production
npm run build

# Start production server locally
npm run start
```

Open `http://localhost:3000` in your browser.

---

## Environment Variables

Copy `.env.example` to `.env.local` if you want to customize public URLs or connect a Formspree contact endpoint:

```env
NEXT_PUBLIC_SITE_URL=https://sohamlabs.vercel.app
NEXT_PUBLIC_FORMSPREE_ENDPOINT=
```

- If `NEXT_PUBLIC_FORMSPREE_ENDPOINT` is empty, the Contact form automatically falls back to a validated `mailto:` draft once `email` is configured in `src/data/profile.ts`.

---

## Updating Portfolio Content

### 1. Profile, Availability & Social Links
Edit `src/data/profile.ts`:
- Set `email`, `githubUrl`, and `linkedinUrl` to your real links.
- Set `isAvailable: true` and `availabilityText: "Open to AI/ML Engineering Roles"` when you want the live availability badge shown in the Hero and Footer.
- Update `location` and `aboutDetails` as needed.

### 2. Education & Coursework
Edit `src/data/education.ts` to replace the placeholder degree, institution, dates, coursework, certifications, and achievements (`isPlaceholder: false`).

### 3. Configuring GitHub & Live Demo Links
Edit `src/data/projects.ts`:
- Set `githubUrl` for each project (`sentinelai`, `visionguard-ai`, `neuralsearch`, `predictiq`).
- Set `liveDemoUrl` once a project backend/demo is deployed (e.g., on Render or Hugging Face Spaces). While `liveDemoUrl` is `null`, the UI displays `Not deployed` without rendering broken links.

### 4. Adding or Editing Projects
Add or update entries in `projectsData` inside `src/data/projects.ts`. Dynamic routes under `/projects/[slug]` and entries in `/sitemap.xml` are generated automatically from `projectsData`.

### 5. Adding Your Resume PDF
Save your resume at:

```text
public/resume/Soham_Resume.pdf
```

The server helper (`src/lib/resume.ts`) detects this file automatically and enables direct download and preview buttons in the Navbar, Hero, and Resume sections.

---

## Deploying to Vercel

1. Push this independent repository (`SohamLabs - Personal Website`) to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Keep the default **Next.js** framework preset (`npm run build`).
4. Add `NEXT_PUBLIC_SITE_URL` (and optionally `NEXT_PUBLIC_FORMSPREE_ENDPOINT`) in Vercel Project Environment Variables.
5. Deploy and attach your custom domain when ready.
