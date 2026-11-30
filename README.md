# ModaLab

Modern essentials, engineered. A minimal, editorial e-commerce built on Next.js 16, React 19, Prisma 7 and PostgreSQL.

## Local development

1. Copy `.env.template` to `.env` and adjust the values.
2. Install dependencies: `npm install`
3. Start the local database: `docker compose up -d`
4. Apply migrations: `npx prisma migrate deploy`
5. Seed the catalogue: `npm run seed`
6. Start the app: `npm run dev`

Demo accounts:

- `admin@modalab.com` / `Admin123!`
- `demo@modalab.com` / `Demo123!`

## Environment variables

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Pooled Postgres connection (app runtime) |
| `DIRECT_URL` | Direct Postgres connection (Prisma migrations) |
| `AUTH_SECRET` | NextAuth encryption secret |
| `NEXT_PUBLIC_APP_URL` | Canonical store URL |
| `NEXT_PUBLIC_PAYPAL_CLIENT_ID` / `PAYPAL_SECRET` | PayPal credentials |
| `PAYPAL_OAUTH_URL` / `PAYPAL_ORDERS_URL` | PayPal sandbox or live endpoints |
| `CLOUDINARY_URL` | Cloudinary uploads |
| `TAX_RATE` / `NEXT_PUBLIC_TAX_RATE` | Estimated tax rate (default `0.08`) |

## Production

- **Database:** Neon Postgres. Use the pooled connection string for `DATABASE_URL` and the direct connection string for `DIRECT_URL`.
- **Payments:** start with PayPal sandbox endpoints, then switch to live endpoints and credentials.
- **Uploads:** Cloudinary via `CLOUDINARY_URL`.
- **Deploy:** push to GitHub and import the repository in Vercel, then add the environment variables above. Vercel runs `npm run build`, which includes `prisma generate`.

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run start` — production server
- `npm run seed` — seed the database
- `npx prisma migrate deploy` — apply migrations
