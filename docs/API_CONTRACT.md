# Kontrak API (API Contract) — AnatomiQuest 3D

Seluruh endpoint berada di bawah Next.js App Router (`/api/*`), menggunakan validasi **Zod**, dan mengembalikan pesan error yang aman serta informatif dalam **Bahasa Indonesia**.

---

## Format Error Standar

```json
{
  "error": "Pesan error singkat dalam Bahasa Indonesia.",
  "code": "VALIDATION_ERROR"
}
```

Status HTTP umum:
- `400 Bad Request` — Payload tidak valid menurut skema Zod.
- `404 Not Found` — Modul atau `meshName` tidak ditemukan pada data *ground-truth*.
- `429 Too Many Requests` — Melebihi batas permintaan (*rate limit*) AI Tutor.
- `500 Internal Server Error` — Kegagalan tak terduga di server.

---

## 1. `GET /api/modules/[slug]`

Mengambil metadata modul anatomi, URL file `.glb`, daftar `organ_hotspots`, dan daftar soal kuis **tanpa kunci jawaban (`targetMeshName`)**.

### Path Parameter
- `slug` (string, contoh: `"jantung"`, `"rangka"`)

### Response `200 OK` (`application/json`)

```json
{
  "module": {
    "id": "mod_heart_01",
    "slug": "jantung",
    "titleId": "Sistem Kardiovaskular: Jantung Manusia",
    "glbUrl": "/models/heart-placeholder.glb",
    "difficulty": "DASAR",
    "orderIndex": 1
  },
  "hotspots": [
    {
      "id": "hs_heart_lv",
      "meshName": "mesh_heart_left_ventricle",
      "nameId": "Ventrikel Kiri",
      "nameLatin": "Ventriculus sinister",
      "summarySmp": "Bilik jantung dengan dinding paling tebal yang memompa darah bersih ke seluruh tubuh.",
      "summarySma": "Ruang jantung berdinding miokardium paling tebal yang memompa darah teroksigenasi melalui katup aorta ke sirkulasi sistemik.",
      "cameraPosJson": {
        "position": [1.8, 0.3, 2.4],
        "target": [0.35, -0.3, 0.1]
      }
    }
  ],
  "questions": [
    {
      "id": "q_heart_01",
      "questionText": "Klik bagian jantung yang bertugas memompa darah kaya oksigen (O2) ke seluruh tubuh melalui aorta.",
      "type": "PIN_3D"
    }
  ]
}
```

> **Keamanan Kuis:** Properti `targetMeshName` dan `explanationId` sengaja **dihilangkan** dari response `GET /api/modules/[slug]` agar siswa tidak dapat melihat kunci jawaban melalui *Network Inspector*.

---

## 2. `POST /api/ai/explain`

Menghasilkan penjelasan adaptif Bahasa Indonesia (mode `SMP` atau `SMA`) untuk bagian organ tertentu menggunakan **Server-Sent Events (SSE)** melalui Vercel AI SDK + Gemini, dengan pengecekan cache Redis terlebih dahulu.

### Request Body (`application/json`)

```json
{
  "meshName": "mesh_heart_left_ventricle",
  "level": "SMA",
  "question": "Mengapa dinding ventrikel kiri lebih tebal daripada ventrikel kanan?",
  "history": [
    {
      "role": "user",
      "content": "Jelaskan fungsi ventrikel kiri."
    },
    {
      "role": "assistant",
      "content": "Ventrikel kiri memompa darah kaya oksigen ke seluruh tubuh..."
    }
  ]
}
```

### Aturan Validasi (Zod)
- `meshName`: string non-kosong; **wajib terdaftar** di *ground-truth* `organ_hotspots` (anti-halusinasi).
- `level`: enum `"SMP" | "SMA"`.
- `question` (opsional): string maksimal 500 karakter.
- `history` (opsional): array objek `{ role: "user" | "assistant", content: string }`, maksimal 10 pesan terakhir.

### Strategi Cache Redis
- Jika `question` kosong dan `history` kosong (permintaan penjelasan awal saat user mengklik organ), server memeriksa kunci Redis:
  `ai:explain:{meshName}:{level}`
- Jika *cache hit*, server melakukan streaming isi cache secara instan dalam format SSE tanpa memanggil LLM.
- Jika *cache miss*, server memanggil Gemini dengan *system prompt* terverifikasi dan menyimpan hasilnya ke Redis (TTL 7 hari).

### Response `200 OK` (`text/event-stream; charset=utf-8`)
Stream SSE menggunakan event `data:` dengan payload JSON per *chunk*:

```text
data: {"delta":"Ventrikel kiri (*Ventriculus sinister*) "}

data: {"delta":"merupakan bilik jantung dengan dinding otot paling tebal..."}

data: {"done":true,"cached":false}
```

Header respons wajib:
- `Content-Type: text/event-stream; charset=utf-8`
- `Cache-Control: no-cache, no-transform`
- `Connection: keep-alive`

---

## 3. `POST /api/quiz/submit`

Memvalidasi jawaban kuis *Pin-the-Organ* 3D / kasus klinis dari siswa, menghitung skor akhir, XP yang diperoleh, *badge* penguasaan, serta memberikan umpan balik per soal dalam Bahasa Indonesia.

### Request Body (`application/json`)

```json
{
  "moduleId": "mod_heart_01",
  "answers": [
    {
      "qId": "q_heart_01",
      "selectedMesh": "mesh_heart_left_ventricle"
    },
    {
      "qId": "q_heart_02",
      "selectedMesh": "mesh_heart_aorta"
    }
  ]
}
```

### Aturan Validasi (Zod)
- `moduleId`: string non-kosong.
- `answers`: array minimal 1 item `{ qId: string, selectedMesh: string }`.

### Response `200 OK` (`application/json`)

```json
{
  "score": 100,
  "correctCount": 2,
  "totalQuestions": 2,
  "xpEarned": 150,
  "badgeUnlocked": "Penjelajah Kardiovaskular",
  "feedback": [
    {
      "qId": "q_heart_01",
      "isCorrect": true,
      "selectedMesh": "mesh_heart_left_ventricle",
      "correctMesh": "mesh_heart_left_ventricle",
      "explanation": "Tepat! Ventrikel kiri memiliki dinding miokardium paling tebal untuk menghasilkan tekanan tinggi guna memompa darah ke seluruh tubuh."
    }
  ]
}
```

> `badgeUnlocked` bernilai `string` jika `score >= 80` (memenuhi target *Learning Mastery* ≥ 80% pada blueprint), atau `null` jika di bawah ambang kelulusan.
