import { useEffect, useLayoutEffect, useRef, useState } from "react";
const route = [
  [
    "korsel",
    "Putar map layanan",
    "Geser atau tekan panah, lalu ketuk map depan.",
  ],
  ["lacak", "Lacak berkas", "Ketik nomor resi, lalu tekan Lacak."],
  ["kartu", "Ajukan layanan", "Siapkan nama, instansi, dan surat pengantar."],
  ["unduh", "Ambil template", "Unduh surat dan formulir yang dibutuhkan."],
  ["chat", "Masih bingung?", "Tanya Asisten SAPA dengan bahasa sehari-hari."],
  ["tema", "Atur tampilan", "Ganti mode terang atau gelap di sini."],
];
export default function Tour({ onClose }) {
  const ref = useRef(null);
  const [step, setStep] = useState(0);
  const [box, setBox] = useState(null);
  const [key, title, text] = route[step];
  useEffect(() => {
    if (!ref.current.open) ref.current.showModal();
  }, []);
  useLayoutEffect(() => {
    const measure = () => {
      const el = document.querySelector(`[data-tour="${key}"]`);
      el.scrollIntoView({ block: "center", behavior: "instant" });
      setBox(el.getBoundingClientRect());
    };

    document.body.classList.add("tur-jalan");
    document.body.classList.toggle("tur-chat", key === "chat");
    measure();
    addEventListener("resize", measure);
    return () => {
      removeEventListener("resize", measure);
      document.body.classList.remove("tur-jalan", "tur-chat");
    };

    measure();
    addEventListener("resize", measure);
    return () => removeEventListener("resize", measure);
  }, [key]);
  const low = box && box.top + box.height / 2 > innerHeight / 2;
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-label="Tur panduan"
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-transparent backdrop:bg-transparent"
    >
      {box && (
        <div
          className="fixed rounded-2xl border-3 border-gold shadow-[0_0_0_200vmax_#1c1208b8] transition-all duration-300"
          style={{
            left: box.left - 6,
            top: box.top - 6,
            width: box.width + 12,
            height: box.height + 12,
          }}
        />
      )}
      <div
        className={`card fixed left-1/2 w-[min(23rem,calc(100vw-2rem))] -translate-x-1/2 border-2 border-olive ${low ? "top-4" : "bottom-4"}`}
      >
        <div className="mb-3 flex gap-1.5">
          {route.map((r, i) => (
            <i
              key={r[0]}
              className={`h-2.5 w-6 rounded ${i <= step ? "bg-olive" : "bg-line"}`}
            />
          ))}
        </div>
        <h3>{title}</h3>
        <p className="mb-3">{text}</p>
        {step > 0 && (
          <button
            className="btn btn-alt mr-2"
            onClick={() => setStep(step - 1)}
          >
            Kembali
          </button>
        )}
        <button
          className="btn mr-2"
          onClick={() =>
            step === route.length - 1 ? onClose() : setStep(step + 1)
          }
        >
          {step === route.length - 1 ? "Selesai" : "Lanjut"}
        </button>
        <button className="underline" onClick={onClose}>
          Lewati
        </button>
      </div>
    </dialog>
  );
}
