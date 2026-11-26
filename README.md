# AnatomiQuest 3D

**AnatomiQuest 3D** adalah *web-based 3D interactive learning game* berbahasa Indonesia untuk siswa **SMP–SMA (persiapan Fakultas Kedokteran / Pra-FK)**. Siswa dapat mengeksplorasi model anatomi 3D langsung di browser, memisahkan bagian organ (*Explode View*), mempelajari fungsi dan istilah medis (Indonesia–Latin) bersama **AI Medical Tutor** adaptif (mode SMP vs SMA), serta menuntaskan misi evaluasi *Pin-the-Organ* 3D dan kasus klinis ringan.

> **Disclaimer Edukasi:** Untuk tujuan edukasi pra-kedokteran, bukan alat diagnosis medis.

---

## Ruang Lingkup MVP (Phase 1)

- **2 Sistem Organ Utama:**
  - **Sistem Kardiovaskular (Jantung)** — Fokus Sprint 1 (*vertical slice* utama)
  - **Sistem Rangka (Tengkorak / Toraks)** — Sprint 3
- **Kontrol 3D Interaktif:** Orbit, Zoom, *Explode View* (pisah bagian), *Click-to-Inspect* (*emissive highlight* + label Indonesia & Latin).
- **AI Medical Tutor Adaptif (Bahasa Indonesia):** Penjelasan kontekstual per organ sesuai jenjang **SMP** (dasar & analogi sederhana) dan **SMA** (detail fungsi fisiologis, istilah Latin, dan 1 fakta klinis relevan).
- **Mode Kuis & Gamifikasi:** *Pin-the-Organ* 3D, studi kasus klinis ringan, skor/XP, dan *badge* penguasaan modul.

*(Fitur di luar scope MVP Phase 1 seperti TTS, leaderboard sekolah, PDF export, multiplayer, simulasi bedah soft-body, dan VR/AR native ditunda hingga fase berikutnya).*

---

## Tech Stack

| Layer | Teknologi | Peran |
| :--- | :--- | :--- |
| **Framework & Bahasa** | Next.js 15+ (App Router), TypeScript (`strict`) | Fullstack FE/BE dalam satu codebase & *type-safety* |
| **3D Engine & Animasi** | React Three Fiber (R3F), `@react-three/drei`, Three.js, GSAP | Rendering WebGL deklaratif, loader Draco, transisi kamera halus |
| **State & Styling** | Zustand, Tailwind CSS, Lucide Icons | State global tanpa memicu *re-render* canvas 3D yang tidak perlu |
| **Audio** | Howler.js | SFX klik organ, *feedback* kuis benar/salah, dan detak jantung |
| **AI Engine & Cache** | Vercel AI SDK (`ai`, `@ai-sdk/google`), Gemini API, Upstash Redis | Streaming penjelasan Bahasa Indonesia (< 3 detik) & cache jawaban standar |
| **Database & Validasi** | PostgreSQL (Prisma ORM), Zod | Skema kurikulum, *hotspot*, kuis, progres user, dan validasi request |
| **Asset Storage** | Cloudflare R2 / Vercel Blob | Hosting file `.glb` terkompresi Draco (< 4 MB), HDRI 1K, dan audio |

---

## Setup Lokal

### Prasyarat
- **Node.js** v20+ (direkomendasikan v22 LTS atau lebih baru)
- **npm** v10+
- PostgreSQL database (lokal / Supabase / Neon)
- Akun Google AI Studio (`GEMINI_API_KEY`) dan Upstash Redis (opsional saat fase UI awal dengan mock data)

### Langkah Instalasi

1. **Clone & masuk ke direktori proyek:**
   ```bash
   git clone <repo-url>
   cd anatomiQuest
   ```

2. **Install dependensi:**
   ```bash
   npm install
   ```

3. **Salin dan isi environment variables:**
   ```bash
   cp .env.example .env
   ```

4. **Validasi & generate Prisma Client:**
   ```bash
   npx prisma validate
   npx prisma generate
   ```
   Jika database PostgreSQL sudah aktif, jalankan migrasi skema:
   ```bash
   npx prisma migrate dev --name init
   ```

5. **Jalankan server development:**
   ```bash
   npm run dev
   ```
   Buka `http://localhost:3000` di browser.

---

## Environment Variables

Lihat [`.env.example`](.env.example) untuk daftar lengkap variabel yang dibutuhkan:

| Variabel | Wajib | Keterangan |
| :--- | :---: | :--- |
| `DATABASE_URL` | Ya (DB) | Connection string PostgreSQL untuk Prisma |
| `GEMINI_API_KEY` | Ya (AI) | API Key Google Gemini untuk Vercel AI SDK |
| `UPSTASH_REDIS_REST_URL` | Opsional | URL REST Upstash Redis untuk cache penjelasan organ |
| `UPSTASH_REDIS_REST_TOKEN` | Opsional | Token autentikasi Upstash Redis |
| `NEXT_PUBLIC_ASSET_CDN_URL` | Opsional | Base URL CDN (Cloudflare R2 / Vercel Blob) untuk aset `.glb`, HDRI, dan audio |

---

## Alur Kerja Tim & Aturan Git

- **Branching Model:** `main` ← `dev` ← `feat/nama-fitur`
- **Review Wajib:** Setiap Pull Request ke `dev` atau `main` wajib ditinjau terutama pada perubahan skema API/Prisma dan performa render 3D (target ≥ 30–60 FPS).
- **Dokumen Referensi Utama:**
  - [Arsitektur Sistem](docs/ARCHITECTURE.md)
  - [Kontrak API](docs/API_CONTRACT.md)
  - [Kontrak Penamaan Mesh 3D](docs/MESH_NAMING_CONTRACT.md)
  - [Pipeline Aset 3D & Lisensi](docs/ASSET_PIPELINE.md)
  - [Checklist Sprint 1](docs/SPRINT_1_CHECKLIST.md)
