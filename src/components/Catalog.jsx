import { services, calm } from '../data'
const tilt = (e) => {
  if (e.pointerType !== 'mouse' || calm()) return
  const r = e.currentTarget.getBoundingClientRect()
  const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5
  e.currentTarget.style.transform = `perspective(800px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg)`
}
export default function Catalog({ onApply }) {
  return (
    <section id="layanan" className="py-11">
      <h2>Layanan kami</h2><p>Tekan “Ajukan” pada layanan yang Anda butuhkan.</p>
      <div className="mt-6 grid gap-5 md:grid-cols-6">
        {services.map((s, i) => (
          <article key={s.title} data-tour={i === 0 ? 'kartu' : undefined} onPointerMove={tilt} onPointerLeave={(e) => (e.currentTarget.style.transform = '')}
            className={`card flex flex-col items-start border-t-6 border-t-olive transition-transform [transform-style:preserve-3d] ${i < 2 ? 'md:col-span-3' : 'md:col-span-2'}`}>
            <span className="mb-4 rounded-full bg-sand/25 px-3 py-0.5 text-sm font-bold">{s.category}</span>
            <h3 className="[transform:translateZ(28px)]">{s.title}</h3>
            <p className="mb-3 flex-1 text-soft">{s.text}</p>
            <small className="mb-3 font-bold text-done">Estimasi selesai {s.days} hari kerja</small>
            <button className="btn" onClick={() => onApply(i)}>Ajukan</button>
          </article>
        ))}
      </div>
    </section>
  )
}
