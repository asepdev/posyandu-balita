# Design System --- Sistem Posyandu Balita

**Dokumen:** Panduan Desain UI/UX & Design Tokens  
**Warna Utama:** Merah Marun (`#80162B`)  
**Target Platform:** Web (Next.js) & Mobile (React Native Expo)  
**Referensi Proyek:** `TASKPLAN.md`

---

## 1. Filosofi Desain

Sistem Posyandu Balita digunakan oleh **Admin**, **Petugas Kesehatan**, dan **Kader Posyandu** dalam lingkungan kerja yang beragam—mulai dari meja administrasi hingga kegiatan posyandu lapangan yang padat dan pencahayaan luar ruangan.

Prinsip desain yang diterapkan:
1. **Hangat & Terpercaya:** Merah marun memberi kesan berwibawa, peduli, dan kuat, dipadukan dengan latar belakang netral hangat agar nyaman dipandang dalam durasi lama.
2. **Jelas di Lapangan:** Kontras tinggi, ukuran font terbaca, dan area sentuh lebar (minimal `48×48dp` pada mobile) agar kader mudah mencatat pengukuran balita dengan cepat.
3. **Klinis & Bebas Ambiguitas:** Status kesehatan balita (pertumbuhan, gizi, imunisasi) tidak pernah hanya mengandalkan warna, melainkan selalu disertai ikon dan label teks eksplisit.
4. **Konsisten Lintas Platform:** Token warna, tipografi, radius, dan pola komponen seragam antara Web Next.js dan Mobile React Native Expo.

---

## 2. Sistem Warna (Color Palette)

### 2.1 Warna Utama --- Merah Marun (Primary)

Warna inti brand adalah **Maroon 800 (`#80162B`)** yang memiliki rasio kontras tinggi terhadap teks putih (~9.4:1, memenuhi WCAG AAA).

| Token | Hex | Penggunaan |
| :--- | :--- | :--- |
| `maroon-50` | `#FDF2F4` | Latar highlight halus, tint section, banner info brand |
| `maroon-100` | `#FCE7EB` | Latar item navigasi aktif, badge kategori, chip terpilih |
| `maroon-200` | `#F9D0D9` | Border aksen lembut, divider kartu terpilih |
| `maroon-300` | `#F4A9BA` | Fokus ring lembut, dekorasi ilustrasi |
| `maroon-400` | `#EC7693` | Aksen sekunder pada grafik |
| `maroon-500` | `#DF486F` | Fokus border input (dark mode), elemen interaktif sekunder |
| `maroon-600` | `#C72A54` | Tautan/link interaktif, ikon aksen terang |
| `maroon-700` | `#A41E43` | State hover tombol utama |
| `maroon-800` | `#80162B` | **Primary Utama** --- tombol utama, header, FAB, active tab |
| `maroon-900` | `#691527` | State pressed/active tombol, sidebar gelap (opsional) |
| `maroon-950` | `#3D0814` | Teks kontras tinggi di atas tint marun, bayangan bernuansa |

### 2.2 Warna Sekunder & Aksen (Secondary / Accent)

Untuk menyeimbangkan karakter merah marun yang tegas dengan nuansa kesehatan ibu & anak:

| Token | Hex | Penggunaan |
| :--- | :--- | :--- |
| `teal-600` | `#0F766E` | Aksen medis/kesehatan, seri grafik kedua, tombol sekunder khusus |
| `teal-100` | `#CCFBF1` | Latar badge layanan medis / imunisasi terjadwal |
| `gold-600` | `#B45309` | Aksen hangat untuk pencapaian/highlight jadwal |
| `gold-100` | `#FEF3C7` | Latar pengingat jadwal posyandu |

### 2.3 Warna Netral (Warm Neutrals)

Menggunakan abu-abu bernuansa hangat (*warm slate/stone*) agar selaras dengan merah marun dan tidak terkesan kaku.

| Token | Hex | Penggunaan |
| :--- | :--- | :--- |
| `surface-canvas` | `#FAF7F8` | Latar utama halaman (web & mobile) |
| `surface-card` | `#FFFFFF` | Latar kartu, tabel, modal, form |
| `surface-subtle` | `#F3ECEE` | Latar header tabel, input disabled, skeleton |
| `border-default` | `#E6DCDF` | Garis batas kartu, input, pemisah tabel |
| `border-strong` | `#CDBCC1` | Border input saat hover |
| `text-primary` | `#1F1316` | Teks utama, judul, nilai angka |
| `text-secondary` | `#5C474D` | Subjudul, label form, metadata |
| `text-muted` | `#8A747A` | Placeholder, keterangan waktu, helper text |

