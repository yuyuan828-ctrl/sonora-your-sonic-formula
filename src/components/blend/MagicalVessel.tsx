import { useEffect, useRef, useState, useCallback } from "react";
import cauldronFull from "@/assets/cauldron-full.png";

interface Props {
  selectedNote: string;
  selectedMoods: string[];
  selectedScene: string;
  intensity: number;
}

const sceneGlowColors: Record<string, string> = {
  "Mist Glow": "200, 220, 255",
  "Spark Pulse": "255, 180, 80",
  "Night Tide": "160, 120, 255",
};

interface DropParticle {
  id: number; x: number; color: string; label: string; delay: number;
}
interface BubbleParticle {
  id: number; x: number; size: number; color: string; duration: number; delay: number;
}

let pid = 0;

const moodColors: Record<string, string> = {
  Dreamy: "180, 160, 255", Ethereal: "160, 220, 255", Reflective: "200, 180, 240",
  Energetic: "255, 180, 60", Melancholic: "120, 100, 200", Playful: "255, 140, 180",
  Mysterious: "100, 60, 180", Warm: "255, 200, 100", Dark: "80, 60, 140", Bright: "255, 230, 140",
};

const noteColors: Record<string, string> = {
  Cinematic: "180, 140, 255", Ambient: "100, 200, 220", Electronic: "60, 200, 255",
  Orchestral: "220, 180, 100", Acoustic: "200, 160, 80", Experimental: "255, 100, 180",
};

const musicNotes = ["♪", "♫", "♬", "♩"];

