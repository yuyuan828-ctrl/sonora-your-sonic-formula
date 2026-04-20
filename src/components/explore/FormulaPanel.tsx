import { Button } from "@/components/ui/button";
import type { CollectedSample } from "@/pages/ExploreInspiration";
import { X, Sparkles, Music, Waves, Disc3 } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface Props {
  selectedMode: string | null;
  selectedMoods: string[];
  selectedNote: string | null;
  collected: CollectedSample[];
  onRemoveMood: (mood: string) => void;
  onRemoveNote: () => void;
  onRemoveSample: (id: string) => void;
}

const modeLabels: Record<string, string> = {
  "mist-glow": "mode.mistGlow",
  "spark-pulse": "mode.sparkPulse",
  "night-tide": "mode.nightTide",
};

const FormulaPanel = ({
  selectedMode,
  selectedMoods,
  selectedNote,
  collected,
  onRemoveMood,
  onRemoveNote,
  onRemoveSample,
}: Props) => {
  const { t } = useLanguage();
  const hasContent = selectedMode || selectedMoods.length > 0 || selectedNote || collected.length > 0;

  return (
    <div className="sticky top-24 space-y-0">
      <div
        className="rounded-t-2xl border border-b-0 border-gold/[0.10] px-6 py-5"
        style={{
          background: 'linear-gradient(180deg, hsl(220 18% 10% / 0.95), hsl(220 18% 8% / 0.98))',
        }}
      >
        <div className="flex items-center gap-3 mb-1">
          <div className="w-1.5 h-1.5 rounded-full bg-gold/50 shadow-[0_0_8px_hsl(40_60%_55%/0.3)]" />
          <h3 className="font-display text-lg font-medium text-foreground/90 tracking-wide">
            {t("explore.formula.title")}
          </h3>
        </div>
        <p className="text-xs font-body text-muted-foreground/40 ml-[18px]">
          {hasContent ? t("explore.formula.shaping") : t("explore.formula.empty")}
        </p>
      </div>

      <div
        className="rounded-b-2xl border border-t-0 border-gold/[0.10] px-6 py-5 space-y-6 min-h-[400px]"
        style={{
          background: 'linear-gradient(180deg, hsl(220 18% 8% / 0.98), hsl(220 18% 6%))',
          boxShadow: '0 4px 30px hsl(0 0% 0% / 0.25)',
        }}
      >
        {selectedMode && (
          <div className="space-y-2.5">
            <div className="flex items-center gap-2">
              <Waves className="w-3 h-3 text-gold/40" />
              <span className="text-[10px] font-body font-semibold tracking-[0.25em] uppercase text-gold/40">
                {t("explore.formula.emotionalMode")}
              </span>
            </div>
            <div
              className="px-3.5 py-2 rounded-lg border border-gold/[0.15] text-sm font-body text-foreground/80"
              style={{
                background: 'linear-gradient(135deg, hsl(40 60% 55% / 0.06), hsl(40 60% 55% / 0.02))',
              }}
            >
              {t(modeLabels[selectedMode] || selectedMode)}
            </div>
          </div>
        )}

        {selectedNote && (
          <div className="space-y-2.5">
            <div className="flex items-center gap-2">
              <Music className="w-3 h-3 text-gold/40" />
              <span className="text-[10px] font-body font-semibold tracking-[0.25em] uppercase text-gold/40">
                {t("explore.formula.mainNote")}
              </span>
            </div>
            <div className="flex items-center justify-between px-3.5 py-2 rounded-lg border border-gold/[0.15]"
              style={{
                background: 'linear-gradient(135deg, hsl(40 60% 55% / 0.06), hsl(40 60% 55% / 0.02))',
              }}
            >
              <span className="text-sm font-body text-foreground/80">{selectedNote}</span>
              <button onClick={onRemoveNote} className="text-muted-foreground/30 hover:text-foreground/60 transition-colors cursor-pointer">
                <X className="w-3 h-3" />
              </button>
            </div>
          </div>
        )}

        {selectedMoods.length > 0 && (
          <div className="space-y-2.5">
            <div className="flex items-center gap-2">
              <Sparkles className="w-3 h-3 text-gold/40" />
              <span className="text-[10px] font-body font-semibold tracking-[0.25em] uppercase text-gold/40">
                {t("explore.formula.moodFragments")}
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {selectedMoods.map((mood) => (
                <div
                  key={mood}
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-gold/[0.15] text-xs font-body text-foreground/70"
                  style={{
                    background: 'linear-gradient(135deg, hsl(40 60% 55% / 0.06), hsl(40 60% 55% / 0.02))',
                  }}
                >
                  {t(`mood.${mood}`) || mood}
                  <button onClick={() => onRemoveMood(mood)} className="text-muted-foreground/30 hover:text-foreground/60 transition-colors cursor-pointer">
                    <X className="w-2.5 h-2.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {collected.length > 0 && (
          <div className="space-y-2.5">
            <div className="flex items-center gap-2">
              <Disc3 className="w-3 h-3 text-gold/40" />
              <span className="text-[10px] font-body font-semibold tracking-[0.25em] uppercase text-gold/40">
                {t("explore.formula.samples")} · {collected.length}
              </span>
            </div>
            <div className="space-y-1.5">
              {collected.map((sample) => (
                <div
                  key={sample.id}
                  className="flex items-center justify-between px-3.5 py-2 rounded-lg border border-gold/[0.10] transition-all duration-300"
                  style={{
                    background: 'linear-gradient(135deg, hsl(220 18% 10% / 0.8), hsl(220 18% 8% / 0.9))',
                  }}
                >
                  <span className="text-sm font-body text-foreground/70 truncate">{sample.title}</span>
                  <button
                    onClick={() => onRemoveSample(sample.id)}
                    className="flex-shrink-0 text-muted-foreground/30 hover:text-foreground/60 transition-colors cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {!hasContent && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-12 h-12 rounded-full border border-gold/[0.08] bg-gold/[0.03] flex items-center justify-center mb-4">
              <Sparkles className="w-5 h-5 text-gold/20" />
            </div>
            <p className="text-sm font-body text-muted-foreground/30 leading-relaxed max-w-[180px]">
              {t("explore.formula.emptyDesc")}
            </p>
          </div>
        )}

        {hasContent && (
          <div className="pt-2">
            <div className="h-px bg-gradient-to-r from-transparent via-gold/[0.10] to-transparent mb-5" />
            <Button variant="hero" size="sm" className="w-full text-sm">
              {t("explore.formula.continue")}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default FormulaPanel;
