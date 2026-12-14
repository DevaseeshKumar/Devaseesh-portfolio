import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const planets = ["Azure", "Violet", "Amber", "Rose", "Emerald", "Silver"];
const planetColors = { Azure: "#38bdf8", Violet: "#a78bfa", Amber: "#fbbf24", Rose: "#fb7185", Emerald: "#34d399", Silver: "#cbd5e1" };

function PlanetMatch({ paused }) {
  const makeCards = () => [...planets, ...planets]
    .map((value, id) => ({ value, id, order: Math.random() }))
    .sort((a, b) => a.order - b.order);
  const [cards, setCards] = useState(makeCards);
  const [open, setOpen] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);

  useEffect(() => {
    if (open.length !== 2 || paused) return;
    const [a, b] = open;
    const timer = setTimeout(() => {
      if (cards[a].value === cards[b].value) setMatched((previous) => [...previous, cards[a].value]);
      setOpen([]);
    }, 650);
    return () => clearTimeout(timer);
  }, [open, cards, paused]);

  const reset = () => { setCards(makeCards()); setOpen([]); setMatched([]); setMoves(0); };
  return (
    <div className="w-full max-w-md space-y-4 text-center rounded-2xl border border-indigo-400/20 bg-gradient-to-b from-indigo-950 to-slate-950 p-4 sm:p-6">
      <div><h4 className="text-xl font-bold text-white">Planet Match</h4><p className="mt-1 text-sm text-slate-300">Reveal two cards and find all six pairs.</p></div>
      <div className="flex justify-center gap-3 text-xs font-semibold text-cyan-200"><span className="rounded-full bg-white/10 px-3 py-1">Moves: {moves}</span><span className="rounded-full bg-white/10 px-3 py-1">Pairs: {matched.length} / 6</span></div>
      <div className="relative">
      <div className="grid grid-cols-4 gap-2">
        {cards.map((card, index) => (
          <motion.button
            key={card.id}
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, scale: 0.75, y: 15 }}
            animate={{ opacity: 1, y: 0, scale: matched.includes(card.value) ? [1, 1.12, 1] : 1, rotateY: open.includes(index) || matched.includes(card.value) ? 180 : 0 }}
            transition={{ duration: 0.45, delay: moves === 0 ? index * 0.035 : 0 }}
            aria-label={open.includes(index) || matched.includes(card.value) ? card.value : "Hidden card"}
            onClick={() => {
              if (!paused && open.length < 2 && !open.includes(index) && !matched.includes(card.value)) {
                if (open.length === 1) setMoves((n) => n + 1);
                setOpen([...open, index]);
              }
            }}
            className={`aspect-square rounded-xl border text-3xl shadow-lg ${matched.includes(card.value) ? "border-emerald-300/70 bg-emerald-900/70" : "border-indigo-400/30 bg-gradient-to-br from-indigo-700 to-slate-900 hover:border-cyan-300"}`}
          >
            {open.includes(index) || matched.includes(card.value) ? <span className="inline-block h-9 w-9 sm:h-12 sm:w-12 rounded-full shadow-lg" style={{ transform: "rotateY(180deg)", background: `radial-gradient(circle at 30% 25%, #fff, ${planetColors[card.value]} 32%, #111b38 100%)`, boxShadow: `0 0 16px ${planetColors[card.value]}80` }} /> : <span aria-hidden="true" className="text-indigo-200">✦</span>}
          </motion.button>
        ))}
      </div>
      {paused && <div role="status" className="absolute inset-0 flex items-center justify-center rounded-xl bg-slate-950/95 text-2xl font-bold">PAUSED</div>}
      </div>
      {matched.length === planets.length && <motion.p initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: [0.7, 1.15, 1] }} transition={{ duration: 0.55 }} role="status" className="rounded-xl bg-emerald-400/15 p-3 font-bold text-emerald-300">Galaxy complete! All matched in {moves} moves.</motion.p>}
      <button className="rounded-xl bg-white/10 hover:bg-white/20 px-4 py-2 font-semibold disabled:opacity-50" disabled={paused} onClick={reset}>New game</button>
    </div>
  );
}

export default function ArcadeGames({ paused }) {
  return <PlanetMatch paused={paused} />;
}
