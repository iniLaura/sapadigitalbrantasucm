import { useEffect, useRef, useState } from "react";
import { ask } from "../services/assistant";
const tips = ["Syarat pengajuan", "Cek LADS-2026-0891", "Dokumen saya rusak"];
export default function Chatbot({ requests }) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Halo, saya Asisten SAPA. Mau mengurus apa hari ini?" },
  ]);
  const end = useRef(null);
  useEffect(() => {
    end.current?.scrollIntoView({ block: "nearest" });
  }, [messages, open]);
  const send = async (q) => {
    if (!q.trim() || busy) return;
    setBusy(true);
    setText("");
    setMessages((m) => [...m, { text: q, me: true }]);
    const reply = await ask(q, requests);
    setMessages((m) => [...m, { text: reply }]);
    setBusy(false);
  };
  return (
    <>
      {open && (
        <aside
          aria-label="Asisten SAPA"
          className="pop fixed right-4 bottom-20 z-20 flex h-[min(32rem,calc(100vh-7rem))] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-line bg-surface shadow-2xl"
        >
          <div className="bg-soga px-5 py-3 text-white">
            <b>Asisten SAPA</b>
          </div>
          <div className="flex-1 overflow-y-auto p-4" aria-live="polite">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`mb-2 rounded-2xl px-4 py-2 ${m.me ? "ml-8 bg-primary text-onprimary" : "mr-8 bg-bg"}`}
              >
                {m.text}
              </div>
            ))}
            <div ref={end} />
          </div>
          <div className="flex gap-2 overflow-x-auto px-4 pb-2">
            {tips.map((t) => (
              <button
                key={t}
                className="shrink-0 rounded-full border border-primary px-3 text-sm"
                onClick={() => send(t)}
              >
                {t}
              </button>
            ))}
          </div>
          <form
            className="flex gap-2 border-t border-line p-3"
            onSubmit={(e) => {
              e.preventDefault();
              send(text);
            }}
          >
            <input
              className="field min-w-0"
              aria-label="Pertanyaan Anda"
              placeholder="Tulis pertanyaan"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <button className="btn">Kirim</button>
          </form>
        </aside>
      )}
      <button
        data-tour="chat"
        aria-expanded={open}
        className="fixed right-4 bottom-4 z-20 rounded-full bg-gold px-5 py-3 font-bold text-[#2b1d0e] shadow-xl"
        onClick={() => setOpen(!open)}
      >
        {open ? "Tutup" : "Tanya SAPA"}
      </button>
    </>
  );
}
