import { stages, download } from '../data'
export default function Tracking({ requests, query, setQuery, result, onTrack }) {
  const stage = requests[result]
  return (
    <section id="lacak" data-tour="lacak" className="relative -mt-16 rounded-3xl bg-surface p-6 shadow-2xl">
      <h2>Sudah sampai mana berkas Anda?</h2>
      <form className="flex flex-wrap gap-3" onSubmit={(e) => { e.preventDefault(); onTrack(query) }}>
        <input className="field min-w-48 flex-1" aria-label="Nomor Resi Permohonan" placeholder="Contoh: LADS-2026-0891" value={query} onChange={(e) => setQuery(e.target.value)} />
        <button className="btn px-9">Lacak</button>
      </form>
      <div aria-live="polite" className="mt-4">
        {!result && <p>Coba ketik LADS-2026-0891.</p>}
        {result && !stage && <p className="font-bold text-clay">Nomor resi belum ditemukan. Periksa kembali, contohnya LADS-2026-0891.</p>}
        {stage && (
          <>
            <p><b>{result}</b>: tahap {stage} dari 4</p>
            <ol className="mt-4 grid gap-4 md:grid-cols-4">
              {stages.map(([name, text], i) => {
                const done = i + 1 < stage || stage === 4
                const now = !done && i + 1 === stage
                return (
                  <li key={name} className={`border-t-4 pt-3 ${done ? 'border-done' : now ? 'border-gold' : 'border-line text-soft'}`}>
                    <span className={`mb-2 grid size-10 place-items-center rounded-full font-bold ${now ? 'bg-gold text-[#2b1d0e]' : 'border-2 border-current'}`}>{done ? '✓' : i + 1}</span>
                    <b>{name}</b>{now && ' (sedang berjalan)'}<br />{text}
                  </li>
                )
              })}
            </ol>
            {stage === 4 && <button className="btn mt-4" onClick={() => download('Dokumen ' + result)}>Unduh dokumen</button>}
          </>
        )}
      </div>
    </section>
  )
}
