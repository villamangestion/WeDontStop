# WEDONTSTOP Media

Full-stack creative agency website tailored for visual storytelling and event coverage.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript (Strict)
- **Styling**: TailwindCSS 4 + Shadcn/ui
- **Database**: Prisma (SQLite Dev / Postgres Prod)
- **Auth**: NextAuth.js v5 (Beta)
- **Forms**: React Hook Form + Zod

## Quick Start

1. **Install**: `npm install`
2. **Setup DB**: `npx prisma migrate dev`
3. **Seed**: `npm run prisma:seed` (Script configured in package.json)
4. **Dev**: `npm run dev`

## Admin Credentials

- **URL**: `/admin`
- **User**: `admin@wedontstop.media`
- **Pass**: `admin123`

## Directory Structure

- `app/(public)`: Public facing pages
- `app/(admin)`: Protected admin panel
- `lib/repositories`: Data access layer
- `lib/actions`: Server actions (mutations)
- `prisma/schema.prisma`: Data models

## Production Notes

- Switch `DATABASE_URL` to a Postgres instance.
- Ensure `public/uploads` persistence or switch to Cloudinary (logic in `lib/actions/upload.ts`).
