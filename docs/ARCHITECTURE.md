# Arsitektur Teknis AnatomiQuest 3D

Dokumen ini menjadi acuan arsitektur fullstack **AnatomiQuest 3D** untuk memastikan pemisahan tanggung jawab antara *3D Client Viewport*, *Game HUD*, *Next.js App Router Backend*, *AI Orchestrator*, serta *Database & Asset CDN*.

---

## 1. Diagram Arsitektur

```text
+-----------------------------------+       +----------------------------------------+
|     Client (Browser / Next.js)    |       |     Next.js App Router Backend         |
|-----------------------------------|       |----------------------------------------|
| 3D Viewport (R3F / Three.js)      | <---> | API Routes (Zod Validation)            |
| - GLB + Draco + GSAP CameraRig    |       | - GET /api/modules/[slug]              |
|                                   |       | - POST /api/quiz/submit                |
| Game HUD & AI Chat UI             |       +----------------------------------------+
| - Tailwind CSS + Zustand Store    |                        |
|                                   |                        v
| Audio Engine (Howler.js)          |       +----------------------------------------+
+-----------------------------------+       | AI Orchestrator (Vercel AI SDK)        |
                                            | - POST /api/ai/explain (SSE Stream)    |
                                            | - Prompt Guardrail (SMP / SMA)         |
                                            +----------------------------------------+
                                               |                  |
                                               v                  v
                                    +----------------+   +--------------------+
                                    | Upstash Redis  |   | PostgreSQL/Prisma  |
                                    | Cache Penjelasan|  | Users, Hotspots,   |
                                    | Organ          |   | Quiz, Progress     |
                                    +----------------+   +--------------------+
                                                                  |
                                    +--------------------+        |
                                    | CDN (R2 / Blob)    | <------+
                                    | .GLB, HDRI, Audio  |
                                    +--------------------+
```

---

## 2. Pemisahan Tanggung Jawab Layer

### A. Client Layer (`src/components/`, `src/stores/`, `src/lib/audio/`)
1. **3D Viewport (`src/components/canvas/`):**
   - Menggunakan **React Three Fiber (R3F)** dan `@react-three/drei` untuk merender model organ `.glb` terkompresi Draco.
   - **Raycasting & Highlight:** Event klik pada mesh memetakan `object.name` (contoh: `mesh_heart_left_ventricle`) ke `selectedMesh` di Zustand, lalu memicu *emissive highlight*.
   - **GSAP CameraRig:** Ketika user memilih organ (dari klik 3D maupun tombol *shortcut* sidebar), `CameraRig` menginterpolasi posisi kamera dan target `OrbitControls` secara halus berdasarkan `cameraPosJson`.
   - **Explode View:** Nilai `explodeFactor` (`0` hingga `1`) menggeser sub-mesh sepanjang vektor radial dari titik pusat organ agar siswa memahami hubungan spasial antar-struktur.
2. **State Management (`src/stores/useGameStore.ts`):**
   - Menggunakan **Zustand** agar pembaruan state HUD, chat AI streaming, atau timer/skor kuis **tidak memicu re-render** pohon komponen 3D di dalam `<Canvas>` yang tidak berlangganan state tersebut.
   - Menyimpan `selectedMesh`, `educationLevel` (`SMP` | `SMA`), `explodeFactor`, `gameMode` (`EXPLORE` | `QUIZ`), `score`, `xp`, dan jawaban kuis sementara.
3. **Audio Engine (`src/lib/audio/soundManager.ts`):**
   - Wrapper **Howler.js** dengan inisialisasi *lazy* di sisi client (aman terhadap SSR Next.js).
   - Memutar *ambient* detak jantung, SFX klik struktur (`ui_select_soft`), serta *feedback* jawaban benar/salah.

### B. Backend Layer (`src/app/api/`, `src/lib/`)
1. **API Routes & Validasi Zod:**
   - Seluruh endpoint memvalidasi input menggunakan **Zod** dan mengembalikan pesan error yang ramah dalam Bahasa Indonesia.
   - `GET /api/modules/[slug]` memastikan `targetMeshName` (kunci jawaban) **tidak pernah dikirim** ke client saat mode eksplorasi/kuis berlangsung.
