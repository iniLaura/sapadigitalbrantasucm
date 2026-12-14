import { useEffect, useRef, useState } from "react";
import { services, greeting, calm } from "../data";
export default function Hero({ onApply }) {
  const [step, setStep] = useState(0);
  const [auto, setAuto] = useState(() => !calm());
  const start = useRef(null);
  const dragged = useRef(false);
  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => setStep((s) => s + 1), 3500);
    return () => clearInterval(t);
  }, [auto]);
  const front = ((step % 5) + 5) % 5;
  const turn = (n) => {
    setAuto(false);
    setStep((s) => s + n);
  };
  const release = (e) => {
    const d = e.clientX - (start.current ?? e.clientX);
    if (Math.abs(d) > 30) {
      dragged.current = true;
      turn(d < 0 ? 1 : -1);
    }
    start.current = null;
  };
  return (
    <section
      id="beranda"
      className="hero-bg relative isolate overflow-hidden text-white"
    >
      <i className="paper top-[8%] left-[44%] -rotate-12" />
      <i className="paper right-[2%] bottom-[6%] rotate-12" />
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 pt-16 pb-28 md:grid-cols-[1.1fr_1fr]">
        <div>
          <h1 className="mb-4 text-4xl md:text-5xl">
            {greeting()}. Arsip apa yang bisa kami bantu carikan?
          </h1>
          <p className="mb-6 max-w-lg text-lg text-[#fbefd6]">
            Cukup tiga langkah: pilih layanan, isi formulir, lalu simpan nomor
            resi Anda.
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href="#layanan"
              className="btn border-gold bg-gold text-[#2b1d0e]"
            >
              Pilih layanan
            </a>
            <a
              href="#lacak"
              className="btn border-white/60 bg-transparent text-white"
            >
              Cek permohonan saya
            </a>
          </div>

          <a
            href="#layanan"
            className="btn mr-3 border-gold bg-gold text-[#2b1d0e]"
          >
            Pilih layanan
          </a>
          <a
            href="#lacak"
            className="btn border-white/60 bg-transparent text-white"
          >
            Cek permohonan saya
          </a>
        </div>
        <div data-tour="korsel" className="min-w-0 text-center">
          <div
            className="h-76 touch-pan-y [perspective:1000px]"
            onPointerDown={(e) => {
              setAuto(false);
              dragged.current = false;
              start.current = e.clientX;
            }}
            onPointerUp={release}
            onPointerLeave={release}
          >
            <div
              className="relative mx-auto mt-8 h-60 w-48 transition-transform duration-700 [transform-style:preserve-3d]"
              style={{
                transform: `translateZ(-170px) rotateY(${-step * 72}deg)`,
              }}
            >
              {services.map((s, i) => (
                <button
                  key={s.title}
                  tabIndex={i === front ? 0 : -1}
                  className="face"
                  style={{
                    transform: `rotateY(${i * 72}deg) translateZ(170px)`,
                  }}
                  onClick={() => {
                    setAuto(false);
                    if (!dragged.current) onApply(i);
                  }}
                >
                  <b className="font-serif text-xl font-normal">{s.title}</b>
                  <small className="mt-2">
                    {s.days} hari kerja. Ketuk untuk ajukan.
                  </small>
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-center gap-4">
            <button
              className="size-11 rounded-full bg-gold text-2xl text-[#2b1d0e]"
              aria-label="Sebelumnya"
              onClick={() => turn(-1)}
            >
              ‹
            </button>
            <span>Geser atau tekan panah</span>
            <button
              className="size-11 rounded-full bg-gold text-2xl text-[#2b1d0e]"
              aria-label="Berikutnya"
              onClick={() => turn(1)}
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
