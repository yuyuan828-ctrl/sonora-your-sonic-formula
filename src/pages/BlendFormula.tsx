import SonoraNav from "@/components/SonoraNav";
import SonoraFooter from "@/components/SonoraFooter";
import BlendSelectionPanel from "@/components/blend/BlendSelectionPanel";
import BlendFormulaPanel from "@/components/blend/BlendFormulaPanel";
import MagicalVessel from "@/components/blend/MagicalVessel";
import { Slider } from "@/components/ui/slider";
import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import starfieldBg from "@/assets/starfield-bg.jpg";

const prefilledMoods = ["Dreamy", "Ethereal", "Reflective"];
const prefilledSamples = [
  { id: "s1", title: "Midnight Strings" },
  { id: "s2", title: "Crystal Rain" },
];

const sceneLabelColors: Record<string, string> = {
  "Mist Glow": "254 38% 72%",
  "Spark Pulse": "35 80% 58%",
  "Night Tide": "248 42% 56%",
};

const sceneTransKeys: Record<string, string> = {
  "Mist Glow": "mode.mistGlow",
  "Spark Pulse": "mode.sparkPulse",
  "Night Tide": "mode.nightTide",
};

const moodDotColors: Record<string, string> = {
  Dreamy: "180,160,255",
  Ethereal: "160,220,255",
  Reflective: "200,180,240",
  Energetic: "255,180,60",
  Melancholic: "120,100,200",
  Playful: "255,140,180",
  Mysterious: "100,60,180",
  Warm: "255,200,100",
  Dark: "80,60,140",
  Bright: "255,230,140",
};

const BlendFormula = () => {
  const { t } = useLanguage();
  const [selectedNote, setSelectedNote] = useState<string>("Cinematic");
  const [selectedMoods, setSelectedMoods] = useState<string[]>(prefilledMoods);
  const [selectedScene, setSelectedScene] = useState<string>("Night Tide");
  const [samples] = useState(prefilledSamples);
  const [blendIntensity, setBlendIntensity] = useState(38);

  const toggleMood = (mood: string) => {
    setSelectedMoods((prev) =>
      prev.includes(mood) ? prev.filter((m) => m !== mood) : [...prev, mood]
    );
  };

  const labelColor = sceneLabelColors[selectedScene] || "40 60% 55%";

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      <SonoraNav />

      {/* Full-page starfield background */}
      <img
        src={starfieldBg}
        alt=""
        className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none z-0"
        draggable={false}
      />

      {/* Full-screen cauldron vessel */}
      <div className="absolute inset-0 z-[1] flex items-center justify-center">
        <div className="w-full h-full">
          <MagicalVessel
            selectedNote={selectedNote}
            selectedMoods={selectedMoods}
            selectedScene={selectedScene}
            intensity={blendIntensity}
          />
        </div>
      </div>

      {/* Header */}
      <div className="pt-20 pb-4 relative z-10">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <p className="text-[10px] font-body font-semibold tracking-[0.4em] uppercase text-gold/50">
              {t("blend.tag")}
            </p>
            <h1 className="font-display text-3xl font-semibold text-foreground/95 tracking-wide">
              {t("blend.title")}
            </h1>
            <p className="text-sm font-body text-muted-foreground/50 leading-relaxed max-w-md mx-auto">
              {t("blend.desc")}
            </p>
          </div>
        </div>
      </div>

      {/* Floating panels */}
      <div className="flex-1 relative z-10 px-6 py-6">
        <div className="flex justify-between items-start h-full">
          {/* Left panel */}
          <div className="w-[300px] flex-shrink-0">
            <BlendSelectionPanel
              selectedNote={selectedNote}
              onSelectNote={setSelectedNote}
              selectedMoods={selectedMoods}
              onToggleMood={toggleMood}
              selectedScene={selectedScene}
              onSelectScene={setSelectedScene}
            />
          </div>

          {/* Right panel */}
          <div className="w-[300px] flex-shrink-0">
            <BlendFormulaPanel
              selectedNote={selectedNote}
              selectedMoods={selectedMoods}
              selectedScene={selectedScene}
              samples={samples}
              intensity={blendIntensity}
            />
          </div>
        </div>
      </div>

      {/* Bottom controls */}
      <div className="relative z-10 pb-8">
        {/* Mood dots */}
        {selectedMoods.length > 0 && (
          <div className="flex justify-center gap-2.5 mb-5">
            {selectedMoods.slice(0, 6).map((mood) => {
              const c = moodDotColors[mood] || "200,170,120";
              return (
                <div key={mood} className="w-2.5 h-2.5 rounded-full"
                  style={{
                    background: `rgba(${c}, 0.8)`,
                    boxShadow: `0 0 10px rgba(${c}, 0.6)`,
                  }} />
              );
            })}
          </div>
        )}

        {/* Blend depth slider */}
        <div className="max-w-sm mx-auto space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-body font-semibold tracking-[0.25em] uppercase text-gold/40">
              {t("blend.blendDepth")}
            </span>
            <span className="text-[11px] font-body text-gold/50 tabular-nums">{blendIntensity}%</span>
          </div>
          <Slider
            value={[blendIntensity]}
            onValueChange={(value) => setBlendIntensity(value[0])}
            max={100}
            min={10}
            step={1}
            className="[&_[role=slider]]:bg-gold/80 [&_[role=slider]]:border-gold/40 [&_[role=slider]]:w-3.5 [&_[role=slider]]:h-3.5 [&_[role=slider]]:shadow-[0_0_10px_hsl(40_60%_55%/0.3)] [&_.relative>div:first-child]:bg-gold/10 [&_.relative>div:last-child]:bg-gold/40"
          />
        </div>
      </div>

      <SonoraFooter />
    </div>
  );
};

export default BlendFormula;
