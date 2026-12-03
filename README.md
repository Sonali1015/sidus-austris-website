# Sidus Austris Website

Frontend codebase for the Sidus Austris static website.

## Tech Stack

- **Framework:** Next.js (App Router)
- **UI Library:** React
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React
- **Linting:** ESLint (`eslint-config-next`)
- **Package Manager:** npm

## Project Structure

```text
├── public/               # Static assets
├── src/
│   └── app/              # Next.js App Router pages, layout, and global styles
├── eslint.config.mjs     # ESLint configuration
├── next.config.ts        # Next.js configuration
├── package.json          # Dependencies and npm scripts
└── tsconfig.json         # TypeScript configuration
```

## Getting Started

Install dependencies (if needed) and start the local development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

## Available Scripts

- `npm run dev` — Start the Next.js development server
- `npm run build` — Build the application for production
- `npm run start` — Start the production server
- `npm run lint` — Run ESLint across the project
