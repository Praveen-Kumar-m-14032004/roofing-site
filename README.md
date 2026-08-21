# Ridgeline Roofing & Fitting — sample site

A working sample: Next.js (React) frontend + API route backend + MongoDB (via Mongoose),
built as a test/template for a roofing & fitting company appointment booking site.

## What's inside
- `app/page.tsx` — homepage (hero, services, process, booking form, footer)
- `components/BookingForm.tsx` — client-side booking form, posts to the API
- `app/api/appointments/route.ts` — POST to create an appointment, GET to list recent ones
- `models/Appointment.ts` — Mongoose schema
- `lib/mongodb.ts` — cached DB connection helper

## Run it locally
1. `npm install`
2. Copy `.env.example` to `.env.local` and set `MONGODB_URI`:
   - Local MongoDB: `mongodb://localhost:27017/roofing_test`
   - MongoDB Atlas: get the connection string from your cluster's "Connect" button
3. `npm run dev` and open http://localhost:3000

## Before showing this to the customer
- Swap "Ridgeline Roofing & Fitting" for their real business name/logo.
- Replace the phone/email in the footer.
- Point `MONGODB_URI` at your Atlas cluster (not local Mongo) once you're ready to test the live flow end to end.
- The GET `/api/appointments` endpoint is unauthenticated — fine for testing, but lock it behind auth (or remove it) before this holds real customer data.

## Deploying to Azure App Service
Follow the same workflow already covered: create the Resource Group → App Service Plan (Linux, Node 20) →
App Service → set `MONGODB_URI` under Configuration → Application settings → deploy via GitHub Actions →
point the customer's GoDaddy domain at the app and enable the free managed SSL certificate.

Startup command in App Service: `npm run start`