### 2.4 Warna Semantik (Status Kesehatan & Sistem)

> **Aturan Penting:** Karena warna utama adalah Merah Marun, warna **Error/Danger** menggunakan merah terang (*vermilion* `#DC2626`) dan wajib disertai ikon peringatan agar pengguna langsung membedakan antara tombol aksi utama dan pesan kesalahan/kondisi kritis.

| Status | Teks / Ikon | Latar Lembut | Border | Contoh Penggunaan |
| :--- | :--- | :--- | :--- | :--- |
| **Success** | `#15803D` | `#F0FDF4` | `#BBF7D0` | Gizi baik, pertumbuhan normal, imunisasi lengkap, verifikasi wajah berhasil |
| **Warning** | `#B45309` | `#FFFBEB` | `#FDE68A` | Risiko stunting, gizi kurang, jadwal imunisasi mendekati, koneksi lambat |
| **Danger** | `#DC2626` | `#FEF2F2` | `#FECACA` | Gizi buruk, validasi gagal, error API, verifikasi wajah gagal |
| **Info** | `#1D4ED8` | `#EFF6FF` | `#BFDBFE` | Jadwal posyandu, informasi rujukan, catatan kader |

---

## 3. Tipografi

### 3.1 Font Family
- **Web (Next.js):**
  - Heading & UI: `Plus Jakarta Sans`, sans-serif
  - Body & Tabel: `Inter`, sans-serif
  - Monospace (NIK, ID Balita, angka pengukuran): `JetBrains Mono`, monospace
- **Mobile (React Native Expo):**
  - Utama: `Plus Jakarta Sans` (via `expo-font`) dengan fallback sistem (`Roboto` / `SF Pro`)
  - Angka Statistik & Pengukuran: aktifkan `fontVariant: ['tabular-nums']` agar kolom angka sejajar rapi.

### 3.2 Skala Tipografi

| Gaya | Ukuran (Web / Mobile) | Line Height | Weight | Penggunaan |
| :--- | :--- | :--- | :--- | :--- |
| `Display / KPI` | `30px` / `28px` | `1.2` | `700` | Angka ringkasan dashboard |
| `H1` | `24px` / `22px` | `1.3` | `700` | Judul halaman |
| `H2` | `20px` / `18px` | `1.35` | `600` | Judul section / modal |
| `H3` | `16px` / `16px` | `1.4` | `600` | Judul kartu / nama balita |
| `Body` | `14px` / `15px` | `1.5` | `400` | Konten utama, isi tabel |
| `Label` | `13px` / `13px` | `1.4` | `500` | Label input, badge, tab |
| `Caption` | `12px` / `12px` | `1.4` | `400` | Helper text, timestamp, audit trail |

---

## 4. Spasi, Radius, dan Elevasi

### 4.1 Spasi (Basis 4px)
- `4px` (`xs`): jarak ikon dengan teks.
- `8px` (`sm`): jarak antar elemen rapat (label ke input).
- `12px` (`md`): padding internal item daftar.
- `16px` (`base`): padding kartu mobile, jarak antar field form.
- `24px` (`lg`): padding kartu web, jarak antar section.
- `32px` (`xl`): margin kontainer halaman web.

### 4.2 Border Radius
- `6px`: badge kecil, checkbox.
- `8px`: tombol, text input, dropdown.
- `12px`: kartu data, alert banner, tabel container.
- `16px`: modal dialog, bottom sheet mobile.
- `9999px`: pill status, avatar, chip filter.

### 4.3 Elevasi / Shadow
Gunakan bayangan lembut bernuansa marun gelap (`rgba(61, 8, 20, ...)`) agar terasa natural di atas canvas hangat:
- `shadow-sm`: `0 1px 2px rgba(61, 8, 20, 0.05)` (kartu & input)
- `shadow-md`: `0 4px 12px rgba(61, 8, 20, 0.08)` (dropdown, floating bar)
- `shadow-lg`: `0 12px 24px rgba(61, 8, 20, 0.12)` (modal, bottom sheet)

---

## 5. Komponen UI Inti

### 5.1 Tombol (Buttons)
- **Primary:** Background `#80162B`, teks `#FFFFFF`, hover `#A41E43`, active `#691527`. Digunakan untuk aksi utama (*Simpan Pengukuran*, *Tambah Balita*, *Verifikasi Wajah*).
- **Secondary (Outline):** Background `#FFFFFF`, border `1px solid #80162B`, teks `#80162B`, hover bg `#FDF2F4`.
- **Ghost / Subtle:** Background `#FCE7EB`, teks `#80162B`, hover `#F9D0D9` (aksi pendukung di toolbar/kartu).
- **Destructive:** Background `#DC2626`, teks `#FFFFFF` (hanya untuk hapus/cabut akses dengan modal konfirmasi).
- **Disabled:** Background `#F3ECEE`, teks `#8A747A`, tanpa elevasi.

### 5.2 Input & Form Pengukuran
- Tinggi minimum input: `42px` (web), `48px` (mobile).
- Border default `#E6DCDF`, focus border `#80162B` dengan focus ring `3px rgba(128, 22, 43, 0.18)`.
- Input numerik medis (berat badan `kg`, tinggi/panjang badan `cm`, lingkar kepala `cm`) wajib menampilkan **suffix satuan** di dalam field serta keterangan rentang validasi.

### 5.3 Kartu (Cards) & KPI Dashboard
- Background `#FFFFFF`, border `1px solid #E6DCDF`, radius `12px`.
- Kartu KPI menggunakan aksen garis atas atau ikon berlatar `#FCE7EB` dengan ikon `#80162B`.

### 5.4 Badge Status (Gizi, Imunisasi, Peran)
- Bentuk pill (`radius: 9999px`), padding `4px 10px`, selalu memuat **titik/ikon + teks**.
- Contoh:
  - `Gizi Baik` → latar `#F0FDF4`, teks `#15803D`.
  - `Perlu Pemantauan` → latar `#FFFBEB`, teks `#B45309`.
  - `Perlu Tindak Lanjut` → latar `#FEF2F2`, teks `#DC2626`.
  - `Kader` / `Admin` → latar `#FCE7EB`, teks `#80162B`.

### 5.5 Pola UI Face Recognition (Web & Mobile)
Mengikuti alur `MOD-02` pada `TASKPLAN.md`:
1. **Viewport Kamera:** Latar gelap `#1F1316` dengan panduan bingkai oval di tengah.
2. **State Indikator Bingkai:**
   - *Siap / Posisikan Wajah:* Garis putih putus-putus + teks panduan pencahayaan.
   - *Memindai:* Garis `#EC7693` / `#80162B` berdenyut halus + indikator progres.
   - *Berhasil:* Garis `#16A34A` + ikon centang.
   - *Gagal / Wajah Tidak Jelas:* Garis `#DC2626` + pesan spesifik (*"Pencahayaan kurang"*, *"Posisikan wajah di tengah"*).
3. **Fallback Wajib:** Tampilkan tombol sekunder yang jelas **"Masuk dengan Email & Kata Sandi"** di bawah area kamera agar kegagalan biometrik tidak menghambat petugas.

---

## 6. Tata Letak Lintas Platform

### 6.1 Aplikasi Web (Next.js)
- **Sidebar Kiri (260px, dapat diperkecil):** Latar `#FFFFFF` dengan border `#E6DCDF` (nyaman untuk penggunaan harian). Logo Posyandu di bagian atas dengan aksen `#80162B`. Menu aktif menggunakan latar `#FCE7EB`, teks & ikon `#80162B`, serta indikator bar kiri `3px #80162B`.
- **Top Bar (64px):** Breadcrumb, filter cepat posyandu, notifikasi, dan menu profil pengguna.
- **Area Konten:** Latar `#FAF7F8`, lebar maksimum tabel/form responsif, setiap halaman data memiliki header aksi + bar pencarian/filter + tabel dengan pagination.
- **Halaman Login Web:** Split layout — sisi kiri panel brand `#80162B` (gradien halus ke `#691527`) berisi identitas Posyandu Balita, sisi kanan form login + opsi Verifikasi Wajah.

