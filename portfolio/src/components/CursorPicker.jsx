import { useEffect, useState } from "react";
import { MousePointer2 } from "lucide-react";

const options = ["Comet", "Rocket", "System"];

export default function CursorPicker() {
  const [open, setOpen] = useState(false);
  const [cursor, setCursor] = useState(() => {
    try { const saved = localStorage.getItem("portfolio-cursor"); return options.includes(saved) ? saved : "Comet"; } catch { return "Comet"; }
  });
  useEffect(() => {
    document.documentElement.dataset.cursor = cursor.toLowerCase();
    try { localStorage.setItem("portfolio-cursor", cursor); } catch { /* Preference remains available for this session. */ }
    return () => { delete document.documentElement.dataset.cursor; };
  }, [cursor]);
  return (
    <div className="cursor-picker fixed bottom-6 left-4 z-40 text-sm">
      {open && <div id="cursor-options" className="mb-2 flex gap-2 rounded-2xl border border-slate-300 bg-white p-2 text-slate-900 shadow-xl dark:border-slate-700 dark:bg-slate-900 dark:text-white" role="group" aria-label="Choose cursor style">
        {options.map((option) => <button key={option} type="button" aria-label={option === "Comet" ? "Starlight cursor" : `${option} cursor`} title={option === "Comet" ? "Starlight" : option} onClick={() => { setCursor(option); setOpen(false); }} aria-pressed={cursor === option} className={`flex h-12 w-12 items-center justify-center rounded-xl ${cursor === option ? "bg-blue-600 ring-2 ring-cyan-300" : "bg-slate-900 hover:bg-slate-700"}`}>{option === "System" ? <MousePointer2 size={23} className="text-white" /> : <img width="32" height="32" alt="" src={option === "Comet" ? "/cursor-comet.svg" : "/cursor-rocket.svg"} />}</button>)}
      </div>}
      <button type="button" aria-expanded={open} aria-controls="cursor-options" onClick={() => setOpen(!open)} className="flex items-center gap-2 rounded-full border border-blue-400/40 bg-slate-900 px-4 py-3 font-semibold text-white shadow-xl"><MousePointer2 size={16} /> Cursor</button>
    </div>
  );
}
