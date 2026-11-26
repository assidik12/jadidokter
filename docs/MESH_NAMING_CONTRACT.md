# Kontrak Penamaan Mesh 3D (Mesh Naming Contract)

Dokumen ini mengunci penamaan *mesh* pada file `.glb` (Blender) agar identik 100% dengan kolom `mesh_name` pada tabel `organ_hotspots` di PostgreSQL. Kesepakatan ini wajib dipatuhi oleh tim 3D Asset, Frontend R3F, dan Backend sebelum *coding* fitur integrasi dimulai.

---

## 1. Konvensi Penamaan Umum

- **Format wajib:** `mesh_<organ>_<substructure>`
- Gunakan huruf kecil seluruhnya (*lowercase*), pemisah garis bawah (`_`), tanpa spasi, dan tanpa karakter khusus.
- Nama **Object** dan nama **Mesh Data** di Blender sebaiknya disamakan, serta **tidak mengandung suffix otomatis** seperti `.001` atau spasi saat diekspor ke `.glb`.
- Setiap struktur yang dapat diklik siswa harus berdiri sebagai node mesh terpisah (bukan di-*join* menjadi satu mesh tunggal) agar *raycasting* R3F dan *Explode View* berjalan presisi.

---

## 2. Daftar Mesh Terkunci — Sprint 1: Modul Jantung (`slug: "jantung"`, 14 Struktur Lengkap)

Berikut **14 struktur anatomi jantung** yang mencakup 4 ruang jantung, 5 pembuluh darah utama, 4 katup jantung, dan septum interventrikularis:

### A. Ruang Jantung (4 Struktur)

| `mesh_name` (Kunci Raycasting & DB) | Singkatan | Nama Indonesia (`name_id`) | Nama Latin (`name_latin`) | Aliran Darah |
| :--- | :--- | :--- | :--- | :--- |
| `mesh_heart_right_atrium` | `AKa` | Atrium Kanan | *Atrium dextrum* | Kaya CO₂ (Biru) |
| `mesh_heart_left_atrium` | `AKi` | Atrium Kiri | *Atrium sinistrum* | Kaya O₂ (Merah) |
| `mesh_heart_right_ventricle` | `VKa` | Ventrikel Kanan | *Ventriculus dexter* | Kaya CO₂ (Biru) |
| `mesh_heart_left_ventricle` | `VKi` | Ventrikel Kiri | *Ventriculus sinister* | Kaya O₂ (Merah) |

### B. Pembuluh Darah Utama (5 Struktur)

| `mesh_name` (Kunci Raycasting & DB) | Singkatan | Nama Indonesia (`name_id`) | Nama Latin (`name_latin`) | Aliran Darah |
| :--- | :--- | :--- | :--- | :--- |
| `mesh_heart_aorta` | `Ao` | Aorta | *Aorta* | Kaya O₂ (Merah) |
| `mesh_heart_pulmonary_artery` | `AP` | Arteri Pulmonalis | *Truncus pulmonalis* | Kaya CO₂ (Biru) |
| `mesh_heart_superior_vena_cava` | `VCS` | Vena Kava Superior | *Vena cava superior* | Kaya CO₂ (Biru) |
| `mesh_heart_inferior_vena_cava` | `VCI` | Vena Kava Inferior | *Vena cava inferior* | Kaya CO₂ (Biru) |
| `mesh_heart_pulmonary_vein` | `VP` | Vena Pulmonalis | *Venae pulmonales* | Kaya O₂ (Merah) |

### C. Katup Jantung (4 Struktur)

| `mesh_name` (Kunci Raycasting & DB) | Singkatan | Nama Indonesia (`name_id`) | Nama Latin (`name_latin`) | Lokasi Anatomis |
| :--- | :--- | :--- | :--- | :--- |
| `mesh_heart_tricuspid_valve` | `KT` | Katup Trikuspid | *Valva tricuspidalis* | Antara Atrium Kanan & Ventrikel Kanan |
| `mesh_heart_pulmonary_valve` | `KP` | Katup Pulmonalis | *Valva trunci pulmonalis* | Antara Ventrikel Kanan & Arteri Pulmonalis |
| `mesh_heart_mitral_valve` | `KM` | Katup Mitral (Bikuspid) | *Valva mitralis* | Antara Atrium Kiri & Ventrikel Kiri |
| `mesh_heart_aortic_valve` | `KA` | Katup Aorta | *Valva aortae* | Antara Ventrikel Kiri & Aorta |

### D. Sekat Jantung (1 Struktur)

| `mesh_name` (Kunci Raycasting & DB) | Singkatan | Nama Indonesia (`name_id`) | Nama Latin (`name_latin`) | Peran Anatomis |
| :--- | :--- | :--- | :--- | :--- |
| `mesh_heart_septum` | `SP` | Septum Interventrikularis | *Septum interventriculare* | Sekat pemisah darah O₂ (kiri) dan CO₂ (kanan) |

---

## 3. Preview Kontrak Penamaan — Sprint 3: Modul Rangka (`slug: "rangka"`)

Untuk persiapan Sprint 3, modul Rangka/Tengkorak menggunakan prefiks `mesh_skeleton_`:
- `mesh_skeleton_cranium` — Tengkorak (*Cranium*)
- `mesh_skeleton_mandible` — Rahang Bawah (*Mandibula*)
- `mesh_skeleton_sternum` — Tulang Dada (*Sternum*)
- `mesh_skeleton_rib_cage` — Tulang Rusuk (*Costae*)
- `mesh_skeleton_clavicle` — Tulang Selangka (*Clavicula*)

---

## 4. Checklist Validasi Sebelum Export `.glb`

1. Pastikan seluruh **14 nama `mesh_heart_*`** di atas dapat ditemukan melalui `scene.getObjectByName(meshName)`.
2. Terapkan *Apply Transform* (`Ctrl+A` → *All Transforms*) di Blender sebelum ekspor agar rotasi dan skala awal konsisten.
3. Atur titik pivot (*Origin*) setiap sub-mesh atau pusat grup jantung di `(0, 0, 0)` agar `Explode View` (yang menyingkap katup dan septum bagian dalam) serta fokus kamera GSAP berjalan akurat.
