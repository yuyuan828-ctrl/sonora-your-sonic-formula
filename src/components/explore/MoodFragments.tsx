import { useLanguage } from "@/contexts/LanguageContext";

interface Props {
  selected: string[];
  onToggle: (mood: string) => void;
}

const moods = [
  "Dreamy", "Healing", "Romantic", "Gentle", "Ethereal", "Intense", "Reflective", "Powerful",
];

const MoodFragments = ({ selected, onToggle }: Props) => {
  const { t } = useLanguage();

  return (
    <section className="pb-16">
      <div className="space-y-6">
        <h3 className="text-xs font-body font-semibold tracking-[0.3em] uppercase text-gold/60">
          {t("explore.moods")}
        </h3>
        <div className="flex flex-wrap gap-3">
          {moods.map((mood) => {
            const isActive = selected.includes(mood);
            return (
              <button
                key={mood}
                onClick={() => onToggle(mood)}
                className={`
                  relative px-5 py-2.5 rounded-full text-sm font-body font-medium
                  transition-all duration-400 cursor-pointer
                  border
                  ${isActive
                    ? "border-gold/[0.30] text-foreground"
                    : "border-gold/[0.08] text-muted-foreground/70 hover:border-gold/[0.18] hover:text-foreground/80"
                  }
                `}
                style={{
                  background: isActive
                    ? 'linear-gradient(180deg, hsl(40 60% 55% / 0.10), hsl(40 60% 55% / 0.04))'
                    : 'linear-gradient(180deg, hsl(220 18% 9% / 0.6), hsl(220 18% 7% / 0.8))',
                  boxShadow: isActive
                    ? '0 0 20px hsl(40 60% 55% / 0.08)'
                    : 'none',
                }}
              >
                {t(`mood.${mood}`)}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MoodFragments;