2. **AI Orchestrator (`src/app/api/ai/explain/route.ts` & `src/lib/ai/prompts.ts`):**
   - Menggunakan **Vercel AI SDK** (`streamText`) dengan provider Google Gemini (`@ai-sdk/google`).
   - Mengirimkan respons melalui **Server-Sent Events (SSE)** untuk menjaga latensi *time-to-first-token* di bawah 3 detik.
   - **Redis Cache Strategy:** Penjelasan standar awal (ketika user mengklik organ tanpa pertanyaan kustom atau dengan *prompt* standar) di-cache di **Upstash Redis** dengan kunci `ai:explain:{meshName}:{level}` guna mencapai target efisiensi **≥ 60% cache hit**.
3. **Database & CDN:**
   - **PostgreSQL + Prisma** menyimpan entitas kurikulum (`AnatomyModule`, `OrganHotspot`, `QuizQuestion`) dan progres belajar (`User`, `UserProgress`).
   - **Cloudflare R2 / Vercel Blob** menyimpan aset biner (`.glb`, `.hdr` 1K, `.mp3`) agar tidak membebani ukuran bundle deployment Next.js.

---

## 3. Penanganan Edge Cases Wajib

1. **`webglcontextlost` & WebGL Tidak Didukung (AC-04):**
   - Sebelum merender `<Canvas>`, aplikasi memeriksa dukungan konteks WebGL browser. Jika tidak didukung, aplikasi menampilkan pesan fallback ramah berbahasa Indonesia serta ringkasan teks organ.
   - Listener `webglcontextlost` dipasang pada elemen `<canvas>`. Jika terjadi kehilangan konteks GPU (misal tab terlalu lama di *background* atau memori GPU penuh di perangkat seluler), aplikasi menampilkan tombol **"Muat Ulang Scene 3D"** yang me-remount canvas **tanpa menghapus progress kuis atau skor di Zustand**.
2. **AI Off-Topic & Anti-Hallucination Guardrail (AC-02):**
   - Backend selalu memverifikasi `meshName` terhadap *ground-truth metadata* (`organ_hotspots`) sebelum memanggil LLM. Nama mesh yang tidak terdaftar ditolak dengan HTTP `404`.
   - *System prompt* menyuntikkan fakta terverifikasi (`nameId`, `nameLatin`, `summarySmp`/`summarySma`) sebagai sumber kebenaran utama, melarang AI mengarang nama anatomi baru, dan menginstruksikan AI menolak pertanyaan di luar topik anatomi/kedokteran dasar serta mengingatkan batas edukasi (bukan diagnosis medis).
3. **Ketidakakuratan Klik di Mobile (Layar Kecil):**
   - Selain raycasting langsung di canvas 3D, `InspectorPanel` menyediakan **daftar tombol *shortcut* anatomi** per struktur organ sehingga siswa di layar ponsel tetap dapat memilih bagian kecil (seperti katup/pembuluh tertentu) tanpa frustrasi.
   - Geometri collider/bounding-box pada mesh kecil dapat diberi *padding* raycast bila diperlukan pada model `.glb` produksi.

---

## 4. Target Performa & KPI Teknis

| Parameter | Target MVP Phase 1 |
| :--- | :--- |
| **Frame Rate WebGL** | ≥ 30–60 FPS di laptop non-GPU standar & mobile modern |
| **Ukuran Aset `.glb`** | < 4 MB per modul (kompresi Draco + tekstur WebP) |
| **Polycount Budget** | Maksimal 50.000–80.000 triangles per modul organ |
| **Initial Load Aset 3D** | < 3 detik pada koneksi 4G standar (disertai *loading skeleton/progress bar*) |
| **Latensi Streaming AI** | < 3 detik dalam Bahasa Indonesia |
| **Efisiensi Token AI** | ≥ 60% Cache Hit di Redis |
