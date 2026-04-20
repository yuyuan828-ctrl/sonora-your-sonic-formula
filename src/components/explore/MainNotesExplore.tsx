import { useLanguage } from "@/contexts/LanguageContext";

interface Props {
  selected: string | null;
  onSelect: (note: string | null) => void;
}

const noteKeys = [
  { name: "Ambient", nameKey: "mainNote.ambient", descKey: "mainNote.ambient.desc" },
  { name: "Electronic", nameKey: "mainNote.electronic", descKey: "mainNote.electronic.desc" },
  { name: "Cinematic", nameKey: "mainNote.cinematic", descKey: "mainNote.cinematic.desc" },
  { name: "Acoustic", nameKey: "mainNote.acoustic", descKey: "mainNote.acoustic.desc" },
  { name: "Lo-Fi", nameKey: "mainNote.lofi", descKey: "mainNote.lofi.desc" },
  { name: "Neo-Classical", nameKey: "mainNote.neoclassical", descKey: "mainNote.neoclassical.desc" },
];

const MainNotesExplore = ({ selected, onSelect }: Props) => {
  const { t } = useLanguage();

  return (
    <section className="pb-20">
      <div className="space-y-8">
        <h3 className="text-xs font-body font-semibold tracking-[0.3em] uppercase text-gold/60">
          {t("explore.mainNotes")}
        </h3>

        <div className="grid grid-cols-3 gap-3">
          {noteKeys.map((note) => {
            const isActive = selected === note.name;
            return (
              <button
                key={note.name}
                onClick={() => onSelect(isActive ? null : note.name)}
                className={`
                  group relative rounded-xl p-5 text-left transition-all duration-500
                  border cursor-pointer
                  ${isActive
                    ? "border-gold/[0.25]"
                    : "border-gold/[0.06] hover:border-gold/[0.18]"
                  }
                `}
                style={{
                  background: isActive
                    ? `
                      linear-gradient(180deg, hsl(220 18% 10%), hsl(220 18% 7%)),
                      radial-gradient(ellipse at 50% 0%, hsl(40 60% 55% / 0.06), transparent 70%)
                    `
                    : 'linear-gradient(180deg, hsl(220 18% 8% / 0.8), hsl(220 18% 6% / 0.9))',
                  boxShadow: isActive
                    ? '0 4px 24px hsl(0 0% 0% / 0.3), 0 0 30px hsl(40 60% 55% / 0.04)'
                    : '0 2px 16px hsl(0 0% 0% / 0.2)',
                }}
              >
                <div
                  className={`absolute top-0 left-4 right-4 h-px bg-gradient-to-r from-transparent to-transparent transition-all duration-500 ${
                    isActive ? "via-gold/[0.25]" : "via-gold/[0.06] group-hover:via-gold/[0.15]"
                  }`}
                />

                <div
                  className={`w-1 h-1 rounded-full mb-3 transition-all duration-500 ${
                    isActive
                      ? "bg-gold/70 shadow-[0_0_8px_hsl(40_60%_55%/0.4)]"
                      : "bg-gold/20 group-hover:bg-gold/40"
                  }`}
                />

                <h4
                  className={`font-display text-base font-medium tracking-wide transition-colors duration-300 ${
                    isActive ? "text-foreground" : "text-foreground/70 group-hover:text-foreground/90"
                  }`}
                >
                  {t(note.nameKey)}
                </h4>
                <p
                  className={`text-xs font-body mt-1.5 leading-relaxed transition-colors duration-300 ${
                    isActive ? "text-muted-foreground/70" : "text-muted-foreground/40 group-hover:text-muted-foreground/60"
                  }`}
                >
                  {t(note.descKey)}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MainNotesExplore;
