# BloodBridge Client

BloodBridge is a responsive blood-donation community platform built with Next.js, React, TypeScript, Tailwind CSS, and Framer Motion.

## Features
- Donor registration and JWT-based login
- Role-aware dashboard for donors, volunteers, and administrators
- Editable donor profile
- Create, edit, delete, filter, and track donation requests
- Public pending-request directory and protected request details
- Donor search by blood group and location
- Admin user and role management
- Volunteer request-status management
- SSLCommerz funding checkout and verified contribution history
- Blood donation information assistant (AI endpoint with a safe knowledge-base fallback)
- Contact form connected to the backend
- Responsive layouts and light/dark theme support

## Run locally
1. Install dependencies: `npm ci`
2. Create `.env.local` and set `NEXT_PUBLIC_API_URL=http://localhost:5000`
3. Start the app: `npm run dev`
4. Open [http://localhost:3000](http://localhost:3000)

## Quality checks
- `npm run lint`
- `npm run build`

GitHub Actions runs both checks on pushes to `main`.

## Backend configuration
The backend must be running and reachable from the browser. Payment callbacks require a publicly reachable backend URL and valid SSLCommerz sandbox/live credentials. The AI assistant uses the backend knowledge-base fallback unless an `OPENAI_API_KEY` is configured on the server.
