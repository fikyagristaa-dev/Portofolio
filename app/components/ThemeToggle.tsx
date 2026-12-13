"use client";

import { useEffect, useState } from "react";

type Mode = "light" | "dark";

export default function ThemeToggle() {
  const [mode, setMode] = useState<Mode>("light");

  useEffect(() => {
    const saved = document.documentElement.dataset.theme;
    if (saved === "dark" || saved === "light") setMode(saved);
  }, []);

  function apply(next: Mode) {
    setMode(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* penyimpanan diblokir, tema tetap berlaku untuk sesi ini */
    }
  }

  return (
    <button
      type="button"
      className="toggle"
      aria-label={
        mode === "dark" ? "Ganti ke tema terang" : "Ganti ke tema gelap"
      }
      aria-live="polite"
      onClick={() => apply(mode === "dark" ? "light" : "dark")}
    >
      {mode === "dark" ? "Terang" : "Gelap"}
    </button>
  );
}
