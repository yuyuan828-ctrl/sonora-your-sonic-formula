import { useLanguage } from "@/contexts/LanguageContext";

const ExploreHeader = () => {
  const { t } = useLanguage();

  return (
    <section className="pt-20 pb-12 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gold/[0.03] blur-[120px] rounded-full" />

      <div className="container relative z-10">
        <div className="max-w-2xl space-y-5">
          <span className="text-xs font-body font-semibold tracking-[0.3em] uppercase text-gold/60">
            {t("explore.tag")}
          </span>
          <h1 className="text-5xl lg:text-6xl font-display font-semibold leading-[1.1] tracking-tight">
            {t("explore.title.1")}<span className="text-gold-gradient">{t("explore.title.2")}</span>
          </h1>
          <p className="text-lg font-body text-muted-foreground leading-relaxed max-w-lg">
            {t("explore.desc")}
          </p>
        </div>
      </div>
    </section>
  );
};

export default ExploreHeader;
