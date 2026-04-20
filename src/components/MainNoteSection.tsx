import { useLanguage } from "@/contexts/LanguageContext";

const directionKeys = [
  { nameKey: "mainNote.ambient", descKey: "mainNote.ambient.desc" },
  { nameKey: "mainNote.electronic", descKey: "mainNote.electronic.desc" },
  { nameKey: "mainNote.cinematic", descKey: "mainNote.cinematic.desc" },
  { nameKey: "mainNote.acoustic", descKey: "mainNote.acoustic.desc" },
  { nameKey: "mainNote.lofi", descKey: "mainNote.lofi.desc" },
  { nameKey: "mainNote.neoclassical", descKey: "mainNote.neoclassical.desc" },
];

const MainNoteSection = () => {
  const { t } = useLanguage();

  return (
    <section className="py-36 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-20 space-y-5">
          <span className="text-xs font-body font-semibold tracking-[0.3em] uppercase text-gold/80">
            {t("mainNote.tag")}
          </span>
          <h2 className="text-4xl font-display font-semibold leading-snug">
            {t("mainNote.title.1")}
            <span className="text-gold-gradient">{t("mainNote.title.2")}</span>
          </h2>
          <p className="text-muted-foreground font-body leading-relaxed max-w-lg mx-auto">
            {t("mainNote.desc")}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-5 max-w-4xl mx-auto">
          {directionKeys.map((dir) => (
            <div
              key={dir.nameKey}
              className="group relative rounded-2xl cursor-pointer transition-all duration-500"
            >
              <div className="absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background: 'linear-gradient(180deg, hsl(40 60% 55% / 0.10), hsl(40 60% 55% / 0.02) 50%, transparent)',
                }}
              />

              <div
                className="relative p-9 rounded-2xl border border-gold/[0.07] transition-all duration-500 group-hover:border-gold/[0.20]"
                style={{
                  background: `
                    linear-gradient(180deg, hsl(220 18% 9% / 0.9), hsl(220 18% 6% / 0.95)),
                    radial-gradient(ellipse at 50% 0%, hsl(40 60% 55% / 0.03), transparent 70%)
                  `,
                  boxShadow: '0 2px 24px hsl(0 0% 0% / 0.25)',
                }}
              >
                <div className="absolute top-0 left-10 right-10 h-px bg-gradient-to-r from-transparent via-gold/[0.10] to-transparent transition-all duration-500 group-hover:via-gold/[0.30]" />

                <div
                  className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background: 'radial-gradient(ellipse at 50% 0%, hsl(40 60% 55% / 0.04), transparent 60%)',
                  }}
                />

                <div className="relative space-y-4">
                  <div className="w-1 h-1 rounded-full bg-gold/30 mb-5 transition-all duration-500 group-hover:bg-gold/70 group-hover:shadow-[0_0_10px_hsl(40_60%_55%/0.4)]" />

                  <h3 className="font-display text-xl font-medium text-foreground/90 transition-colors duration-300 group-hover:text-foreground tracking-wide">
                    {t(dir.nameKey)}
                  </h3>
                  <p className="text-sm font-body text-muted-foreground/60 leading-relaxed transition-colors duration-300 group-hover:text-muted-foreground/80">
                    {t(dir.descKey)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MainNoteSection;
