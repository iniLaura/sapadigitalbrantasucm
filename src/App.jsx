import { useRef, useState } from "react";
import Intro from "./components/Intro";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Tracking from "./components/Tracking";
import Catalog from "./components/Catalog";
import Resources from "./components/Resources";
import ApplyModal from "./components/ApplyModal";
import Tour from "./components/Tour";
import Chatbot from "./components/Chatbot";

export default function App() {
  const [requests, setRequests] = useState({
    "LADS-2026-0891": 3,
    "LADS-2026-0412": 4,
  });
  const [service, setService] = useState(null);
  const [query, setQuery] = useState("");
  const [result, setResult] = useState("");
  const [phase, setPhase] = useState("intro"); // intro → invite → idle | tour
  const counter = useRef(900);

  const submit = () => {
    const id = `LADS-2026-0${++counter.current}`;
    setRequests((r) => ({ ...r, [id]: 1 }));
    return id;
  };
  const track = (id) => {
    const clean = id.trim().toUpperCase();
    setQuery(clean);
    setResult(clean);
    document.getElementById("lacak").scrollIntoView();
  };

  return (
    <>
      {phase === "intro" && <Intro onDone={() => setPhase("invite")} />}
      <Navbar onHelp={() => setPhase("tour")} />
      <Hero onApply={setService} />
      <main className="mx-auto max-w-6xl px-5">
        <Tracking {...{ requests, query, setQuery, result }} onTrack={track} />
        <Catalog onApply={setService} />
        <Resources />
      </main>
      <footer className="mx-auto max-w-6xl border-t border-line px-5 pt-8 pb-24 text-soft">
        SAPA Digital. Data dan dokumen di situs ini hanya contoh.
      </footer>
      {service !== null && (
        <ApplyModal
          initial={service}
          onSubmit={submit}
          onTrack={(id) => {
            setService(null);
            track(id);
          }}
          onClose={() => setService(null)}
        />
      )}
      {phase === "invite" && (
        <div className="card drop fixed inset-x-0 top-3 z-30 mx-auto w-[min(23rem,calc(100vw-2rem))] shadow-2xl">
          <b>Baru pertama ke sini?</b>
          <p className="my-2">Saya antar keliling, hanya 6 perhentian.</p>
          <button className="btn mr-2" onClick={() => setPhase("tour")}>
            Ayo keliling
          </button>
          <button className="btn btn-alt" onClick={() => setPhase("idle")}>
            Nanti saja
          </button>
        </div>
      )}
      {phase === "tour" && <Tour onClose={() => setPhase("idle")} />}
      <Chatbot requests={requests} />
    </>
  );
}
