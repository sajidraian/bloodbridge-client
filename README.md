# BloodBridge Client

A responsive blood-donation community platform built with Next.js, React, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- Donor registration and JWT-based authentication
- Role-aware dashboards for donors, volunteers, and administrators
- Donor profile management
- Create, edit, delete, filter, and track donation requests
- Public pending-request directory and authenticated request details
- Donor search by blood group and location
- Admin user and role management
- Volunteer donation-status management
- Stripe test-mode funding checkout and contribution history
- Blood-donation information assistant powered by Google Gemini when configured, with a built-in knowledge-base fallback
- Contact form connected to the backend
- Responsive layouts and light/dark theme support

## Tech stack

- Next.js and React
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React

## Run locally

1. Install dependencies:

   `npm ci`

2. Create `.env.local` in the project root:

   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5000
   ```

3. Start the development server:

   `npm run dev`

4. Open [http://localhost:3000](http://localhost:3000).

The backend must be running and reachable from the browser.

## Quality checks

```bash
npm run lint
npm run build
```

GitHub Actions runs the client CI checks on pushes to `main`.

## Deployment

- Frontend: https://bloodbridge-client-ebon.vercel.app/
- Backend API: https://bloodbridge-server-sfgo.onrender.com

Set `NEXT_PUBLIC_API_URL` in the Vercel project environment variables to the deployed backend URL. Redeploy the frontend after changing environment variables.

## Payment and AI configuration

Funding uses Stripe Checkout in TEST MODE. Configure the backend Stripe test credentials and webhook; do not expose secret keys in frontend variables or enable live payments for assignment testing.

The assistant uses Google Gemini when `GEMINI_API_KEY` is configured on the backend. If Gemini is unavailable or not configured, the backend returns built-in blood-donation educational guidance.
