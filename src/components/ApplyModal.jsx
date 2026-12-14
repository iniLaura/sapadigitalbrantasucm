import { useEffect, useRef, useState } from 'react'
import { services } from '../data'
export default function ApplyModal({ initial, onSubmit, onTrack, onClose }) {
  const ref = useRef(null)
  const [form, setForm] = useState({ name: '', origin: '', service: initial, file: '' })
  const [id, setId] = useState('')
  const [copy, setCopy] = useState('')
  useEffect(() => { if (!ref.current.open) ref.current.showModal() }, [])
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })
  const copyId = async () => {
    try { await navigator.clipboard.writeText(id); setCopy('✓ Tersalin') }
    catch { setCopy('Tekan lama nomor untuk menyalin') }
  }
  const checks = [['Nama', form.name], ['Instansi', form.origin], ['Surat pengantar', form.file]]
  return (
    <dialog ref={ref} onClose={onClose} aria-label="Formulir pengajuan" className="pop w-[min(32rem,94vw)] rounded-3xl border-t-8 border-gold bg-surface p-8 backdrop:bg-black/70 backdrop:backdrop-blur">
      {!id ? (
        <form className="grid gap-3" onSubmit={(e) => { e.preventDefault(); setId(onSubmit(form)) }}>
          <h2>Ajukan layanan</h2>
          <ul className="flex flex-wrap gap-2 text-sm">
            {checks.map(([label, v]) => <li key={label} className={`rounded-full border-2 px-3 ${v.trim() ? 'border-done text-done' : 'border-dashed border-line'}`}>{v.trim() ? '✓' : '○'} {label}</li>)}
          </ul>
          <label className="font-bold">Nama Pemohon<input required className="field font-normal" value={form.name} onChange={set('name')} /></label>
          <label className="font-bold">Instansi / Asal<input required className="field font-normal" value={form.origin} onChange={set('origin')} /></label>
          <label className="font-bold">Jenis Layanan<select className="field font-normal" value={form.service} onChange={set('service')}>{services.map((s, i) => <option key={s.title} value={i}>{s.title}</option>)}</select></label>
          <label className="font-bold">Unggah Surat Pengantar<input required type="file" accept=".pdf,.docx,.jpg,.jpeg,.png" className="field font-normal" onChange={set('file')} /></label>
          <div className="flex gap-3"><button className="btn">Kirim Permohonan</button><button type="button" className="btn btn-alt" onClick={onClose}>Batal</button></div>
        </form>
      ) : (
        <>
          <h2>Permohonan terkirim</h2><p>Simpan nomor resi Anda:</p>
          <div className="my-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-dashed border-olive p-4">
            <h3 className="m-0 select-all">{id}</h3><button className="btn" onClick={copyId}>Salin resi</button>
          </div>
          <p role="status" className="mb-3">{copy}</p>
          <button className="btn btn-alt mr-3" onClick={() => onTrack(id)}>Lacak permohonan ini</button>
          <button className="btn btn-alt" onClick={onClose}>Tutup</button>
        </>
      )}
    </dialog>
  )
}
