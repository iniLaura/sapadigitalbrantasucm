export const services = [
  ['Permohonan Salinan Arsip Sejarah', 'Akses publik', 'Minta salinan foto, naskah, atau dokumen bersejarah.', 2],
  ['Izin Penelitian dan Riset Arsip', 'Akademik & pers', 'Izin membaca dan mengutip arsip untuk riset atau liputan.', 3],
  ['Konsultasi Restorasi dan Ahli Media Dokumen', 'Konservasi', 'Selamatkan dokumen yang rusak, pudar, atau perlu dialihmediakan.', 5],
  ['Peminjaman Ruang Pameran dan Aula Arsip', 'Fasilitas publik', 'Pesan ruang untuk pameran, diskusi, atau acara komunitas.', 2],
  ['Validasi & Autentikasi Arsip', 'Legalitas', 'Pastikan keaslian arsip untuk keperluan resmi.', 1],
].map(([title, category, text, days]) => ({ title, category, text, days }))

export const stages = [
  ['Diajukan', 'Berkas permohonan diterima sistem.'],
  ['Diverifikasi', 'Kelengkapan syarat diperiksa arsiparis.'],
  ['Ditandatangani / Alih Media', 'Proses digitalisasi dan Tanda Tangan Elektronik (TTE).'],
  ['Selesai', 'Dokumen digital siap diunduh atau jadwal terkonfirmasi.'],
]
export const files = [['Template Surat Permohonan Riset', 'DOCX', '48 KB'], ['Formulir Hak Cipta Arsip', 'PDF', '120 KB'], ['SOP Peminjaman Ruang Pameran', 'PDF', '310 KB']]
export const faqs = [
  ['Apa saja syarat pengajuan?', 'Nama pemohon, asal instansi (tulis “Perorangan” bila pribadi), dan surat pengantar berformat PDF, DOCX, atau foto yang jelas.'],
  ['Berapa biaya layanannya?', 'Tarif belum ditetapkan pada prototipe ini. Rincian biaya akan ditampilkan di sini sesuai ketentuan instansi.'],
  ['Apakah Tanda Tangan Elektronik (TTE) sah?', 'TTE diakui dalam UU ITE selama memenuhi syaratnya. TTE tersertifikasi dari penyelenggara resmi memberi kekuatan pembuktian paling kuat.'],
]
export const greeting = (h = new Date().getHours()) => 'Selamat ' + (h >= 4 && h < 11 ? 'pagi' : h >= 11 && h < 15 ? 'siang' : h >= 15 && h < 18 ? 'sore' : 'malam')
export const download = (name) => {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob(['Berkas contoh SAPA Digital.']))
  a.download = `${name} (contoh).txt`
  a.click()
}
export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches
