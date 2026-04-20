import { Music, Sparkles, Waves } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface Props {
  selectedNote: string;
  onSelectNote: (note: string) => void;
  selectedMoods: string[];
  onToggleMood: (mood: string) => void;
  selectedScene: string;
  onSelectScene: (scene: string) => void;
}

const notes = ["Ambient", "Electronic", "Cinematic", "Acoustic", "Lo-Fi", "Neo-Classical"];
const moods = ["Dreamy", "Healing", "Romantic", "Gentle", "Ethereal", "Intense", "Reflective", "Powerful"];
const scenes = ["Mist Glow", "Spark Pulse", "Night Tide"];

const noteTransKeys: Record<string, string> = {
  "Ambient": "mainNote.ambient",
  "Electronic": "mainNote.electronic",
  "Cinematic": "mainNote.cinematic",
  "Acoustic": "mainNote.acoustic",
  "Lo-Fi": "mainNote.lofi",
  "Neo-Classical": "mainNote.neoclassical",
};

const sceneTransKeys: Record<string, string> = {
  "Mist Glow": "mode.mistGlow",
  "Spark Pulse": "mode.sparkPulse",
  "Night Tide": "mode.nightTide",
};

const BlendSelectionPanel = ({
  selectedNote,
  onSelectNote,
  selectedMoods,
  onToggleMood,
  selectedScene,
  onSelectScene,
}: Props) => {
  const { t } = useLanguage();

  return (
    <div className="sticky top-24 space-y-0">
      <div
        className="rounded-t-2xl border border-b-0 border-gold/[0.10] px-5 py-4 backdrop-blur-xl"
        style={{ background: "linear-gradient(180deg, hsl(220 18% 10% / 0.75), hsl(220 18% 8% / 0.8))" }}
      >
        <div className="flex items-center gap-2.5 mb-1">
          <div className="w-1.5 h-1.5 rounded-full bg-gold/50 shadow-[0_0_8px_hsl(40_60%_55%/0.3)]" />
          <h3 className="font-display text-base font-medium text-foreground/90 tracking-wide">{t("blend.ingredients")}</h3>
        </div>
        <p className="text-[11px] font-body text-muted-foreground/40 ml-4">{t("blend.ingredients.desc")}</p>
      </div>

      <div
        className="rounded-b-2xl border border-t-0 border-gold/[0.10] px-5 py-5 space-y-6 backdrop-blur-xl"
        style={{ background: "linear-gradient(180deg, hsl(220 18% 8% / 0.8), hsl(220 18% 6% / 0.85))", boxShadow: "0 4px 30px hsl(0 0% 0% / 0.25)" }}
      >
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Music className="w-3 h-3 text-gold/40" />
            <span className="text-[10px] font-body font-semibold tracking-[0.25em] uppercase text-gold/40">{t("blend.mainNote")}</span>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {notes.map((note) => {
              const isActive = selectedNote === note;
              return (
                <button key={note} onClick={() => onSelectNote(note)}
                  className={`px-3 py-2 rounded-lg text-xs font-body text-left transition-all duration-300 border cursor-pointer ${isActive ? "border-gold/[0.25] text-foreground/90" : "border-gold/[0.06] text-muted-foreground/60 hover:border-gold/[0.15] hover:text-foreground/70"}`}
                  style={{ background: isActive ? "linear-gradient(135deg, hsl(40 60% 55% / 0.08), hsl(40 60% 55% / 0.03))" : "linear-gradient(135deg, hsl(220 18% 9% / 0.6), hsl(220 18% 7% / 0.8))" }}
                >
                  {t(noteTransKeys[note])}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-3 h-3 text-gold/40" />
            <span className="text-[10px] font-body font-semibold tracking-[0.25em] uppercase text-gold/40">{t("blend.moodFragments")}</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {moods.map((mood) => {
              const isActive = selectedMoods.includes(mood);
              return (
                <button key={mood} onClick={() => onToggleMood(mood)}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-body transition-all duration-300 border cursor-pointer ${isActive ? "border-gold/[0.25] text-foreground/80" : "border-gold/[0.06] text-muted-foreground/50 hover:border-gold/[0.15] hover:text-foreground/60"}`}
                  style={{ background: isActive ? "linear-gradient(135deg, hsl(40 60% 55% / 0.08), hsl(40 60% 55% / 0.03))" : "transparent" }}
                >
                  {t(`mood.${mood}`)}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Waves className="w-3 h-3 text-gold/40" />
            <span className="text-[10px] font-body font-semibold tracking-[0.25em] uppercase text-gold/40">{t("blend.scene")}</span>
          </div>
          <div className="space-y-1.5">
            {scenes.map((scene) => {
              const isActive = selectedScene === scene;
              return (
                <button key={scene} onClick={() => onSelectScene(scene)}
                  className={`w-full px-3.5 py-2.5 rounded-lg text-xs font-body text-left transition-all duration-300 border cursor-pointer ${isActive ? "border-gold/[0.25] text-foreground/90" : "border-gold/[0.06] text-muted-foreground/60 hover:border-gold/[0.15] hover:text-foreground/70"}`}
                  style={{ background: isActive ? "linear-gradient(135deg, hsl(40 60% 55% / 0.08), hsl(40 60% 55% / 0.03))" : "linear-gradient(135deg, hsl(220 18% 9% / 0.6), hsl(220 18% 7% / 0.8))" }}
                >
                  {t(sceneTransKeys[scene])}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlendSelectionPanel;
