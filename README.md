# Vouchly

> **Real reviews. Real customers. One beautiful wall.**

Vouchly is a testimonial collection and "Wall of Love" SaaS built for US small businesses (salons, restaurants, contractors, dentists, gyms, freelancers, and agencies).

## Core Integrity Rule

- **Only real customer-submitted testimonials are allowed.** Business owners cannot type or fabricate reviews on behalf of customers.
- Every direct submission supports email confirmation to earn the **Verified Customer** badge.
- Public walls and widgets include a **Report abuse** link (`/report-abuse`) backed by our Acceptable Use Policy and FTC Final Rule compliance (16 CFR Part 465).

## Tech Stack

- **Framework:** Next.js App Router (TypeScript strict, React Server Components, React Compiler)
- **Styling:** Tailwind CSS v4 + Radix UI primitives + Lucide icons + Framer Motion + `next-themes`
- **Database:** PostgreSQL + Prisma ORM
- **Auth:** Auth.js v5 (Google OAuth + Resend email magic link)
- **Email:** Resend + React Email templates
- **Validation & Testing:** Zod, React Hook Form, Vitest

## Local Setup

1. **Install dependencies:**
   ```bash
   pnpm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env` and fill in your PostgreSQL `DATABASE_URL`, `AUTH_SECRET` (`openssl rand -base64 32`), and optional Google/Resend keys.
   ```bash
   cp .env.example .env
   ```

3. **Push schema and seed PostgreSQL:**
   ```bash
   pnpm db:push
   pnpm db:seed
   ```

4. **Run the development server:**
   ```bash
   pnpm dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

   > In development without `RESEND_API_KEY`, Auth.js magic-link URLs are printed directly to the server terminal so you can test sign-in locally.

## Verification Scripts

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```
