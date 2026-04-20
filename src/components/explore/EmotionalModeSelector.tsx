import { useLanguage } from "@/contexts/LanguageContext";

interface Props {
  selected: string;
  onSelect: (mode: string) => void;
}

const modes = [
  { id: "mist-glow", nameKey: "mode.mistGlow", descKey: "mode.mistGlow.desc" },
  { id: "spark-pulse", nameKey: "mode.sparkPulse", descKey: "mode.sparkPulse.desc" },
  { id: "night-tide", nameKey: "mode.nightTide", descKey: "mode.nightTide.desc" },
];

const EmotionalModeSelector = ({ selected, onSelect }: Props) => {
  const { t } = useLanguage();

  return (
    <section className="pb-16">
      <div className="flex gap-4">
        {modes.map((mode) => {
          const isActive = selected === mode.id;
          return (
            <button
              key={mode.id}
              onClick={() => onSelect(mode.id)}
              className={`
                group relative flex-1 rounded-2xl p-6 text-left transition-all duration-500
                border cursor-pointer
                ${isActive
                  ? "border-gold/[0.25]"
                  : "border-gold/[0.06] hover:border-gold/[0.15]"
                }
              `}
              style={{
                background: isActive
                  ? `
                    linear-gradient(180deg, hsl(220 18% 10% / 0.95), hsl(220 18% 7% / 0.98)),
                    radial-gradient(ellipse at 50% 0%, hsl(40 60% 55% / 0.06), transparent 70%)
                  `
                  : `
                    linear-gradient(180deg, hsl(220 18% 8% / 0.8), hsl(220 18% 6% / 0.9))
                  `,
                boxShadow: isActive
                  ? '0 4px 30px hsl(0 0% 0% / 0.3), 0 0 40px hsl(40 60% 55% / 0.04)'
                  : '0 2px 16px hsl(0 0% 0% / 0.2)',
              }}
            >
              <div
                className={`absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent to-transparent transition-all duration-500 ${
                  isActive ? "via-gold/[0.30]" : "via-gold/[0.06] group-hover:via-gold/[0.15]"
                }`}
              />

              <div
                className={`w-1.5 h-1.5 rounded-full mb-4 transition-all duration-500 ${
                  isActive
                    ? "bg-gold/80 shadow-[0_0_10px_hsl(40_60%_55%/0.5)]"
                    : "bg-gold/20 group-hover:bg-gold/40"
                }`}
              />

              <h3
                className={`font-display text-lg font-medium tracking-wide mb-2 transition-colors duration-300 ${
                  isActive ? "text-foreground" : "text-foreground/70 group-hover:text-foreground/90"
                }`}
              >
                {t(mode.nameKey)}
              </h3>
              <p
                className={`text-sm font-body leading-relaxed transition-colors duration-300 ${
                  isActive ? "text-muted-foreground/80" : "text-muted-foreground/50 group-hover:text-muted-foreground/70"
                }`}
              >
                {t(mode.descKey)}
              </p>
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default EmotionalModeSelector;
