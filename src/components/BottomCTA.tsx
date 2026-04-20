import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { Link } from "react-router-dom";

const BottomCTA = () => {
  const { t } = useLanguage();

  return (
    <section className="py-36 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-gold/[0.03] blur-[120px] rounded-full" />

      <div className="container relative z-10">
        <div className="text-center max-w-2xl mx-auto space-y-8">
          <span className="text-xs font-body font-semibold tracking-[0.3em] uppercase text-gold/60">
            {t("cta.tag")}
          </span>
          <h2 className="text-4xl lg:text-5xl font-display font-semibold leading-tight">
            {t("cta.title.1")}
            <span className="text-gold-gradient">{t("cta.title.2")}</span>
          </h2>
          <p className="text-lg font-body text-muted-foreground leading-relaxed max-w-lg mx-auto">
            {t("cta.desc")}
          </p>
          <div className="pt-4">
            <Link to="/explore">
              <Button variant="hero" size="lg" className="text-base px-10">
                {t("cta.button")}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BottomCTA;
