import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaRocket, FaGamepad, FaTimes, FaRedo, FaTrophy } from "react-icons/fa";
import ArcadeGames from "./ArcadeGames";
import asteroidCover from "../assets/asteroid-blaster-cover.png";
import planetCover from "../assets/planet-match-cover.png";

export default function SpaceGame({ autoOpen = false }) {
  const [isOpen, setIsOpen] = useState(autoOpen);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    return Number(localStorage.getItem("space_game_highscore") || 0);
  });
  const [gameOver, setGameOver] = useState(false);
  const [game, setGame] = useState(null);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  const canvasRef = useRef(null);

  // Game state refs
  const stateRef = useRef({
    player: { x: 300, y: 400, size: 24, speed: 7 },
    lasers: [],
    asteroids: [],
    particles: [],
    score: 0,
    lives: 3,
    keys: {},
    animId: null,
    spawnTimer: 0,
    invulnerable: 0,
    rapid: 0,
    gameOver: false,
  });

  const startGame = () => {
    pausedRef.current = false;
    setPaused(false);
    cancelAnimationFrame(stateRef.current.animId);
    setScore(0);
    setGameOver(false);

    const canvas = canvasRef.current;
    if (!canvas) return;
    const w = (canvas.width = 600);
    const h = (canvas.height = 450);

    stateRef.current = {
      player: { x: w / 2, y: h - 50, size: 24, speed: 7 },
      lasers: [],
      asteroids: [],
      particles: [],
      score: 0,
      lives: 3,
      keys: {},
      animId: null,
      spawnTimer: 0,
      invulnerable: 0,
      rapid: 0,
      rings: [],
      powerups: [],
      powerTimer: 0,
      nextPower: 0,
      stars: Array.from({ length: 65 }, () => ({ x: Math.random() * w, y: Math.random() * h, size: Math.random() * 1.8 + 0.5, speed: Math.random() * 0.7 + 0.2 })),
      gameOver: false,
    };

    loop();
  };

  const loop = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const state = stateRef.current;
    const w = canvas.width;
    const h = canvas.height;

    // Clear
    const background = ctx.createLinearGradient(0, 0, 0, h);
    background.addColorStop(0, "#050a20"); background.addColorStop(1, "#111a42");
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, w, h);

    // Stars background effect
    ctx.fillStyle = "#c7ddff";
    state.stars.forEach((star) => { star.y = (star.y + star.speed) % h; ctx.globalAlpha = 0.45 + star.size / 5; ctx.fillRect(star.x, star.y, star.size, star.size); });
    ctx.globalAlpha = 1;

    if (!state.gameOver) {
      if (state.invulnerable > 0) state.invulnerable--;
      if (state.rapid > 0) state.rapid--;
      state.powerTimer++;
      if (state.powerTimer >= 540) {
        const types = ["shield", "double", "life"];
        state.powerups.push({ x: 30 + Math.random() * (w - 60), y: -20, type: types[state.nextPower % types.length] });
        state.nextPower++; state.powerTimer = 0;
      }
      for (let i = state.powerups.length - 1; i >= 0; i--) {
        const power = state.powerups[i];
        power.y += 1.6;
        if (Math.hypot(power.x - state.player.x, power.y - state.player.y) < 27) {
          if (power.type === "shield") state.invulnerable = 600;
          if (power.type === "double") state.rapid = 600;
          if (power.type === "life") state.lives = Math.min(5, state.lives + 1);
          createExplosion(power.x, power.y, "#fbbf24", 12);
          state.powerups.splice(i, 1);
        } else if (power.y > h + 20) state.powerups.splice(i, 1);
      }
      // Move Player
      if (state.keys["ArrowLeft"] || state.keys["a"] || state.keys["A"]) {
        state.player.x = Math.max(state.player.size, state.player.x - state.player.speed);
      }
      if (state.keys["ArrowRight"] || state.keys["d"] || state.keys["D"]) {
        state.player.x = Math.min(w - state.player.size, state.player.x + state.player.speed);
      }

      // Spawn Asteroids
      state.spawnTimer++;
      if (state.spawnTimer > 35) {
        state.spawnTimer = 0;
        state.asteroids.push({
          x: Math.random() * (w - 40) + 20,
          y: -20,
          r: Math.random() * 12 + 10,
          speed: Math.random() * 2 + 1.5 + Math.min(4, state.score * 0.005),
          rotation: Math.random() * Math.PI * 2,
          shape: Array.from({ length: 12 }, () => 0.75 + Math.random() * 0.25),
          craters: Array.from({ length: 4 }, () => ({ x: (Math.random() - 0.5) * 0.9, y: (Math.random() - 0.5) * 0.9, r: 0.08 + Math.random() * 0.13 })),
        });
      }

      // Update Lasers
      state.lasers.forEach((l, li) => {
        l.y -= 10;
        if (l.y < 0) state.lasers.splice(li, 1);
      });

      // Update Asteroids
      for (let ai = state.asteroids.length - 1; ai >= 0; ai--) {
        const ast = state.asteroids[ai];
        ast.y += ast.speed;

        // Collision with player
        const dist = Math.hypot(ast.x - state.player.x, ast.y - state.player.y);
        if (dist < ast.r + state.player.size / 2 && state.invulnerable === 0) {
          state.asteroids.splice(ai, 1);
          state.lives--;
          state.invulnerable = 90;
          createExplosion(ast.x, ast.y, "#ef4444", 15);
          if (state.lives <= 0) {
            endGame();
          }
          continue;
        }

        // Collision with lasers
        for (let li = state.lasers.length - 1; li >= 0; li--) {
          const las = state.lasers[li];
          const lDist = Math.hypot(ast.x - las.x, ast.y - las.y);
          if (lDist < ast.r + 6) {
            // Blast asteroid!
            createExplosion(ast.x, ast.y, "#38bdf8", 12);
            state.asteroids.splice(ai, 1);
            state.lasers.splice(li, 1);
            state.score += 10;
            setScore(state.score);
            break;
          }
        }

        // Bottom hit
        if (ast.y > h + 20 && state.asteroids[ai] === ast) {
          state.asteroids.splice(ai, 1);
        }
      }

      // Draw Player Spaceship (Triangle)
      ctx.save();
      ctx.translate(state.player.x, state.player.y);
      ctx.rotate((state.keys["ArrowLeft"] || state.keys["a"] || state.keys["A"]) ? -0.18 : (state.keys["ArrowRight"] || state.keys["d"] || state.keys["D"]) ? 0.18 : 0);
      if (state.invulnerable > 0) { ctx.strokeStyle = `rgba(103,232,249,${0.35 + Math.sin(state.invulnerable / 5) * 0.2})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, 26, 0, Math.PI * 2); ctx.stroke(); }
      const hull = ctx.createLinearGradient(-14, 0, 14, 0);
      hull.addColorStop(0, "#2563eb"); hull.addColorStop(0.5, state.invulnerable > 0 ? "#fde68a" : "#e0f2fe"); hull.addColorStop(1, "#3b82f6");
      ctx.fillStyle = hull;
      ctx.shadowColor = "#3b82f6";
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.moveTo(0, -18);
      ctx.lineTo(-14, 14);
      ctx.lineTo(0, 8);
      ctx.lineTo(14, 14);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#0e7490"; ctx.beginPath(); ctx.ellipse(0, -3, 3.5, 6, 0, 0, Math.PI * 2); ctx.fill();

      // Thruster flame
      ctx.fillStyle = "#f59e0b";
      ctx.beginPath();
      ctx.moveTo(-5, 12);
      ctx.lineTo(0, 22 + Math.random() * 6);
      ctx.lineTo(5, 12);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Draw Lasers
      ctx.fillStyle = "#38bdf8";
      ctx.shadowColor = "#38bdf8";
      ctx.shadowBlur = 8;
      state.lasers.forEach((l) => {
        ctx.fillRect(l.x - 2, l.y, 4, 12);
      });

      // Draw Asteroids
      ctx.shadowBlur = 0;
      state.asteroids.forEach((ast) => {
        ast.rotation += 0.01;
        ctx.save(); ctx.translate(ast.x, ast.y); ctx.rotate(ast.rotation);
        const rock = ctx.createRadialGradient(-ast.r * 0.3, -ast.r * 0.4, 1, 0, 0, ast.r);
        rock.addColorStop(0, "#c2b9b0"); rock.addColorStop(0.6, "#776e72"); rock.addColorStop(1, "#37394d");
        ctx.fillStyle = rock;
        ctx.beginPath();
        for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, r = ast.r * ast.shape[i]; if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r); else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = "#cbd5e155";
        ctx.stroke();
        ctx.fillStyle = "#34324299"; ast.craters.forEach((crater) => { ctx.beginPath(); ctx.ellipse(crater.x * ast.r, crater.y * ast.r, crater.r * ast.r, crater.r * ast.r * 0.7, 0.3, 0, Math.PI * 2); ctx.fill(); }); ctx.restore();
      });

      const powerColors = { shield: "#22d3ee", double: "#c084fc", life: "#fb7185" };
      const powerLabels = { shield: "S", double: "2×", life: "+" };
      state.powerups.forEach((power) => { ctx.save(); ctx.shadowColor = powerColors[power.type]; ctx.shadowBlur = 18; ctx.fillStyle = powerColors[power.type]; ctx.beginPath(); ctx.arc(power.x, power.y, 15, 0, Math.PI * 2); ctx.fill(); ctx.shadowBlur = 0; ctx.fillStyle = "#071022"; ctx.font = "bold 15px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(powerLabels[power.type], power.x, power.y); ctx.restore(); });

      // Update & Draw Particles
      state.rings = state.rings.filter((ring) => ring.alpha > 0);
      state.rings.forEach((ring) => { ring.radius += 2.2; ring.alpha -= 0.04; ctx.globalAlpha = Math.max(0, ring.alpha); ctx.strokeStyle = ring.color; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(ring.x, ring.y, ring.radius, 0, Math.PI * 2); ctx.stroke(); });
      ctx.globalAlpha = 1;
      state.particles.forEach((p, pi) => {
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.03;
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;

        if (p.alpha <= 0) state.particles.splice(pi, 1);
      });

      // Draw HUD (Lives & Score)
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 14px sans-serif";
      ctx.fillText(`Lives: ${Math.max(0, state.lives)}`, 16, 30);
      ctx.fillText(`Score: ${state.score}`, w - 110, 30);
      if (state.rapid > 0) ctx.fillText("Double laser active", 16, 52);
      if (state.invulnerable > 90) ctx.fillText(`Shield: ${Math.ceil(state.invulnerable / 60)}s`, 16, 72);

      if (!state.gameOver && !pausedRef.current) state.animId = requestAnimationFrame(loop);
    }
  };

  const createExplosion = (x, y, color, count) => {
    stateRef.current.rings.push({ x, y, radius: 4, alpha: 0.9, color });
    for (let i = 0; i < count; i++) {
      stateRef.current.particles.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 6,
        vy: (Math.random() - 0.5) * 6,
        r: Math.random() * 3 + 1,
        color,
        alpha: 1,
      });
    }
  };

  const fireLaser = () => {
    const state = stateRef.current;
    if (!state.gameOver && !pausedRef.current) {
      state.lasers.push({
        x: state.player.x - (state.rapid > 0 ? 8 : 0),
        y: state.player.y - 18,
      });
      if (state.rapid > 0) state.lasers.push({ x: state.player.x + 8, y: state.player.y - 18 });
    }
  };

  const endGame = () => {
    stateRef.current.gameOver = true;
    cancelAnimationFrame(stateRef.current.animId);
    setGameOver(true);

    if (stateRef.current.score > Number(localStorage.getItem("space_game_highscore") || 0)) {
      setHighScore(stateRef.current.score);
      localStorage.setItem("space_game_highscore", String(stateRef.current.score));
    }
  };

  const togglePause = () => {
    const next = !pausedRef.current;
    pausedRef.current = next;
    setPaused(next);
    stateRef.current.keys = {};
    if (game === "Asteroid Blaster") {
      cancelAnimationFrame(stateRef.current.animId);
      if (!next && !stateRef.current.gameOver) loop();
    }
  };

  const leaveGame = () => {
    pausedRef.current = false;
    setPaused(false);
    setGame(null);
  };

  useEffect(() => {
    if (!isOpen || game !== "Asteroid Blaster") return;
    startGame();
    const handleKeyDown = (e) => {
      if (!isOpen || pausedRef.current) return;
      stateRef.current.keys[e.key] = true;
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") e.preventDefault();
      if (e.key === " " || e.key === "Spacebar") {
        e.preventDefault();
        fireLaser();
      }
    };

    const handleKeyUp = (e) => {
      if (!isOpen) return;
      stateRef.current.keys[e.key] = false;
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      cancelAnimationFrame(stateRef.current.animId);
    };
  }, [isOpen, game]);

  return (
    <>
      {/* Floating Space Mini Game Launcher Button */}
      <motion.button
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => {
          setIsOpen(true);
        }}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 px-4 py-3 rounded-full 
                   bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-xs sm:text-sm 
                   shadow-2xl hover:shadow-blue-500/50 border border-white/20 backdrop-blur-md cursor-pointer"
        aria-label="Launch Mini Space Game"
      >
        <FaGamepad className="text-lg text-cyan-300 animate-bounce" />
        <span>Space Arcade</span>
      </motion.button>

      {/* Game Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => { setIsOpen(false); leaveGame(); }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-lg"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[95dvh] overflow-y-auto bg-slate-950 border border-blue-500/30 rounded-3xl p-4 sm:p-6 shadow-2xl text-white flex flex-col items-center gap-4"
            >
              {/* Top Bar */}
              <div className="w-full flex justify-between items-center border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <FaRocket className="text-blue-400 text-xl" />
                  <h3 className="font-bold text-lg text-indigo-400">
                    {game || "Space Arcade"}
                  </h3>
                </div>

                <div className="flex items-center gap-4 text-xs font-semibold">
                  {game === "Asteroid Blaster" && <span className="flex items-center gap-1 text-amber-400">
                    <FaTrophy /> Best: {highScore}
                  </span>}
                  <button
                    onClick={() => { setIsOpen(false); leaveGame(); }}
                    aria-label="Close arcade"
                    className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white transition-colors cursor-pointer"
                  >
                    <FaTimes />
                  </button>
                </div>
              </div>

              {!game && <div className="w-full grid grid-cols-2 gap-3" aria-label="Choose a game">
                {[{ name: "Asteroid Blaster", cover: asteroidCover }, { name: "Planet Match", cover: planetCover }].map(({ name, cover }) => (
                  <button key={name} type="button" aria-label={`Play ${name}`} onClick={() => setGame(name)} className="group overflow-hidden rounded-xl border-2 border-white/15 bg-slate-900 shadow-lg hover:border-cyan-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300">
                    <span className="relative block aspect-[4/3] overflow-hidden"><img src={cover} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /></span>
                    <span className="block px-3 py-3 text-center text-sm font-bold text-white">{name}</span>
                  </button>
                ))}
              </div>}

              {game && <div className="flex w-full items-center justify-between gap-3"><button type="button" onClick={leaveGame} className="rounded-lg bg-white/10 px-3 py-2 text-sm font-semibold hover:bg-white/20">Back to games</button><button type="button" onClick={togglePause} disabled={game === "Asteroid Blaster" && gameOver} aria-pressed={paused} className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold hover:bg-indigo-500 disabled:opacity-50">{paused ? "Resume" : "Pause"}</button></div>}

              {game === "Planet Match" ? <ArcadeGames key={game} game={game} paused={paused} /> : game === "Asteroid Blaster" ? <>
              <p className="w-full text-center text-xs text-slate-300">Collect falling power-ups: <span className="text-cyan-300">S Shield (10s)</span> · <span className="text-purple-300">2× Double fire (10s)</span> · <span className="text-rose-300">+ Extra life</span></p>
              {/* Canvas Container */}
              <div className="relative w-full max-w-[600px] aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 bg-slate-900 flex items-center justify-center">
                <canvas
                  ref={canvasRef}
                  onClick={fireLaser}
                  className="w-full h-full cursor-crosshair"
                />

                {paused && !gameOver && <div role="status" className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-slate-950/90"><p className="text-3xl font-black">PAUSED</p><button type="button" onClick={togglePause} className="rounded-full bg-blue-600 px-6 py-3 font-bold hover:bg-blue-500">Resume</button></div>}

                {/* Game Over Screen */}
                {gameOver && (
                  <div className="absolute inset-0 bg-black/85 flex flex-col items-center justify-center gap-4 p-6 text-center">
                    <h4 className="text-3xl font-black text-red-500 tracking-wider">GAME OVER</h4>
                    <p className="text-lg font-semibold text-gray-300">Final Score: {score}</p>
                    {score >= highScore && score > 0 && (
                      <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-400 text-xs font-bold border border-amber-500/40">
                        NEW HIGH SCORE!
                      </span>
                    )}
                    <button
                      onClick={startGame}
                      className="mt-2 flex items-center gap-2 px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-xl transition-all cursor-pointer"
                    >
                      <FaRedo /> Play Again
                    </button>
                  </div>
                )}
              </div>

              <div className="flex w-full justify-center gap-4 sm:hidden" aria-label="Touch game controls">
                {[["ArrowLeft", "Left"], ["ArrowRight", "Right"]].map(([key, label]) => (
                  <button key={key} type="button" className="touch-none rounded-xl bg-white/10 px-6 py-3 font-bold" onPointerDown={(event) => { event.currentTarget.setPointerCapture(event.pointerId); stateRef.current.keys[key] = true; }} onPointerUp={() => { stateRef.current.keys[key] = false; }} onPointerCancel={() => { stateRef.current.keys[key] = false; }} onLostPointerCapture={() => { stateRef.current.keys[key] = false; }}>{label}</button>
                ))}
                <button type="button" className="touch-manipulation rounded-xl bg-blue-600 px-6 py-3 font-bold" onPointerDown={fireLaser}>Fire</button>
              </div>

              {/* Game Controls Instructions */}
              <div className="w-full flex flex-wrap justify-between items-center text-xs text-gray-400 pt-1">
                <span><b>Controls:</b> Arrow Keys or A/D to move | Spacebar or Click to Shoot</span>
                <span className="text-blue-400 font-semibold">Score: {score}</span>
              </div>
              </> : null}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
