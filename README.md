# SAPA Digital (frontend)
React + Vite + Tailwind CSS v4. Efek 3D memakai CSS 3D transform, tanpa pustaka tambahan.

## Menjalankan
Butuh Node.js 20.19+ atau 22.12+.

    npm install
    npm run dev      # pengembangan
    npm run build    # hasil produksi di folder dist/

## Struktur
- src/App.jsx: state utama
- src/components: Intro, Navbar, Hero, Tracking, Catalog, Resources, ApplyModal, Tour, Chatbot
- src/data.js: data layanan, tahapan, template, FAQ
- src/services/assistant.js: logika chatbot
- src/index.css: warna tema dan animasi

## Yang masih simulasi
- Resi dan status disimpan di memori, hilang saat dimuat ulang.
- Berkas unggahan tidak dikirim; unduhan berupa .txt contoh.
- Chatbot memakai aturan kata kunci. Untuk AI, buat backend lalu isi VITE_CHAT_URL di file .env. Jangan taruh kunci API di frontend.
