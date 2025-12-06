# Sevensa Compliance Coach Lite

A free, lightweight customs and CBAM risk assessment tool with AI-powered compliance guidance.

## 🎯 Overview

Sevensa Compliance Coach Lite provides:
- **Risk Scan Wizard**: Multi-step form to assess customs/CBAM compliance risks
- **Risk Scoring Engine**: Transparent heuristics-based risk calculation (0-100 score)
- **Dynamic Checklist**: Context-aware compliance checklist based on risk level
- **AI Chat Assistant**: Ask questions about customs, origin, and CBAM regulations
- **Email Summary**: Send risk assessment results via email
- **Admin Panel**: Manage checklist items

## 🛠️ Tech Stack

- Next.js 14 (App Router), TypeScript, Tailwind CSS
- PostgreSQL with Prisma ORM
- Configurable AI (OpenAI or local PSRA LLM router)

## 🚀 Quick Start

```bash
# 1. Install dependencies
pnpm install

# 2. Configure environment
cp .env.example .env
# Edit .env with your credentials

# 3. Setup database
pnpm prisma migrate dev --name init
pnpm prisma generate

# 4. Run development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📁 Key Files

- `prisma/schema.prisma` - Database schema
- `src/app/page.tsx` - Landing page
- `src/app/scan/` - Risk scan wizard
- `src/app/results/[id]/` - Assessment results + AI chat
- `src/app/admin/` - Admin panel
- `src/lib/risk/` - Risk scoring engine
- `src/lib/ai/` - AI client abstraction

## 🔧 Configuration

### Database

```env
DATABASE_URL="postgresql://user:password@localhost:5432/sevensa_coach_lite"
```

### AI Provider

**Option 1: OpenAI**
```env
AI_PROVIDER="openai"
OPENAI_API_KEY="sk-..."
```

**Option 2: Local PSRA Router**
```env
AI_PROVIDER="local"
PSRA_LOCAL_ROUTER_ENABLED=true
PSRA_LOCAL_ROUTER_URL="http://localhost:3000/api/psra-local-router"
```

### Email (SMTP)

```env
SMTP_HOST="smtp.example.com"
SMTP_PORT=587
SMTP_USER="user@example.com"
SMTP_PASSWORD="password"
SMTP_FROM="noreply@sevensa.nl"
```

### Admin

```env
COACH_ADMIN_PASSWORD="your-secure-password"
```

## 🏗️ Production

```bash
# Build
pnpm build

# Start
pnpm start

# Or with PM2
pm2 start pnpm --name "sevensa-coach-lite" -- start
```

## 📊 Database Management

```bash
# View database
pnpm prisma studio

# Create migration
pnpm prisma migrate dev --name your_migration_name

# Reset database
pnpm prisma migrate reset
```

## 🔐 Security Notes

- Admin panel protected by `COACH_ADMIN_PASSWORD`
- AI provides general information only, not legal advice
- Internal tool for pilot use
- All data stored in your PostgreSQL database

## 📞 Support

- Email: info@sevensa.nl
- PSRA Platform: https://psra.nl

---

**Disclaimer**: This tool provides general compliance information only and does not constitute legal advice.

© 2026 Sevensa. Internal use only.
