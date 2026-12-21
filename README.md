<div align="center">

# 🩸 BloodBridge
### Every drop matters. Every connection counts.

A responsive blood-donation community platform that helps people discover donors, publish and coordinate donation requests, and follow request progress.

[🌐 Live Application](https://bloodbridge-client-ebon.vercel.app/) · [⚙️ Backend API](https://bloodbridge-server-sfgo.onrender.com) · [🖥️ Frontend Repository](https://github.com/sajidraian/bloodbridge-client) · [🔧 Backend Repository](https://github.com/sajidraian/bloodbridge-server)

![Next.js](https://img.shields.io/badge/Next.js-16.5.3-black?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19.3.1-61DAFB?logo=react&logoColor=20232A)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.x-06B6D4?logo=tailwindcss&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-3D_Visuals-black?logo=threedotjs&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-Animations-0055FF?logo=framer&logoColor=white)

</div>

---

## Contents

- [Overview and live services](#-overview-and-live-services)
- [Complete feature set](#-complete-feature-set)
- [Responsive forms](#-responsive-forms)
- [Theme preferences](#-theme-preferences)
- [Donation request lifecycle](#-donation-request-lifecycle)
- [Application routes](#-application-routes)
- [Search results PDF export](#-search-results-pdf-export)
- [Admin dashboard analytics](#-admin-dashboard-analytics)
- [Roles and permissions](#-roles-and-permissions)
- [Frontend architecture](#-frontend-architecture)
- [Technology stack](#-technology-stack)
- [Environment configuration](#-environment-configuration)
- [Run locally](#-run-locally)
- [Quality checks and CI](#-quality-checks-and-ci)
- [Deployment](#-deployment)

## 🌐 Overview and live services

BloodBridge is the frontend of a full-stack blood-donation coordination platform. It provides public donor discovery and donation-request browsing, donor registration and authentication, donation request workflows, role-specific workspaces, community funding, and general blood-donation information.

The frontend communicates with the BloodBridge REST API over HTTP. User profiles, donation requests, roles, funding records, contact messages, and analytics are persisted by the backend in MongoDB. The frontend never connects directly to MongoDB and does not contain private service credentials.

| Resource | URL |
| --- | --- |
| Web application | [bloodbridge-client-ebon.vercel.app](https://bloodbridge-client-ebon.vercel.app/) |
| Backend API | [bloodbridge-server-sfgo.onrender.com](https://bloodbridge-server-sfgo.onrender.com) |
| API health check | [GET /api/health](https://bloodbridge-server-sfgo.onrender.com/api/health) |
| Frontend source | [GitHub repository](https://github.com/sajidraian/bloodbridge-client) |
| Backend source | [GitHub repository](https://github.com/sajidraian/bloodbridge-server) |

> **Payment note:** Funding is configured for Stripe test mode. It is a sandbox integration, not live payment processing.

## ✨ Complete feature set

### Public website and landing page

- BloodBridge introduction, community-led messaging, navigation, and entry points for donor search and request browsing.
- Featured section loads and displays the latest three pending donation requests from the API.
- How-it-works section explains creating a request, finding a connection, and coordinating support.
- About page describes the platform's purpose, values, and scope.
- Contact form sends messages to the backend, which validates and stores them in MongoDB.
- Responsive navigation and footer with links to platform areas and project repositories.

### 3D hero and motion design

- Animated 3D blood drop rendered with Three.js and React Three Fiber.
- Floating movement, subtle rotation, physically based material, lighting, and soft particle effects.
- Framer Motion transitions for page and section elements.
- The 3D scene observes the browser's reduced-motion preference.
- Responsive layouts for desktop, tablet, and mobile.

### Registration, authentication, and profiles

- Donor registration with name, email, password confirmation, blood group, district, upazila, and required profile avatar.
- Email/password login using JWT authentication.
- Remember me option: persistent local storage or session-only storage.
- Profile page supports viewing and updating name, avatar, blood group, district, and upazila.
- Reusable avatar uploader accepts JPG, PNG, and WebP images up to 5 MB and uploads them through the backend to ImgBB.
- ImgBB credentials remain on the server. Registration and profile updates use the hosted ImgBB URL.
- Bangladesh district and upazila selection is powered by the local location dataset.
- Session-aware navigation and role-sensitive dashboard links.

### Donor discovery and search

- Search active donors by blood group, district, and/or upazila.
- Display public donor name, avatar, blood group, upazila, and district.
- Search results contain only public profile fields returned by the API; private donor contact details are not exposed by this search flow.
- Search API currently returns up to 100 matching active donor profiles.
- Search results can be exported as a print-ready PDF report containing active filters, generation date, and donor details.

### Donation request workflows

- Public browsing of pending blood-donation requests.
- Request detail page with role- and relationship-based access to private details and eligible actions.
- Donors can create requests with recipient name, district, upazila, hospital, full address, blood group, date, time, and an optional message.
- Donors can accept another person's pending request.
- Donors can view and filter their own requests by status.
- Request owners can edit or delete their own eligible pending requests.
- Admins can also edit or delete eligible pending requests.
- Request creators and authorized staff can update an in-progress request to completed or canceled.
- The assigned donor can mark the accepted request completed.
- Confirmation dialogs, loading indicators, empty states, error messages, and toast feedback support important workflows.

### Dashboard layout and profile section

- Full-width dashboard workspace with a desktop sidebar and responsive horizontal navigation on mobile and tablet screens.
- Dedicated profile summary showing the signed-in user's avatar, name, email, account role, and a shortcut to profile management.
- Shared BloodBridge color tokens are used across navigation, profile panels, statistic cards, and analytics.
- Dashboard statistics and charts adapt to available screen width; longer weekly/monthly chart views can scroll horizontally on narrow screens.

## 📱 Responsive forms

BloodBridge form layouts adapt to the available screen width instead of shrinking the desktop layout onto a phone.

- **Mobile:** single-column fields, reduced page and card padding, readable headings, compact vertical spacing, and full-width primary actions.
- **Tablet:** balanced two-column field grids where that improves scanning and completion; long or grouped controls remain full width.
- **Desktop:** the wider form presentation is retained, with the existing two-panel authentication layout available on large screens.
- Registration, sign-in, donation-request creation and editing, profile updates, and funding forms use the responsive form treatment.
- Shared district/upazila selectors and the avatar uploader also adapt to narrow screens.
- Small-screen form controls use touch-friendly sizing, including a 48 px minimum control height and 16 px text sizing to avoid automatic mobile browser zoom.

These changes affect presentation only. Existing form validation, authentication, API payloads, role permissions, and backend workflows are unchanged.

## 🌓 Theme preferences

The theme control cycles through **Light → Dark → System**. The selected preference is saved in the browser under `bloodbridge-theme`.

- **Light** and **Dark** remain selected after refreshing or reopening the site.
- **System** follows the device's `prefers-color-scheme` setting and responds when the operating-system theme changes.
- When no saved preference exists, BloodBridge starts in **System** mode.
- A small pre-interaction theme bootstrap applies the saved choice before the page becomes interactive, reducing the flash of the wrong theme during initial rendering.

The theme preference is local to the current browser; it is not an account setting synchronized between devices.

### Donor dashboard

- Welcome panel and account context.
- Recent donation requests.
- Quick access to profile management.
- Create-request shortcut.
- Links to browse public donation requests.
- Request status actions where the current user has permission.

### Volunteer dashboard

- Dashboard totals and request-status summary.
- Access to all donation requests and status filters.
- Ability to update permitted in-progress request statuses.
- Volunteer access does not include user-role administration or editing/deleting request details.

### Admin dashboard and user management

- Dashboard cards for total users, donors, donation requests, and total paid funding.
- Request-status overview for pending, in-progress, completed, and canceled requests.
- Daily, weekly, and monthly donation-request chart.
- User listing with active/blocked filters.
- Change a user's role between donor, volunteer, and admin.
- Block or unblock user accounts.
- Backend safeguards prevent an administrator from changing their own role/status and protect the last active administrator.

### Funding

- Authenticated users can enter a BDT amount and start a Stripe Checkout session.
- Funding page displays funding history returned by the API.
- Secure redirect to the Checkout URL returned by the backend.
- Success, failure, and unverified payment-return messages.
- Backend performs server-side session and webhook verification before marking a funding record paid.

> Funding is restricted to **Stripe test mode**. Do not use live payment credentials for development or assignment testing.

### BloodBridge AI chatbot

**BloodBridge AI** is the name of the website's built-in AI chatbot. It is a BloodBridge-branded assistant, not a ChatGPT link or an external chat service.

- A compact floating **BloodBridge AI · AI Chatbot** launcher stays at the bottom-right across the application and does not take up homepage content space.
- The opened chat window is also clearly branded **BloodBridge AI**, with an **AI CHATBOT** label and a live service/provider status.
- Desktop opens a compact, anchored chat panel; small phones use a near-full-screen panel with mobile safe-area spacing.
- The welcome message identifies the assistant as BloodBridge AI and explains the kinds of questions it supports.
- The panel explains that it helps with BloodBridge website support and general blood-donation information.
- Opening the chat focuses the message field; closing it or pressing Escape returns focus to the launcher.
- Suggested questions, typing feedback, service status, and clear unavailable/fallback states are included.
- Questions and answers can be written in Bangla or English.
- When GEMINI_API_KEY is configured on the backend, BloodBridge AI uses the configured Gemini model. Otherwise, it switches to built-in BloodBridge guidance and labels that mode clearly.
- Recent conversation context is sent for follow-up questions (up to eight messages, further size-limited by the backend).
- The chatbot explains supported website flows and general blood-donation information; it cannot perform account actions, contact donors, diagnose, determine personal donation eligibility, prescribe treatment or decide transfusion compatibility.

### Interface and accessibility

- Light, dark, and system theme modes with a consistent BloodBridge color palette. Explicit Light/Dark choices persist across refreshes; System follows the device appearance setting.
- Reusable components for avatars, location selection, confirmation dialogs, and notifications.
- Lucide React icons.
- Responsive layouts and accessible labels for key controls.
- Loading, empty, and error states for data-driven views.
- Reduced-motion handling for the 3D hero scene.

## 🔄 Donation request lifecycle

~~~mermaid
flowchart LR
    A[Pending request] -->|Donor accepts| B[In progress]
    B -->|Requester or authorized staff| C[Done]
    B -->|Requester or authorized staff| D[Canceled]
    B -->|Assigned donor| C
~~~

Stored status values:

- **pending** — waiting for a donor.
- **inprogress** — a donor has accepted the request.
- **done** — marked as completed.
- **canceled** — canceled by an authorized user.

## 🧭 Application routes

| Route | Purpose | Access |
| --- | --- | --- |
| **/** | Landing page, featured requests and contact form; floating AI chat is available globally | Public |
| **/about** | Platform background and community values | Public |
| **/search** | Search active donors and export results as PDF | Public |
| **/donation-requests** | Browse pending donation requests | Public |
| **/donation-requests/[id]** | Request detail and eligible actions | Sign-in required |
| **/register** | Create a donor account | Public |
| **/login** | Sign in | Public |
| **/dashboard** | Role-aware dashboard home | Authenticated |
| **/dashboard/profile** | View and update profile | Authenticated |
| **/dashboard/create-donation-request** | Create a request | Donor |
| **/dashboard/my-donation-requests** | View and manage own requests | Donor |
| **/dashboard/my-donation-requests/[id]/edit** | Edit an eligible pending request | Request owner |
| **/dashboard/all-blood-donation-request** | Manage requests and permitted statuses | Admin / Volunteer |
| **/dashboard/all-users** | Manage user roles and account status | Admin |
| **/funding** | Start funding and view funding history | Authenticated |

The backend is authoritative for access control. Hiding a button or route in the frontend is not treated as a security boundary.

## 📄 Search results PDF export

1. Open the **Find Blood Donors** search page.
2. Select at least one filter and run the search.
3. Click **Download as PDF** above the results.
4. In the browser print dialog, choose **Save as PDF** as the destination and save the file.

The frontend creates a dedicated print-only HTML report and invokes the browser's native print engine with A4 print styles. It does not require a PDF-generation server or a separate PDF package. The button opens the print dialog; the user completes the download by choosing **Save as PDF**.

## 📊 Admin dashboard analytics

The admin dashboard has an interactive bar chart with three views:

| View | Window |
| --- | --- |
| Daily | Latest 7 calendar days, including today |
| Weekly | Latest 8 Monday-to-Sunday weeks, including the current week |
| Monthly | Latest 12 calendar months, including the current month |

The chart counts **new donation requests created in each period**, based on the request creation timestamp. It does not represent completed donations. The backend groups timestamps using the **Asia/Dhaka** time zone and fills empty buckets with zero. The chart is a custom React/CSS component and does not depend on Chart.js or Recharts.

The separate request-status overview displays the current distribution of pending, in-progress, completed, and canceled requests.

## 👥 Roles and permissions

| Capability | Public | Donor | Volunteer | Admin |
| --- |:---:|:---:|:---:|:---:|
| Browse pending requests | ✅ | ✅ | ✅ | ✅ |
| Search public active donor profiles | ✅ | ✅ | ✅ | ✅ |
| Create a donation request | — | ✅ | — | — |
| Accept another user's pending request | — | ✅ | — | — |
| View all managed requests | — | — | ✅ | ✅ |
| Update permitted in-progress request status | — | Request owner | ✅ | ✅ |
| Edit/delete eligible pending requests | — | Own only | — | ✅ |
| Manage account roles and blocked status | — | — | — | ✅ |
| View general dashboard statistics | — | — | ✅ | ✅ |
| View donation trend chart | — | — | — | ✅ |

An eligible donor may view a pending request without the requester's private email or full address. The API applies the detailed visibility and record-ownership rules.

## 🏗️ Frontend architecture

The app uses the Next.js App Router. Pages live in **src/app**, reusable UI in **src/components**, shared browser helpers in **src/lib**, and the Bangladesh location dataset in **src/data**.

~~~text
src/
├── app/
│   ├── about/
│   ├── dashboard/
│   │   ├── all-blood-donation-request/
│   │   ├── all-users/
│   │   ├── create-donation-request/
│   │   ├── my-donation-requests/
│   │   └── profile/
│   ├── donation-requests/
│   ├── funding/
│   ├── login/
│   ├── register/
│   ├── search/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── dashboard/
│   ├── hero/
│   └── home/
├── data/
│   └── bangladesh-locations.ts
└── lib/
    ├── confirm.ts
    └── toast.ts
~~~

### API integration

- Browser Fetch API communicates with the backend REST endpoints.
- **NEXT_PUBLIC_API_URL** sets the API base URL.
- Protected requests send **Authorization: Bearer <token>**.
- JWT and user session snapshot are stored in browser storage according to the Remember me selection.
- MongoDB credentials and private ImgBB, Stripe, and Gemini credentials are never used in the frontend.

## 🧰 Technology stack

| Area | Technology | Purpose |
| --- | --- | --- |
| Framework | Next.js 16.5.3 | App Router, routes, and production build |
| UI library | React 19.3.1 | Components and interactive interface |
| DOM renderer | React DOM 19.3.1 | Browser rendering for React |
| Language | TypeScript 5.x | Typed application code |
| Styling | Tailwind CSS 4.x | Responsive styling and design system |
| Animation | Framer Motion 15.x | Page and section motion |
| 3D rendering | Three.js 0.187.x | 3D blood-drop scene |
| React 3D renderer | React Three Fiber 9.x | Three.js integration with React |
| 3D helpers | @react-three/drei 10.x | Floating motion and particle helpers |
| Icons | Lucide React 1.x | Interface icons |
| API communication | Browser Fetch API | REST requests |
| PDF output | HTML and browser print engine | Print-ready report and Save as PDF |
| Analytics chart | React and CSS | Custom responsive bar chart |
| Hosting | Vercel | Frontend deployment |
| CI | GitHub Actions | ESLint and production build |

### Development and build tooling

- TypeScript 5.x and React/Node/Three.js type definitions.
- ESLint 10 with eslint-config-next 16 for linting.
- Tailwind CSS 4.3.3 and @tailwindcss/turbopack 4.3.3 for styling and the Next.js development/build pipeline.
- npm and the committed package-lock.json for reproducible dependency installation.

Versions reflect package.json dependency declarations; patch versions can vary within declared semver ranges.

## 🔐 Environment configuration

Create **.env.local** in the frontend project root:

~~~env
NEXT_PUBLIC_API_URL=http://localhost:5000
~~~

The repository's **.env.example** also includes public contact-information placeholders. The current contact form posts to the backend contact endpoint; those placeholder values are not currently read by the contact component:

~~~env
NEXT_PUBLIC_CONTACT_EMAIL=
NEXT_PUBLIC_CONTACT_PHONE=
~~~

Only values intended to be public should use the **NEXT_PUBLIC_** prefix. Never add database credentials, JWT secrets, ImgBB keys, Stripe keys, webhook secrets, or Gemini keys to the frontend environment.

## 🏁 Run locally

### Prerequisites

- Node.js 22 or later
- npm
- A running BloodBridge backend and MongoDB connection

### 1. Clone

~~~bash
git clone https://github.com/sajidraian/bloodbridge-client.git
cd bloodbridge-client
~~~

### 2. Install

~~~bash
npm ci
~~~

### 3. Configure

Create **.env.local** and set **NEXT_PUBLIC_API_URL** to the local backend URL, usually **http://localhost:5000**.

### 4. Start the development server

~~~bash
npm run dev
~~~

Open [http://localhost:3000](http://localhost:3000).

### 5. Build and start production mode

~~~bash
npm run build
npm start
~~~

## 🧪 Quality checks and CI

Run locally:

~~~bash
npm run lint
npm run build
~~~

GitHub Actions uses Node.js 22 and runs **npm ci**, **npm run lint**, and **npm run build**.

Workflow: **.github/workflows/ci.yml**  
[Frontend Actions](https://github.com/sajidraian/bloodbridge-client/actions)

## 🚀 Deployment

The frontend is hosted through Vercel.

1. Import the frontend repository into Vercel.
2. Set **NEXT_PUBLIC_API_URL** to the deployed backend origin, for example **https://bloodbridge-server-sfgo.onrender.com**.
3. Deploy the **main** branch.
4. Set the backend's **FRONTEND_URL** to the exact deployed frontend origin so the API CORS policy accepts browser requests.

Do not expose backend-only secrets to Vercel frontend variables. Configure MongoDB, JWT, ImgBB, Stripe, and Gemini secrets in the backend hosting environment.

## 🔗 Related project

- [BloodBridge Backend — Express, TypeScript, and MongoDB](https://github.com/sajidraian/bloodbridge-server)
- [Live BloodBridge Application](https://bloodbridge-client-ebon.vercel.app/)
- [Backend API Health Check](https://bloodbridge-server-sfgo.onrender.com/api/health)

---

<div align="center">

### ❤️ Built to make blood-donation coordination more accessible.

**BloodBridge** · Connecting donors. Supporting communities. Sharing hope.

</div>

