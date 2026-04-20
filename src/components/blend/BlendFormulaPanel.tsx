import { Button } from "@/components/ui/button";
import { Music, Sparkles, Disc3, Waves, ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface Sample {
  id: string;
  title: string;
}

interface Props {
  selectedNote: string;
  selectedMoods: string[];
  selectedScene: string;
  samples: Sample[];
  intensity: number;
}

const sceneTransKeys: Record<string, string> = {
  "Mist Glow": "mode.mistGlow",
  "Spark Pulse": "mode.sparkPulse",
  "Night Tide": "mode.nightTide",
};

const BlendFormulaPanel = ({
  selectedNote,
  selectedMoods,
  selectedScene,
  samples,
  intensity,
}: Props) => {
  const { t } = useLanguage();
  const elementCount = (selectedNote ? 1 : 0) + selectedMoods.length + samples.length + (selectedScene ? 1 : 0);

  return (
    <div className="sticky top-24 space-y-0">
      <div
        className="rounded-t-2xl border border-b-0 border-gold/[0.10] px-5 py-4 backdrop-blur-xl"
        style={{ background: "linear-gradient(180deg, hsl(220 18% 10% / 0.75), hsl(220 18% 8% / 0.8))" }}
      >
        <div className="flex items-center gap-2.5 mb-1">
          <div className="w-1.5 h-1.5 rounded-full bg-gold/60 shadow-[0_0_10px_hsl(40_60%_55%/0.4)]" />
          <h3 className="font-display text-base font-medium text-foreground/90 tracking-wide">{t("blend.formula")}</h3>
        </div>
        <p className="text-[11px] font-body text-muted-foreground/40 ml-4">
          {elementCount} {t("blend.elements")} · {intensity}% {t("blend.depth")}
        </p>
      </div>

      <div
        className="rounded-b-2xl border border-t-0 border-gold/[0.10] px-5 py-5 space-y-5 backdrop-blur-xl"
        style={{ background: "linear-gradient(180deg, hsl(220 18% 8% / 0.8), hsl(220 18% 6% / 0.85))", boxShadow: "0 4px 30px hsl(0 0% 0% / 0.25)" }}
      >
        {selectedScene && (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Waves className="w-3 h-3 text-gold/40" />
              <span className="text-[10px] font-body font-semibold tracking-[0.25em] uppercase text-gold/40">{t("detail.scene")}</span>
            </div>
            <div className="px-3.5 py-2 rounded-lg border border-gold/[0.15] text-sm font-body text-foreground/80" style={{ background: "linear-gradient(135deg, hsl(40 60% 55% / 0.06), hsl(40 60% 55% / 0.02))" }}>
              {t(sceneTransKeys[selectedScene])}
            </div>
          </div>
        )}

        {selectedNote && (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Music className="w-3 h-3 text-gold/40" />
              <span className="text-[10px] font-body font-semibold tracking-[0.25em] uppercase text-gold/40">{t("blend.mainNote")}</span>
            </div>
            <div className="px-3.5 py-2 rounded-lg border border-gold/[0.15] text-sm font-body text-foreground/80" style={{ background: "linear-gradient(135deg, hsl(40 60% 55% / 0.06), hsl(40 60% 55% / 0.02))" }}>
              {selectedNote}
            </div>
          </div>
        )}

        {selectedMoods.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Sparkles className="w-3 h-3 text-gold/40" />
              <span className="text-[10px] font-body font-semibold tracking-[0.25em] uppercase text-gold/40">{t("blend.moods")} · {selectedMoods.length}</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {selectedMoods.map((mood) => (
                <div key={mood} className="px-2.5 py-1 rounded-full border border-gold/[0.15] text-[11px] font-body text-foreground/70" style={{ background: "linear-gradient(135deg, hsl(40 60% 55% / 0.06), hsl(40 60% 55% / 0.02))" }}>
                  {t(`mood.${mood}`)}
                </div>
              ))}
            </div>
          </div>
        )}

        {samples.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Disc3 className="w-3 h-3 text-gold/40" />
              <span className="text-[10px] font-body font-semibold tracking-[0.25em] uppercase text-gold/40">{t("blend.samples")} · {samples.length}</span>
            </div>
            <div className="space-y-1.5">
              {samples.map((sample) => (
                <div key={sample.id} className="flex items-center px-3.5 py-2 rounded-lg border border-gold/[0.10]" style={{ background: "linear-gradient(135deg, hsl(220 18% 10% / 0.8), hsl(220 18% 8% / 0.9))" }}>
                  <span className="text-xs font-body text-foreground/70 truncate">{sample.title}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-2">
          <span className="text-[10px] font-body font-semibold tracking-[0.25em] uppercase text-gold/40">{t("blend.blendDepth")}</span>
          <div className="h-1.5 rounded-full bg-gold/[0.06] overflow-hidden">
            <div className="h-full rounded-full transition-all duration-700" style={{ width: `${intensity}%`, background: "linear-gradient(90deg, hsl(40 70% 38%), hsl(40 60% 55%), hsl(40 50% 72%))" }} />
          </div>
        </div>

        <div className="pt-1">
          <div className="h-px bg-gradient-to-r from-transparent via-gold/[0.10] to-transparent mb-4" />
          <Button variant="hero" size="sm" className="w-full text-sm gap-2">
            {t("blend.finalize")}
            <ArrowRight className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default BlendFormulaPanel;
