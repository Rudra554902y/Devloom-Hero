# DevLoom Technologies Hero Page

Single-page React website for DevLoom Technologies with a dark-tech visual style, animated hero, service sections, responsive navigation, and a working contact form pipeline using Express + Nodemailer.

## Stack

- Frontend: React + Vite
- Styling: Custom CSS with responsive layout and motion effects
- Icons: Lucide React
- Animations: AOS (scroll), custom CSS keyframes
- Backend: Express + Nodemailer

## Features Included

- Sticky responsive navigation with mobile hamburger menu
- Hero section with parallax visual accents and dual CTAs
- Quick stats block
- Services cards with hover interactions
- Why Choose Us section with value differentiators
- Technology stack badge grid
- CTA band before footer
- Contact form with:
	- Full Name, Email, Company, Phone (optional), Subject, Message
	- Client-side validation
	- Loading and success/error feedback states
	- Backend submission to `kanhaiyajaiswal1812@gmail.com`
	- Auto-response email to the visitor
- SEO metadata and Open Graph tags

## Setup

1. Install dependencies:

```bash
npm install
```

2. Configure environment variables:

```bash
cp .env.example .env
```

3. Fill SMTP values in `.env`:

- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_SECURE`
- `SMTP_USER`
- `SMTP_PASS`
- `SMTP_FROM`
- `CONTACT_RECIPIENT` (already set to `kanhaiyajaiswal1812@gmail.com`)

4. Run frontend + backend together:

```bash
npm run dev:full
```

5. Open the frontend URL shown by Vite (usually `http://localhost:5173`).

## Scripts

- `npm run dev` - Frontend only
- `npm run server` - Backend email API only
- `npm run dev:full` - Frontend and backend concurrently
- `npm run build` - Production build
- `npm run preview` - Preview build
- `npm run lint` - ESLint checks

## API

- `POST /api/contact`
	- Validates user input
	- Sends inquiry email to `CONTACT_RECIPIENT`
	- Sends confirmation email to the submitter

- `GET /api/health`
	- Health-check endpoint

## Accessibility and UX Notes

- Semantic sections and proper form labels
- Keyboard focus states on interactive controls
- Reduced motion support via `prefers-reduced-motion`
- Color contrast tuned for dark background readability

## Deployment Notes

- Deploy frontend as static assets (Vite output in `dist`)
- Deploy backend on Node environment with `.env` values configured
- Ensure SMTP provider allows sending from configured account
