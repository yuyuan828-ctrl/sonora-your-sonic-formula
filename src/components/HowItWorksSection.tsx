import { useLanguage } from "@/contexts/LanguageContext";

const HowItWorksSection = () => {
  const { t } = useLanguage();

  const steps = [
    { number: "01", titleKey: "how.step1.title", descKey: "how.step1.desc" },
    { number: "02", titleKey: "how.step2.title", descKey: "how.step2.desc" },
    { number: "03", titleKey: "how.step3.title", descKey: "how.step3.desc" },
    { number: "04", titleKey: "how.step4.title", descKey: "how.step4.desc" },
  ];

  return (
    <section className="py-36 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-24 space-y-5">
          <span className="text-xs font-body font-semibold tracking-[0.3em] uppercase text-gold/80">
            {t("how.tag")}
          </span>
          <h2 className="text-4xl font-display font-semibold leading-snug">
            {t("how.title.1")}<span className="text-gold-gradient">{t("how.title.2")}</span>{t("how.title.3")}
          </h2>
        </div>

        <div className="max-w-5xl mx-auto relative">
          <div className="absolute top-[28px] left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-gold/[0.12] to-transparent" />

          <div className="grid grid-cols-4 gap-12">
            {steps.map((step) => (
              <div key={step.number} className="relative text-center">
                <div className="relative inline-flex flex-col items-center mb-8">
                  <div className="absolute -inset-3 rounded-full bg-gold/[0.04] blur-lg" />
                  <div
                    className="relative w-14 h-14 rounded-full flex items-center justify-center border border-gold/[0.15]"
                    style={{
                      background: 'radial-gradient(circle at 50% 40%, hsl(40 60% 55% / 0.08), hsl(220 18% 6% / 0.9) 70%)',
                    }}
                  >
                    <span className="font-display text-sm font-medium text-gold/70 tracking-wider">
                      {step.number}
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="font-display text-lg font-medium text-foreground/90 tracking-wide">
                    {t(step.titleKey)}
                  </h3>
                  <p className="text-sm font-body text-muted-foreground/60 leading-relaxed max-w-[200px] mx-auto">
                    {t(step.descKey)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
