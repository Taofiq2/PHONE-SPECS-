# SmartSpec - Upgraded Fullstack Starter (Next.js + Prisma + NextAuth)

This scaffold includes:
- User accounts (register/login) via NextAuth credentials
- Admin dashboard for adding phones
- Reviews (users can write reviews, admins can publish)
- CSV importer
- Dockerfile and render.yaml for Render.com deployment
- Prisma schema for Postgres (recommended for production)

## Local dev (quick)
1. Install deps: `npm install`
2. Create `.env` file with `DATABASE_URL` and `NEXTAUTH_SECRET` (example below)
3. `npx prisma generate`
4. `npm run prisma:migrate`
5. `npm run seed`
6. `npm run dev`

## Example .env
DATABASE_URL=postgresql://username:password@localhost:5432/smartspec
NEXTAUTH_SECRET=some-long-random-secret

## Deploy to Render
1. Push repo to GitHub.
2. On Render.com -> New -> Web Service -> Connect GitHub repo.
3. Use Docker or Deploy with `npm` build command. Add the environment variables:
   - DATABASE_URL (Render's managed DB connection string)
   - NEXTAUTH_SECRET (random string)
4. Create a managed Postgres database on Render (free plan) and attach to service.
5. On first deploy, run migrations: `npx prisma migrate deploy` (or use prisma migrate dev locally then push DB)
6. Seed admin user or use register page to create an admin (after updating isAdmin via DB).

Notes:
- This scaffold is functional but minimal; change styles, add image hosting (Cloudinary), and secure admin routes for production.

