# All Study Wallah (PW-inspired clone)

This workspace contains:

- `frontend/`: Next.js + Tailwind landing page with glassmorphism/neumorphism/brutalism + parallax + scroll-triggered animations (GSAP + Framer Motion)
- `backend/`: Express API connected to Firebase Admin (stores leads in Firestore)

## 1) Firebase setup (once)

- Create a Firebase project in Firebase console
- Enable **Authentication → Sign-in method → Google**
- Create **Firestore Database**
- Create a **Web App** in Firebase and copy its config values

### Backend service account

- In Firebase console: Project settings → Service accounts → Generate new private key
- Copy that JSON and either:
  - Base64 it and set `FIREBASE_SERVICE_ACCOUNT_B64` in `backend/.env`, or
  - Save as a file and set `GOOGLE_APPLICATION_CREDENTIALS` to the file path

## 2) Configure env files

### Frontend

Copy `frontend/.env.local.example` → `frontend/.env.local` and fill:

- `NEXT_PUBLIC_FIREBASE_*`
- `NEXT_PUBLIC_BACKEND_BASE_URL` (default: `http://localhost:5001`)

### Backend

Copy `backend/.env.example` → `backend/.env` and fill:

- `CORS_ORIGIN` (default: `http://localhost:3000`)
- Firebase Admin credentials (one of the supported options)

## 3) Run locally

### Backend

```bash
cd backend
npm i
npm run dev
```

### Frontend

```bash
cd frontend
npm i
npm run dev
```

Open `http://localhost:3000`.

## 4) Deploy (recommended, free)

Firebase **App Hosting** requires billing, so for free deployment use:

- **Frontend**: Vercel (best for Next.js)
- **Backend**: Render (Node/Express)
- **Database/Auth**: Firebase (already)

### 4.1 Deploy backend to Render

1) Create a new Render **Web Service**
- Root directory: `backend`
- Build command: `npm install`
- Start command: `npm start`

2) Add Render **Environment Variables** (from `backend/.env.example`)
- `PORT` (Render sets this automatically, you can skip)
- `CORS_ORIGIN` = your Vercel frontend URL (example: `https://your-site.vercel.app`)
- Firebase Admin credential (choose one):
  - `FIREBASE_SERVICE_ACCOUNT_B64` (recommended), or
  - `FIREBASE_SERVICE_ACCOUNT_JSON`
- Email (optional, for Gmail callback notifications)
  - `EMAIL_TO=hakersuccess@gmail.com`
  - `GMAIL_USER=...`
  - `GMAIL_APP_PASSWORD=...` (Gmail **App Password**, not normal password)

3) After deploy, copy your backend URL (example):
- `https://all-study-wallah-backend.onrender.com`

### 4.2 Deploy frontend to Vercel

1) Create a new Vercel project
- Root directory: `frontend`

2) Add Vercel **Environment Variables** (from `frontend/.env.local.example`)
- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`
- `NEXT_PUBLIC_BACKEND_BASE_URL` = your Render backend URL

3) Deploy

### 4.3 Firebase console settings for production

- **Auth → Settings → Authorized domains**: add your Vercel domain
- **Firestore rules**: lock down reads/writes if needed

## What works already

- Scroll-trigger animations (GSAP ScrollTrigger)
- Parallax hero effects (pointer + scroll)
- Text reveal while scrolling
- Lead form → `POST /api/leads` → Firestore `leads` collection
- Google sign-in UI (Firebase Auth)

