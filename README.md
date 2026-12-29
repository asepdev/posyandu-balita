# Sistem Posyandu Balita

Monorepo Sistem Posyandu Balita dengan arsitektur **One Repository · One Backend API · One Central Database · Multiple Client Applications**.

## Stack Teknologi

- **Frontend Web:** Next.js (TypeScript, App Router, Tailwind CSS) — `apps/web`
- **Frontend Mobile:** React Native Expo (TypeScript, Expo Router) — `apps/mobile`
- **Backend API:** Python Flask REST API (`/api/v1`, SQLAlchemy, Flask-Migrate) — `services/api`
- **Database:** MySQL (`utf8mb4`)
- **Design System:** Tema utama Merah Marun (`#80162B`) — lihat [design.md](./design.md)
- **Rencana Kerja:** Lihat [TASKPLAN.md](./TASKPLAN.md)

## Menjalankan di Development

### 1. Backend API (`services/api`)
```powershell
cd services/api
.\.venv\Scripts\Activate.ps1
flask --app wsgi run --host=0.0.0.0 --port=5000 --debug
```
Health check: `GET http://localhost:5000/api/v1/health`

### 2. Web App (`apps/web`)
```powershell
cd apps/web
npm run dev
```
Buka: `http://localhost:3000`

### 3. Mobile App (`apps/mobile`)
```powershell
cd apps/mobile
npx expo start
```
> Untuk perangkat fisik, ubah `EXPO_PUBLIC_API_BASE_URL` di `apps/mobile/.env` ke IP jaringan lokal komputer Anda.