const MagicalVessel = ({ selectedNote, selectedMoods, selectedScene, intensity }: Props) => {
  const glowColor = sceneGlowColors[selectedScene] || "200, 170, 120";
  const depthFactor = intensity / 100;

  const [particles, setParticles] = useState<DropParticle[]>([]);
  const [bubbles, setBubbles] = useState<BubbleParticle[]>([]);
  const [boilLevel, setBoilLevel] = useState(0);
  const [isDropping, setIsDropping] = useState(false);
  const prevNote = useRef(selectedNote);
  const prevMoods = useRef(selectedMoods);
  const prevScene = useRef(selectedScene);
  const elementCount = (selectedNote ? 1 : 0) + selectedMoods.length + (selectedScene ? 1 : 0);

  const spawnBubbles = useCallback((count: number, color: string) => {
    const nb: BubbleParticle[] = Array.from({ length: count }, () => ({
      id: ++pid, x: 38 + Math.random() * 24, size: 4 + Math.random() * 10,
      color, duration: 1.5 + Math.random() * 2, delay: Math.random() * 0.5,
    }));
    setBubbles((p) => [...p, ...nb]);
    setTimeout(() => setBubbles((p) => p.filter((b) => !nb.find((n) => n.id === b.id))), 4500);
  }, []);

  useEffect(() => {
    const np: DropParticle[] = [];
    let triggered = false;
    if (prevNote.current !== selectedNote && selectedNote) {
      for (let i = 0; i < 8; i++) np.push({ id: ++pid, x: 43 + Math.random() * 14, color: noteColors[selectedNote] || "200,180,255", label: i < 3 ? musicNotes[Math.floor(Math.random() * musicNotes.length)] : ["✧", "·", "⊹", "✦"][i % 4], delay: i * 80 });
      triggered = true;
    }
    selectedMoods.filter((m) => !prevMoods.current.includes(m)).forEach((mood, i) => {
      for (let j = 0; j < 5; j++) np.push({ id: ++pid, x: 42 + Math.random() * 16, color: moodColors[mood] || "180,160,255", label: j === 0 ? "✦" : ["·", "✧", "⊹"][j % 3], delay: i * 140 + j * 60 });
      triggered = true;
    });
    if (prevScene.current !== selectedScene && selectedScene) {
      for (let i = 0; i < 10; i++) np.push({ id: ++pid, x: 40 + Math.random() * 20, color: glowColor, label: i < 3 ? "◆" : ["✧", "·", "⊹"][i % 3], delay: i * 60 });
      triggered = true;
    }
    prevNote.current = selectedNote; prevMoods.current = selectedMoods; prevScene.current = selectedScene;

    if (triggered) {
      setIsDropping(true);
      setTimeout(() => {
        setParticles((p) => [...p, ...np]);
        setTimeout(() => setParticles((p) => p.filter((x) => !np.find((n) => n.id === x.id))), 3000);
      }, 200);

      setBoilLevel(1);
      spawnBubbles(22, glowColor);
      const d0 = setTimeout(() => setIsDropping(false), 2500);
      const d1 = setTimeout(() => setBoilLevel(0.5), 2000);
      const d2 = setTimeout(() => setBoilLevel(0), 5000);
      return () => { clearTimeout(d0); clearTimeout(d1); clearTimeout(d2); };
    }
  }, [selectedNote, selectedMoods, selectedScene, glowColor, spawnBubbles]);

  useEffect(() => {
    if (elementCount === 0) return;
    const iv = setInterval(() => spawnBubbles(2 + Math.floor(elementCount / 2), glowColor), 2800);
    return () => clearInterval(iv);
  }, [elementCount, glowColor, spawnBubbles]);

  const [showSplash, setShowSplash] = useState(false);
  useEffect(() => {
    if (particles.length > 0) {
      const t = setTimeout(() => { setShowSplash(true); setTimeout(() => setShowSplash(false), 900); }, 650);
      return () => clearTimeout(t);
    }
  }, [particles.length]);

  const boilIntensity = Math.max(boilLevel, elementCount > 0 ? 0.2 : 0);

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">

      {/* ── ORBITAL RINGS ── */}
      {elementCount > 0 && [0, 1, 2].map((i) => (
        <div key={`ring-${i}`} className="absolute z-[6] pointer-events-none"
          style={{
            top: `${32 - i * 6}%`, left: "50%",
            width: `${180 + i * 60}px`, height: `${50 + i * 15}px`,
            border: `1.5px solid rgba(${i === 0 ? "200,180,255" : i === 1 ? "120,220,255" : "180,255,220"}, ${0.25 - i * 0.05})`,
            borderRadius: "50%",
            transform: `translateX(-50%) rotateX(65deg) rotateZ(${i * 15 - 10}deg)`,
            boxShadow: `0 0 20px rgba(${i === 0 ? "200,180,255" : i === 1 ? "120,220,255" : "180,255,220"}, ${0.15}), inset 0 0 15px rgba(${i === 0 ? "200,180,255" : i === 1 ? "120,220,255" : "180,255,220"}, 0.08)`,
            animation: `orbital-spin ${8 + i * 3}s linear infinite`,
            animationDelay: `${i * -2}s`,
          }} />
      ))}

      {/* ── CENTRAL LIGHT BEAM ── */}
      {elementCount > 0 && (
        <div className="absolute z-[3] pointer-events-none"
          style={{
            top: "10%", left: "50%", transform: "translateX(-50%)",
            width: "6px", height: "45%",
            background: `linear-gradient(to top, rgba(${glowColor}, 0.8), rgba(255,220,120,0.4) 40%, rgba(255,255,200,0.1) 80%, transparent)`,
            filter: "blur(4px)",
            animation: "light-beam-pulse 3s ease-in-out infinite",
          }} />
      )}
      {elementCount > 0 && (
        <div className="absolute z-[3] pointer-events-none"
          style={{
            top: "10%", left: "50%", transform: "translateX(-50%)",
            width: "40px", height: "45%",
            background: `linear-gradient(to top, rgba(${glowColor}, 0.25), rgba(255,220,120,0.08) 50%, transparent)`,
            filter: "blur(15px)",
            animation: "light-beam-pulse 3s ease-in-out infinite 0.5s",
          }} />
      )}

      {/* ── FLOATING CRYSTALS ── */}
      {elementCount > 0 && (
        <>
          <div className="absolute z-[7] pointer-events-none select-none"
            style={{
              top: "28%", left: "12%",
              width: "36px", height: "52px",
              background: "linear-gradient(135deg, rgba(180,200,255,0.15), rgba(140,180,255,0.06))",
              border: "1px solid rgba(180,210,255,0.2)",
              clipPath: "polygon(50% 0%, 95% 30%, 80% 100%, 20% 100%, 5% 30%)",
              boxShadow: "0 0 20px rgba(160,190,255,0.2), inset 0 0 10px rgba(200,220,255,0.1)",
              animation: "crystal-float-left 7s ease-in-out infinite",
              transform: "rotate(-15deg)",
            }} />
          <div className="absolute z-[7] pointer-events-none select-none"
            style={{
              top: "25%", right: "10%",
              width: "32px", height: "48px",
              background: "linear-gradient(135deg, rgba(200,180,255,0.12), rgba(160,140,255,0.05))",
              border: "1px solid rgba(200,190,255,0.18)",
              clipPath: "polygon(50% 0%, 95% 30%, 80% 100%, 20% 100%, 5% 30%)",
              boxShadow: "0 0 18px rgba(180,160,255,0.2), inset 0 0 8px rgba(220,200,255,0.1)",
              animation: "crystal-float-right 8s ease-in-out infinite",
              transform: "rotate(20deg)",
            }} />
        </>
      )}

      {/* ── NEBULA GLOW ── */}
      {[
        { left: "-5%", top: "5%", w: 350, h: 280, color: "60,80,200" },
        { left: "65%", top: "0%", w: 300, h: 250, color: "80,100,220" },
        { left: "50%", top: "60%", w: 280, h: 200, color: "200,100,50" },
      ].map((c, i) => (
        <div key={`neb-${i}`} className="absolute rounded-full pointer-events-none"
          style={{
            left: c.left, top: c.top, width: `${c.w}px`, height: `${c.h}px`,
            background: `radial-gradient(ellipse at center, rgba(${c.color}, 0.06), transparent 70%)`,
            filter: "blur(50px)",
            animation: `float ${14 + i * 4}s ease-in-out infinite`,
          }} />
      ))}

      {/* ══════ MAIN CAULDRON IMAGE ══════ */}
      <img src={cauldronFull} alt="Magic Cauldron"
        className="absolute select-none pointer-events-none z-[4]"
        style={{
          top: "50%", left: "50%",
          transform: `translate(-50%, -50%) scale(${1 + boilIntensity * 0.015})`,
          height: "105%", width: "auto", objectFit: "contain",
          filter: `brightness(${0.9 + depthFactor * 0.2 + boilIntensity * 0.1}) saturate(${1 + depthFactor * 0.2 + boilIntensity * 0.15})`,
          transition: "filter 0.5s, transform 0.5s",
        }}
        draggable={false} />

      {/* ── CAULDRON RIM GLOW (boiling surface) ── */}
      <div className="absolute z-[5] pointer-events-none transition-all duration-700"
        style={{
          top: "52%", left: "50%", transform: "translateX(-50%)",
          width: "180px", height: "40px", borderRadius: "50%",
          background: `radial-gradient(ellipse at center, rgba(${glowColor}, ${0.3 + boilIntensity * 0.5}), transparent 80%)`,
          boxShadow: `0 0 40px rgba(${glowColor}, ${0.15 + boilIntensity * 0.25}), 0 0 80px rgba(${glowColor}, ${0.05 + boilIntensity * 0.1})`,
          animation: boilIntensity > 0.3 ? "boil-surface 0.6s ease-in-out infinite" : "pulse-glow 4s ease-in-out infinite",
        }} />

      {/* ── DROP PARTICLES (falling from funnel to cauldron) ── */}
      {particles.map((p) => (
        <div key={p.id} className="absolute z-[9] pointer-events-none"
          style={{ left: `${p.x}%`, top: "18%",
            animation: "ingredient-drop 1.6s cubic-bezier(0.3,0,0.7,1) forwards",
            animationDelay: `${p.delay}ms`, opacity: 0 }}>
          <div style={{
            fontSize: p.label.length > 1 ? "16px" : "20px",
            color: `rgba(${p.color}, 0.95)`,
            textShadow: `0 0 12px rgba(${p.color}, 0.8), 0 0 30px rgba(${p.color}, 0.4)`,
          }}>
            {p.label}
          </div>
        </div>
      ))}

      {/* ── ACTIVE DROP STREAM GLOW ── */}
      {isDropping && (
        <div className="absolute z-[6] pointer-events-none"
          style={{
            top: "22%", left: "50%", transform: "translateX(-50%)",
            width: "40px", height: "35%",
            background: `linear-gradient(to bottom, rgba(${glowColor}, 0.4), rgba(${glowColor}, 0.15) 60%, rgba(${glowColor}, 0.5))`,
            filter: "blur(10px)",
            animation: "pulse-glow 0.6s ease-in-out infinite",
            borderRadius: "20px",
          }} />
      )}

      {/* ── SPLASH on impact ── */}
      {showSplash && (
        <div className="absolute z-[8] pointer-events-none"
          style={{ top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: "220px", height: "100px",
            background: `radial-gradient(ellipse at center, rgba(${glowColor}, 0.6), transparent 55%)`,
            animation: "splash-burst 0.9s ease-out forwards" }} />
      )}

      {/* ── BUBBLE PARTICLES ── */}
      {bubbles.map((b) => (
        <div key={b.id} className="absolute z-[8] pointer-events-none rounded-full"
          style={{ left: `${b.x}%`, top: "52%", width: `${b.size}px`, height: `${b.size}px`,
            background: `radial-gradient(circle at 35% 35%, rgba(255,255,255,0.25), rgba(${b.color}, 0.3), rgba(${b.color}, 0.06))`,
            border: `1px solid rgba(${b.color}, 0.15)`,
            animation: `bubble-rise ${b.duration}s ease-out forwards`, animationDelay: `${b.delay}s` }} />
      ))}

      {/* ── SMOKE WISPS ── */}
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={`smoke-${i}`} className="absolute z-[7] pointer-events-none"
          style={{
            left: `${42 + i * 5}%`, top: `${40 - i * 3}%`,
            width: `${15 + Math.random() * 20}px`, height: `${30 + Math.random() * 40}px`,
            background: `linear-gradient(to top, rgba(${glowColor}, ${0.05 + boilIntensity * 0.08}), transparent)`,
            borderRadius: "50%",
            animation: `smoke-rise ${5 + Math.random() * 4}s ease-out infinite`,
            animationDelay: `${i * 1}s`,
            filter: "blur(6px)",
          }} />
      ))}

      {/* ── FLOATING MUSIC NOTES ── */}
      {elementCount > 0 && musicNotes.slice(0, Math.min(elementCount, 4)).map((note, i) => (
        <div key={`mnote-${i}`} className="absolute z-[8] pointer-events-none select-none"
          style={{
            left: `${38 + i * 7}%`, top: `${35 + i * 4}%`,
            fontSize: `${12 + Math.random() * 8}px`,
            color: `rgba(120, 180, 255, ${0.3 + Math.random() * 0.25})`,
            textShadow: `0 0 10px rgba(120, 180, 255, 0.5), 0 0 20px rgba(120, 180, 255, 0.25)`,
            animation: `music-note-float ${4 + Math.random() * 3}s ease-in-out infinite`,
            animationDelay: `${i * 1.2}s`,
          }}>
          {note}
        </div>
      ))}

      {/* ── MOOD DOTS ── */}
      {selectedMoods.length > 0 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2.5 z-[11]">
          {selectedMoods.slice(0, 5).map((mood, i) => (
            <div key={mood} className="w-2.5 h-2.5 rounded-full transition-all duration-500"
              style={{ background: `rgba(${moodColors[mood] || glowColor}, 0.8)`,
                boxShadow: `0 0 10px rgba(${moodColors[mood] || glowColor}, 0.6)`,
                animation: `pulse-glow ${3 + i * 0.5}s ease-in-out infinite`, animationDelay: `${i * 0.3}s` }} />
          ))}
        </div>
      )}
    </div>
  );
};

export default MagicalVessel;
