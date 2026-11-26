# Panduan Pipeline & Kurasi Aset 3D, Visual & Audio

Dokumen ini mengatur sumber aset legal (lisensi terbuka/bebas royalti), aturan atribusi, standar optimasi polycount, serta alur kompresi `.glb` sebelum diunggah ke CDN (Cloudflare R2 / Vercel Blob).

---

## 1. Sumber Aset 3D Anatomi (Format Wajib: `.glb` + Draco)

| Sumber / Platform | Lisensi | Kata Kunci / Cakupan | Catatan Teknis |
| :--- | :--- | :--- | :--- |
| **BodyParts3D** (`lifesciencedb.jp`) | CC-BY-SA 2.1 | Organ tubuh manusia akurat secara medis (Jantung, Paru, Rangka, Otak) | Format awal `.obj`; wajib *decimate* polycount di Blender & ekspor ke `.glb` |
| **NIH 3D** (`3d.nih.gov`) | Public Domain / CC-BY | `"Human Heart"`, `"Skull Anatomy"`, `"Lungs"` | Model terkurasi institusi kesehatan AS; periksa jumlah polygon sebelum masuk web |
| **Z-Anatomy** (`z-anatomy.com`) | Open Source (CC-BY-SA) | Atlas anatomi lengkap berbasis `.blend` dengan penamaan rapi | **Sangat direkomendasikan:** mudah dipisahkan per-organ untuk fitur *Explode View* |
| **Sketchfab** (Filter: Downloadable) | CC0 / CC-BY | `"human heart labeled"`, `"realistic brain anatomy"`, `"medical lab room"` | Wajib cantumkan atribusi kreator di halaman *Credits* aplikasi jika lisensi CC-BY |

---

## 2. Sumber Visual 2D, Pencahayaan HDRI & Audio

| Kategori | Platform Rekomendasi | Kebutuhan & Format Target |
| :--- | :--- | :--- |
| **Ilustrasi & Ikon Medis 2D** | Servier Medical Art (CC-BY), BioIcons, Health Icons (CC0) | Ikon modul organ, diagram pendamping AI Tutor, *Achievement Badge* (`.svg` / `.webp`) |
| **Pencahayaan 3D & Tekstur** | Poly Haven (CC0), AmbientCG (CC0) | File HDRI `.hdr` resolusi **1K** (misal: `studio_small_09`) untuk pencahayaan klinis realistis tanpa membebani GPU |
| **Sound Effects (SFX)** | Freesound.org (CC0), Pixabay SFX, Mixkit | Organ ambience (`heartbeat_lub_dub.mp3`), UI feedback (`ui_select_soft.mp3`), SFX benar/salah, *level up chime* |
| **Background Music (BGM)** | Pixabay Music | BGM fokus tenang (*ambient medical / soft lo-fi*) dengan tombol *mute* |

---

## 3. Aturan Lisensi & Atribusi

- Aset berlisensi **CC-BY** atau **CC-BY-SA** wajib dicantumkan nama pembuat, judul karya, sumber tautan, dan jenis lisensinya pada halaman *Credits / Atribusi* di aplikasi.
- Jangan menggunakan aset berlisensi **Non-Commercial (NC)** atau **NoDerivatives (ND)** karena optimasi *decimate*/kompresi dianggap turunan dan aplikasi harus siap menuju skala produksi.

---

## 4. Standar Wajib Pipeline Aset 3D

1. **Polycount Budget:** Maksimal **50.000–80.000 triangles** per modul organ agar stabil ≥ 30–60 FPS di laptop non-GPU maupun ponsel modern.
2. **Penamaan Mesh:** Setiap sub-struktur organ wajib mengikuti [Kontrak Penamaan Mesh 3D](MESH_NAMING_CONTRACT.md) (contoh: `mesh_heart_left_ventricle`).
3. **Ukuran File Target:** **< 4 MB** per file `.glb` (batas keras Acceptance Criteria AC-04 adalah < 5 MB/modul) agar muat dalam < 3 detik pada koneksi 4G standar.
4. **Kompresi Draco & Tekstur WebP:**
   Jalankan perintah berikut atau gunakan script otomasi `scripts/optimize-glb.sh`:

   ```bash
   npx @gltf-transform/cli optimize input.glb output.glb --compress draco --texture-compress webp
   ```

   Atau melalui script proyek:

   ```bash
   bash scripts/optimize-glb.sh assets/raw/heart.glb public/models/heart.glb
   ```
