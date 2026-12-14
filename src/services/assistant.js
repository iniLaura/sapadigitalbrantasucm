import { stages } from '../data'
const rules = [
  [/rusak|sobek|pudar|restorasi/, 'Pilih Konsultasi Restorasi dan Ahli Media Dokumen (5 hari kerja).'],
  [/riset|penelitian|pers|skripsi/, 'Pilih Izin Penelitian dan Riset Arsip (3 hari kerja).'],
  [/ruang|aula|pameran/, 'Pilih Peminjaman Ruang Pameran dan Aula Arsip (2 hari kerja).'],
  [/asli|validasi|autentik|legal/, 'Pilih Validasi & Autentikasi Arsip (1 hari kerja).'],
  [/salinan|sejarah/, 'Pilih Permohonan Salinan Arsip Sejarah (2 hari kerja).'],
  [/syarat|ajukan|daftar/, 'Siapkan nama, asal instansi, dan surat pengantar, lalu tekan Ajukan.'],
  [/biaya|tarif|bayar/, 'Tarif belum ditetapkan.'],
  [/tte|tanda tangan/, 'TTE diakui dalam UU ITE selama memenuhi syaratnya.'],
]
function local(q, requests) {
  const id = q.toUpperCase().match(/LADS-\d{4}-\d{4}/)?.[0]
  if (id) return requests[id] ? `${id} ada di tahap ${requests[id]} dari 4: ${stages[requests[id] - 1][0]}.` : 'Nomor resi belum ditemukan.'
  return rules.find(([r]) => r.test(q.toLowerCase()))?.[1] ?? 'Saya belum paham. Coba tanya soal syarat, biaya, TTE, layanan, atau tulis nomor resi.'
}
/** Set VITE_CHAT_URL ke backend AI Anda: menerima {message}, membalas {reply}. */
export async function ask(message, requests) {
  const url = import.meta.env.VITE_CHAT_URL
  if (url && !/LADS-/i.test(message)) {
    try {
      const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message }) })
      const { reply } = await res.json()
      if (reply) return reply
    } catch { /* pakai jawaban lokal */ }
  }
  return local(message, requests)
}