### 6.2 Aplikasi Mobile (React Native Expo)
- **Header:** Latar `#80162B` dengan teks/ikon `#FFFFFF` pada halaman utama (Beranda) agar identitas aplikasi langsung terasa; halaman detail menggunakan header putih bersih dengan tombol kembali `#80162B`.
- **Bottom Tab Navigation (5 tab maks):**
  1. `Beranda` (ringkasan posyandu & jadwal)
  2. `Balita` (pencarian & daftar balita)
  3. `Catat` (tombol tengah menonjol `#80162B` untuk input cepat kunjungan/pengukuran)
  4. `Imunisasi` (riwayat & jadwal imunisasi)
  5. `Profil` (akun kader, status wajah, logout)
- **Penanganan Koneksi:** Tampilkan banner tipis warna `Warning` (`#FFFBEB` / `#B45309`) saat jaringan lambat atau gagal kirim dengan tombol **Coba Lagi** yang aman dari duplikasi pengiriman.

---

## 7. Aksesibilitas & Kualitas Visual

- **Kontras Minimum:** Semua teks utama memenuhi minimal **WCAG 2.1 AA (4.5:1)**.
  - `#80162B` di atas `#FFFFFF` = **9.4:1** (AAA).
  - `#1F1316` di atas `#FAF7F8` = **16.5:1** (AAA).
  - `#5C474D` di atas `#FFFFFF` = **8.3:1** (AAA).
- **Target Sentuh:** Minimal `44×44px` di web sentuh dan `48×48dp` di mobile.
- **State Lengkap:** Setiap layar wajib menangani 4 kondisi: `Loading` (skeleton `#F3ECEE`), `Empty` (ilustrasi ringan + tombol aksi), `Error` (banner merah terang + tombol muat ulang), dan `Success` (toast singkat).

---

## 8. Implementasi Design Tokens

### 8.1 Web --- CSS Variables (`apps/web/src/app/globals.css`)

```css
:root {
  /* Brand Maroon */
  --color-maroon-50: #fdf2f4;
  --color-maroon-100: #fce7eb;
  --color-maroon-200: #f9d0d9;
  --color-maroon-300: #f4a9ba;
  --color-maroon-400: #ec7693;
  --color-maroon-500: #df486f;
  --color-maroon-600: #c72a54;
  --color-maroon-700: #a41e43;
  --color-maroon-800: #80162b;
  --color-maroon-900: #691527;
  --color-maroon-950: #3d0814;

  /* Semantic Aliases */
  --color-primary: var(--color-maroon-800);
  --color-primary-hover: var(--color-maroon-700);
  --color-primary-active: var(--color-maroon-900);
  --color-primary-soft: var(--color-maroon-100);

  /* Surfaces & Text */
  --color-canvas: #faf7f8;
  --color-surface: #ffffff;
  --color-surface-subtle: #f3ecee;
  --color-border: #e6dcdf;
  --color-text-primary: #1f1316;
  --color-text-secondary: #5c474d;
  --color-text-muted: #8a747a;

  /* Status */
  --color-success: #15803d;
  --color-warning: #b45309;
  --color-danger: #dc2626;
  --color-info: #1d4ed8;
}
```

### 8.2 Mobile --- Theme Tokens (`apps/mobile/src/theme/colors.ts`)

```ts
export const colors = {
  maroon: {
    50: '#FDF2F4',
    100: '#FCE7EB',
    200: '#F9D0D9',
    300: '#F4A9BA',
    400: '#EC7693',
    500: '#DF486F',
    600: '#C72A54',
    700: '#A41E43',
    800: '#80162B',
    900: '#691527',
    950: '#3D0814',
  },
  primary: '#80162B',
  primaryHover: '#A41E43',
  primaryPressed: '#691527',
  primarySoft: '#FCE7EB',
  secondary: '#0F766E',

  canvas: '#FAF7F8',
  surface: '#FFFFFF',
  surfaceSubtle: '#F3ECEE',
  border: '#E6DCDF',

  text: {
    primary: '#1F1316',
    secondary: '#5C474D',
    muted: '#8A747A',
    onPrimary: '#FFFFFF',
  },

  status: {
    success: '#15803D',
    successBg: '#F0FDF4',
    warning: '#B45309',
    warningBg: '#FFFBEB',
    danger: '#DC2626',
    dangerBg: '#FEF2F2',
    info: '#1D4ED8',
    infoBg: '#EFF6FF',
  },
} as const;
```
