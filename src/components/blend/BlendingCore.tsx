import MagicalVessel from "@/components/blend/MagicalVessel";
import { Slider } from "@/components/ui/slider";
import { useLanguage } from "@/contexts/LanguageContext";

interface Props {
  selectedNote: string;
  selectedMoods: string[];
  selectedScene: string;
  intensity: number;
  onIntensityChange: (val: number) => void;
}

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

const BlendingCore = ({
  selectedNote,
  selectedMoods,
  selectedScene,
  intensity,
  onIntensityChange,
}: Props) => {
  const { t } = useLanguage();
  const labelColor = sceneLabelColors[selectedScene] || "40 60% 55%";

  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-[620px]">
      {selectedScene && (
        <span
          className="text-[9px] font-body tracking-[0.3em] uppercase"
          style={{ color: `hsl(${labelColor} / 0.42)` }}
        >
          {t(sceneTransKeys[selectedScene])}
        </span>
      )}

      <MagicalVessel
        selectedNote={selectedNote}
        selectedMoods={selectedMoods}
        selectedScene={selectedScene}
        intensity={intensity}
      />

      <div className="w-full max-w-[280px] space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-body font-semibold tracking-[0.25em] uppercase text-gold/40">
            {t("blend.blendDepth")}
          </span>
          <span className="text-[11px] font-body text-gold/50 tabular-nums">{intensity}%</span>
        </div>
        <Slider
          value={[intensity]}
          onValueChange={(value) => onIntensityChange(value[0])}
          max={100}
          min={10}
          step={1}
          className="[&_[role=slider]]:bg-gold/80 [&_[role=slider]]:border-gold/40 [&_[role=slider]]:w-3.5 [&_[role=slider]]:h-3.5 [&_[role=slider]]:shadow-[0_0_10px_hsl(40_60%_55%/0.3)] [&_.relative>div:first-child]:bg-gold/10 [&_.relative>div:last-child]:bg-gold/40"
        />
      </div>
    </div>
  );
};

export default BlendingCore;
