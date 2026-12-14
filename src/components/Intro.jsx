import { useEffect, useRef } from 'react'
import { greeting } from '../data'
export default function Intro({ onDone }) {
  const done = useRef(onDone)
  useEffect(() => { const t = setTimeout(() => done.current(), 3600); return () => clearTimeout(t) }, [])
  return (
    <div className="fixed inset-0 z-50 grid place-content-center justify-items-center gap-6 bg-linear-135 from-[#2b1d0e] to-soga text-center text-[#fbefd6]">
      <div className="relative h-36 w-52 [perspective:800px]" aria-hidden="true">
        <i className="absolute inset-0 rounded-2xl bg-soga shadow-2xl" />
        <i className="map-paper absolute inset-x-4 inset-y-3 bg-[repeating-linear-gradient(#fffaf0_0_14px,#c3a374_14px_16px)]" />
        <i className="map-cover absolute inset-0 rounded-2xl bg-linear-160 from-gold to-olive" />
      </div>
      <div><h2 className="text-4xl">SAPA Digital</h2><p>{greeting()}! Arsip Anda, dekat dan mudah.</p></div>
      <button autoFocus className="rounded-full border-2 border-gold px-5 py-2" onClick={onDone}>Lewati</button>
    </div>
  )
}
