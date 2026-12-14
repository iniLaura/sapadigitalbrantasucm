import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { calm } from "../data";

const links = [
  ["beranda", "Beranda"],
  ["layanan", "Layanan"],
  ["lacak", "Lacak"],
  ["bantuan", "Unduhan & FAQ"],
];

export default function Navbar({ onHelp }) {
  const [dark, setDark] = useState(
    () => matchMedia("(prefers-color-scheme: dark)").matches,
  );
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("beranda");

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);

  useEffect(() => {
    const mark = () => {
      const passed = links
        .map(([id]) => [
          document.getElementById(id).getBoundingClientRect().top,
          id,
        ])
        .filter(([top]) => top < innerHeight * 0.35)
        .sort((a, b) => b[0] - a[0]);
      setActive(passed[0]?.[1] ?? "beranda");
    };
    addEventListener("scroll", mark, { passive: true });
    return () => removeEventListener("scroll", mark);
  }, []);

  const toggle = () => {
    const change = () => flushSync(() => setDark((d) => !d));
    if (document.startViewTransition && !calm())
      document.startViewTransition(change);
    else change();
  };

  const item = "rounded-lg px-3 py-2 text-left font-bold hover:bg-sand/25";

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-bg/85 backdrop-blur-lg">
      <nav
        aria-label="Navigasi utama"
        className="relative flex flex-wrap items-center gap-2 px-4 py-3 sm:gap-3 sm:px-6 lg:pr-[clamp(6rem,8vw,10rem)] lg:pl-[clamp(3rem,8vw,10rem)]"
      >
        <b className="mr-auto flex items-center gap-2 font-serif text-xl font-normal sm:gap-3 sm:text-2xl">
          <i
            aria-hidden="true"
            className="size-7 rounded-md bg-linear-135 from-gold to-clay"
          />
          SAPA Digital
        </b>
        <button
          className="rounded-lg border border-line px-3 py-1.5 lg:hidden"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          Menu
        </button>
        <div
          className={`${open ? "flex" : "hidden"} order-3 w-full flex-col gap-1 lg:order-none lg:flex lg:w-auto lg:flex-row`}
        >
          {links.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setOpen(false)}
              aria-current={active === id ? "location" : undefined}
              className={`${item} ${active === id ? "underline decoration-olive decoration-3 underline-offset-8" : ""}`}
            >
              {label}
            </a>
          ))}
          <button
            data-tour="bantuan"
            className={item}
            onClick={() => {
              setOpen(false);
              onHelp();
            }}
          >
            Bantuan
          </button>
        </div>
        <button
          data-tour="tema"
          onClick={toggle}
          aria-label={dark ? "Ganti ke mode terang" : "Ganti ke mode gelap"}
          className="grid size-11 place-items-center rounded-full border border-line text-xl lg:absolute lg:right-6"
        >
          {dark ? "☀︎" : "☾"}
        </button>
      </nav>
    </header>
  );
}
