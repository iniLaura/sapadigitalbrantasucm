import { files, faqs, download } from '../data'
export default function Resources() {
  return (
    <section id="bantuan" className="py-11">
      <h2>Unduh template dan panduan</h2>
      <div data-tour="unduh" className="my-5 grid gap-4 md:grid-cols-3">
        {files.map(([name, type, size]) => (
          <div key={name} className="card flex flex-col items-start gap-3">
            <span className="flex-1"><b>{name}</b><br />{type}, {size}</span>
            <button className="btn btn-alt" onClick={() => download(name)}>Unduh contoh</button>
          </div>
        ))}
      </div>
      <h2 className="mt-10">Pertanyaan yang sering diajukan</h2>
      {faqs.map(([q, a]) => (
        <details key={q} name="faq" className="my-2 rounded-2xl border border-line bg-surface px-5 py-4 open:border-olive">
          <summary className="cursor-pointer font-bold">{q}</summary><p className="mt-2">{a}</p>
        </details>
      ))}
    </section>
  )
}
