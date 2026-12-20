<!--
  BloodBridge — Client
  A recruiter-friendly overview of the frontend application.
-->

<div align="center">

# 🩸 BloodBridge
### Give blood. Share hope. Save lives.

A modern, responsive blood-donation platform connecting donors with people who need help — with role-based dashboards, donation tracking, and secure test-mode funding.

<br />

[🌐 Live Application](https://bloodbridge-client-ebon.vercel.app/) · [⚙️ Backend API](https://bloodbridge-server-sfgo.onrender.com) · [🖥️ Frontend Repository](https://github.com/sajidraian/bloodbridge-client) · [🔧 Backend Repository](https://github.com/sajidraian/bloodbridge-server)

<br />

![Next.js](https://img.shields.io/badge/Next.js-Framework-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-UI-61DAFB?logo=react&logoColor=20232A)
![TypeScript](https://img.shields.io/badge/TypeScript-Typed-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-Styling-06B6D4?logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-Animation-0055FF?logo=framer&logoColor=white)

</div>

---

## ✨ Overview

BloodBridge is a full-stack blood-donation community platform designed to make donor discovery and donation coordination easier. People can explore pending requests, connect through donation workflows, and follow request progress. Dedicated dashboards provide different capabilities for donors, volunteers, and administrators.

The frontend is built with **Next.js, React, and TypeScript**, with responsive layouts and motion-enhanced interactions.

## 🚀 Live Demo

| Service | Link |
| --- | --- |
| 🌐 Web application | [bloodbridge-client-ebon.vercel.app](https://bloodbridge-client-ebon.vercel.app/) |
| ⚙️ Backend API | [bloodbridge-server-sfgo.onrender.com](https://bloodbridge-server-sfgo.onrender.com) |
| 💻 Frontend source | [GitHub repository](https://github.com/sajidraian/bloodbridge-client) |
| 🔩 Backend source | [GitHub repository](https://github.com/sajidraian/bloodbridge-server) |

> **Demo note:** Funding is configured for Stripe test mode. It is a sandbox integration, not live payment processing.

## 💡 What you can do

| Feature | What it offers |
| --- | --- |
| 🩸 Donation requests | Create, browse, filter, and track blood-donation requests |
| 🔐 Authentication | Account access with JWT-based authentication |
| 👥 Role-aware dashboards | Separate workflows for donors, volunteers, and admins |
| 🔎 Donor discovery | Search donors by blood group and location |
| 📋 Request management | View request details and follow donation status |
| 🛡️ Admin tools | Manage users, roles, and eligible donation requests |
| 🤝 Volunteer workflow | Review requests and update donation progress |
| 💳 Funding | Stripe Checkout integration in test mode |
| 🤖 Donation assistant | Gemini-powered guidance with a built-in fallback |
| 📱 Responsive UI | Layouts designed for desktop, tablet, and mobile |
| 🌗 Theme support | Light and dark appearance |
| ✨ Motion & icons | Framer Motion interactions and Lucide icons |

## 🔄 Donation journey

```mermaid
flowchart LR
    A[Explore requests] --> B[Sign in or register]
    B --> C[Create a request or find a donor]
    C --> D[Donor accepts request]
    D --> E[In Progress]
    E --> F[Completed or Canceled]
```

**Request lifecycle:** `pending` → `inprogress` → `done` / `canceled`

## 🧰 Tech stack

| Area | Technology |
| --- | --- |
| Framework | Next.js |
| UI library | React |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| Icons | Lucide React |
| API communication | Fetch / backend REST API |
| Deployment | Vercel |

## 🏁 Run locally

### Prerequisites

- Node.js 22+ recommended
- npm
- A running BloodBridge backend

### 1. Clone the repository

```bash
git clone https://github.com/sajidraian/bloodbridge-client.git
cd bloodbridge-client
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Configure environment

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

For the deployed application, set this variable to the deployed backend URL in the Vercel project settings.

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## 🧪 Quality checks

Run the available checks before submitting changes:

```bash
npm run lint
npm run build
```

GitHub Actions is configured to run client checks for repository updates. See the [Actions tab](https://github.com/sajidraian/bloodbridge-client/actions) for the latest run status.

## 🔐 Environment & security notes

- Keep private API keys and payment secrets on the backend.
- Only the public API origin belongs in `NEXT_PUBLIC_API_URL`.
- Never commit `.env.local` or credentials.
- Funding uses Stripe **test mode**; do not use live payment credentials for assignment testing.

## 🗂️ Project links

- [Frontend source code](https://github.com/sajidraian/bloodbridge-client)
- [Backend source code](https://github.com/sajidraian/bloodbridge-server)
- [Live application](https://bloodbridge-client-ebon.vercel.app/)
- [Backend health endpoint](https://bloodbridge-server-sfgo.onrender.com/api/health)

---

<div align="center">

### ❤️ Built to make blood donation coordination more accessible.

**BloodBridge** · Connecting donors. Supporting communities. Sharing hope.

</div>


## 📦 npm packages

The following packages are declared in the current `package.json`.

**Dependencies**

| Package | Purpose |
| --- | --- |
| `next` | Next.js application framework |
| `react`, `react-dom` | React UI runtime and DOM renderer |
| `framer-motion` | UI animation and transitions |
| `lucide-react` | Icon components |
| `three` | 3D rendering engine |
| `@react-three/fiber` | React renderer for Three.js |
| `@react-three/drei` | Helpers for React Three Fiber |

**Development dependencies**

| Package | Purpose |
| --- | --- |
| `typescript` | Static type checking |
| `tailwindcss` | Utility-first styling |
| `@tailwindcss/turbopack` | Tailwind integration for Turbopack |
| `eslint` | JavaScript/TypeScript linting |
| `eslint-config-next` | Next.js ESLint configuration |
| `@types/node`, `@types/react`, `@types/react-dom`, `@types/three` | TypeScript type definitions |

**Available npm scripts:** `npm run dev`, `npm run build`, `npm start`, and `npm run lint`.

## 🧾 Assignment submission checklist

This checklist describes repository evidence; it does not replace a final live-site test on the examiner's device.

- [x] Project name, purpose, live application URL, and key features documented.
- [x] Frontend and backend repository links documented.
- [x] Declared npm dependencies and development dependencies listed above.
- [x] Local installation, environment setup, and run commands documented.
- [x] Public API URL is configured through `NEXT_PUBLIC_API_URL`.
- [ ] Before submission, manually verify every route after reload, authenticated private-route persistence, mobile/tablet layouts, and all role-specific workflows against the assignment PDF.
