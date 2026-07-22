# Space Portfolio — Next.js + TypeScript + Tailwind + Framer Motion

Portofolio profesional bertema *space / future-tech*, dibangun dengan Next.js App
Router. Interaksi navigasi tidak berpindah halaman — memunculkan panel
glassmorphism di atas hero (fade + slide-up + blur).

---

## 1. Sitemap & Wireframe (Ringkasan)

Situs ini adalah **single-page experience**:

```
/  (Home)
 ├─ Hero (full-screen)              → starfield + foto + nav
 ├─ [Overlay Panel] About            → dibuka via nav "About"
 ├─ [Overlay Panel] Experience       → timeline karier
 ├─ [Overlay Panel] Skills           → grup skill + progress bar
 ├─ [Overlay Panel] Projects         → grid card → modal fullscreen
 ├─ [Overlay Panel] Certificates     → grid → modal blur preview
 └─ [Overlay Panel] Contact          → daftar kontak dengan ikon
```

Wireframe teks Hero:
```
┌───────────────────────────────┐
│        (starfield bg)         │
│      lokasi / status kecil    │
│                                │
│         [ FOTO SUBJEK ]       │
│           Nama Lengkap        │
│         role (typing effect)  │
│                                │
│   [ Home  About  Experience    │
│     Skills  Projects  ... ]    │  ← glass pill nav
│           scroll ↓             │
└───────────────────────────────┘
```

---

## 2. Struktur Folder

```
portfolio/
├── app/
│   ├── layout.tsx        # metadata SEO, font, JSON-LD
│   ├── page.tsx          # merangkai Hero + Navbar + semua panel
│   ├── globals.css       # design tokens & utilitas glass
│   ├── robots.ts         # robots.txt otomatis
│   └── sitemap.ts        # sitemap.xml otomatis
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx       # nav glass horizontal + indikator aktif
│   │   └── SectionPanel.tsx # wrapper animasi overlay panel
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Experience.tsx
│   │   ├── Skills.tsx
│   │   ├── Projects.tsx
│   │   ├── Certificates.tsx
│   │   └── Contact.tsx
│   └── ui/
│       ├── StarField.tsx    # partikel canvas ringan (parallax)
│       ├── ProgressBar.tsx
│       └── Modal.tsx
├── hooks/
│   └── usePanelController.ts # state panel aktif + lock scroll + Esc
├── lib/
│   ├── data.ts            # ← SEMUA KONTEN SITUS ADA DI SINI
│   └── types.ts
├── public/
│   ├── images/, projects/, certificates/  # placeholder siap ganti
│   └── resume.pdf         # TODO: tambahkan CV asli Anda
└── scripts/
    └── generate_placeholders.py  # generator asset placeholder (opsional)
```

---

## 3. Roadmap Implementasi (yang sudah dikerjakan)

1. ✅ Setup Next.js 14 App Router + TypeScript + Tailwind + design tokens
2. ✅ Hero full-screen dengan starfield canvas, foto subjek, typing effect
3. ✅ Nav glassmorphism dengan indikator aktif animasi (layoutId)
4. ✅ Sistem overlay panel (fade + slide-up + blur) untuk semua section
5. ✅ About, Experience (timeline), Skills (progress bar animasi)
6. ✅ Projects: card hover → modal fullscreen (deskripsi, stack, link, video)
7. ✅ Certificates: grid blur preview → modal
8. ✅ Contact: daftar ikon dengan hover animasi
9. ✅ SEO: metadata, Open Graph, JSON-LD Person schema, sitemap, robots
10. ✅ Aksesibilitas dasar: fokus keyboard terlihat, aria-label, Esc menutup modal, `prefers-reduced-motion` dihormati
11. ✅ Asset placeholder on-brand agar situs langsung bisa di-preview

### Yang perlu Anda lakukan sebelum publish
- [ ] Ganti `public/images/profile.png` dengan foto full-body / cutout asli (PNG transparan disarankan)
- [ ] Edit seluruh isi di `lib/data.ts` (nama, bio, pengalaman, skill, project, sertifikat, kontak)
- [ ] Ganti gambar di `public/projects/` dan `public/certificates/` dengan screenshot asli
- [ ] Tambahkan `public/resume.pdf`
- [ ] Update domain di `app/layout.tsx`, `app/sitemap.ts`, `app/robots.ts`
- [ ] Tambahkan `favicon.ico` di `public/`

---

## 4. Menjalankan Proyek

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

Build produksi:
```bash
npm run build
npm run start
```

Deploy tercepat: import repo ke [Vercel](https://vercel.com) (pembuat Next.js) — otomatis dapat edge caching & image optimization.

---

## 5. Tips Menjaga Skor Lighthouse ≥ 95

- Kompres foto profil & screenshot project (WebP/AVIF, next/image sudah otomatis mengoptimasi).
- Jangan tambahkan Three.js/GSAP jika tidak benar-benar perlu efek 3D — starfield canvas di sini sudah ringan (< 5kb JS tambahan) dan menghormati `prefers-reduced-motion`.
- Pastikan setiap gambar punya `alt` deskriptif (sudah diterapkan).
- Jalankan `npm run build` lalu audit dengan Chrome DevTools → Lighthouse sebelum deploy.

---

## 6. Menambahkan Three.js / GSAP (opsional, jika ingin efek 3D lebih kompleks)

```bash
npm install three gsap
```
Gunakan secara *lazy-loaded* (`next/dynamic`, `ssr:false`) khusus di komponen Hero agar tidak membebani bundle halaman lain.
