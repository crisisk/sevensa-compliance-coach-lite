# Sevensa Compliance Coach Lite

**A production-ready Next.js 14 application for customs & CBAM compliance risk assessment.**

---

## Overview

Sevensa Compliance Coach Lite is an internal web application that helps companies assess their customs and CBAM (Carbon Border Adjustment Mechanism) compliance risks. It features:

- ✅ **4-Step Risk Scan Wizard** - Multi-step form for company, product, trade flows, and materials
- ✅ **AI-Powered Risk Scoring** - Transparent heuristics-based risk calculation (0-100 scale)
- ✅ **Dynamic Checklist** - Risk-based recommendations (LOW, MEDIUM, HIGH)
- ✅ **AI Chat Assistant** - Ask questions about customs, origin, and CBAM
- ✅ **Email Summary** - Professional HTML email with results
- ✅ **Admin Panel** - Manage checklist items with CRUD operations
- ✅ **Premium UI** - Modern design based on professional Next.js templates

---

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Database:** PostgreSQL + Prisma ORM
- **AI:** OpenAI (gpt-4o-mini) or local PSRA LLM router
- **Email:** Nodemailer (SMTP)
- **Deployment:** Vercel, Docker, or PM2

---

## Quick Start

### Prerequisites

- Node.js 20+
- pnpm (or npm/yarn)
- PostgreSQL database

### 1. Install Dependencies

```bash
cd /home/ubuntu/sevensa-compliance-coach-lite
pnpm install
```

### 2. Configure Environment

Copy `.env.example` to `.env` and fill in your credentials:

```bash
cp .env.example .env
```

Edit `.env`:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/sevensa_coach_lite"

# AI (choose one)
AI_PROVIDER="openai"
OPENAI_API_KEY="sk-..."

# OR for local PSRA router:
# AI_PROVIDER="local"
# PSRA_LOCAL_ROUTER_ENABLED=true
# PSRA_LOCAL_ROUTER_URL="http://localhost:3000/api/psra-local-router"

# Email (SMTP)
SMTP_HOST="smtp.gmail.com"
SMTP_PORT=587
SMTP_USER="your-email@gmail.com"
SMTP_PASSWORD="your-app-password"
SMTP_FROM="noreply@sevensa.nl"

# Admin
COACH_ADMIN_PASSWORD="your-secure-password"

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### 3. Setup Database

```bash
# Run migrations
pnpm prisma migrate dev --name init

# Generate Prisma Client
pnpm prisma generate

# Seed database (optional but recommended)
pnpm prisma db seed
```

### 4. Run Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## User Flow

### 1. Landing Page (`/`)

- Hero section with gradient background
- "How it Works" (4 steps)
- Trust section (3 features)
- CTA to start scan

### 2. Risk Scan Wizard (`/scan`)

**Step 1: Company & Contact**
- Company name, email, country, sector
- Opt-in for PSRA follow-up

**Step 2: Product Information**
- Product description
- HS code (if known)

**Step 3: Trade Flows**
- Trade type (Export, Import, Both)
- Origin countries
- Destination countries

**Step 4: Materials & CBAM**
- Materials description
- CBAM indicator (Yes, No, Unknown)
- Annual value estimate

### 3. Results Page (`/results/[id]`)

- **Risk Score Card:** 0-100 score with risk level (LOW, MEDIUM, HIGH)
- **Checklist:** Dynamic recommendations based on risk level
- **AI Chat:** Ask questions about compliance
- **Email Summary:** Send results to email
- **CTA to PSRA:** Link to full platform demo

### 4. Admin Panel (`/admin/checklist`)

- Password-protected access
- View all checklist items grouped by risk level
- Create, edit, delete checklist items
- Toggle active/inactive status
- Reorder items

---

## Risk Scoring Engine

### Transparent Heuristics

The risk score (0-100) is calculated based on:

| Factor | Risk Points |
|---|---|
| Unknown HS code | +15 |
| CBAM materials present | +20 |
| CBAM status unknown | +10 |
| Non-EU origin countries | +10 per country (max 30) |
| Non-EU destination countries | +10 per country (max 30) |
| High annual value (>€1M) | +10 |
| Bidirectional trade (BOTH) | +5 |

**Risk Levels:**
- **LOW:** 0-29 points
- **MEDIUM:** 30-59 points
- **HIGH:** 60-100 points

---

## API Endpoints

| Endpoint | Method | Auth | Description |
|---|---|---|---|
| `/api/scan` | POST | No | Create Lead + Assessment |
| `/api/assessment/[id]` | GET | No | Get assessment + checklist + chat history |
| `/api/chat` | POST | No | Send chat message, get AI response |
| `/api/send-summary` | POST | No | Send email summary |
| `/api/admin/checklist` | GET | Yes | Get all checklist items |
| `/api/admin/checklist` | POST | Yes | Create/update checklist item |
| `/api/admin/checklist?id=X` | DELETE | Yes | Delete checklist item |

**Auth:** Admin endpoints require `Authorization: Bearer <COACH_ADMIN_PASSWORD>` header.

---

## Production Deployment

### Build for Production

```bash
pnpm build
pnpm start
```

### Using PM2

```bash
pm2 start pnpm --name "sevensa-coach-lite" -- start
pm2 save
pm2 startup
```

### Using Docker

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN npm install -g pnpm && pnpm install --frozen-lockfile
COPY . .
RUN pnpm prisma generate
RUN pnpm build
EXPOSE 3000
CMD ["pnpm", "start"]
```

Build and run:

```bash
docker build -t sevensa-coach-lite .
docker run -p 3000:3000 --env-file .env sevensa-coach-lite
```

---

## Troubleshooting

### Database Connection Error

**Error:** `Can't reach database server`

**Solution:**
- Check `DATABASE_URL` in `.env`
- Ensure PostgreSQL is running
- Verify database credentials

### Prisma Client Error

**Error:** `@prisma/client did not initialize yet`

**Solution:**
```bash
pnpm prisma generate
```

### AI Chat Not Working

**Error:** `AI is niet geconfigureerd`

**Solution:**
- Check `AI_PROVIDER` in `.env`
- If `openai`, ensure `OPENAI_API_KEY` is set
- If `local`, ensure `PSRA_LOCAL_ROUTER_URL` is correct

### Email Not Sending

**Error:** `Email is niet geconfigureerd`

**Solution:**
- Check SMTP credentials in `.env`
- For Gmail, use an [App Password](https://support.google.com/accounts/answer/185833)

---

## License

Internal use only. © 2026 Sevensa.

---

## Support

- **Email:** info@sevensa.nl
- **PSRA Platform:** https://psra.nl

---

**Built with ❤️ by Sevensa**
