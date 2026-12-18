# Logia (`system-mind`)

Веб-приложение и тренажёр аналитического и системного мышления.

## Стек

- **Frontend:** React, Vite, TypeScript
- **Backend:** Node.js, Express, TypeScript, Prisma ORM
- **Database:** PostgreSQL

## Структура проекта

- `frontend/` — клиентское приложение (страницы, компоненты упражнений, графики, API-клиенты)
- `backend/` — REST API, валидация, бизнес-логика, схема и сиды Prisma (`prisma/schema.prisma`)

## Локальный запуск

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
# Заполни DATABASE_URL и PORT в backend/.env (база по умолчанию: system_mind_db)
npx prisma generate
npm run dev
```
