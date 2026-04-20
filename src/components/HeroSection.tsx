import { Button } from "@/components/ui/button";
import HeroVisual from "./HeroVisual";
import { useLanguage } from "@/contexts/LanguageContext";
import { Link } from "react-router-dom";

const HeroSection = () => {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] rounded-full bg-gold/3 blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-gold/2 blur-[100px]" />

      <div className="container relative z-10 flex items-center justify-between gap-16">
        <div className="max-w-xl space-y-8">
          <span className="inline-block text-xs font-body font-semibold tracking-[0.3em] uppercase text-gold">
            {t("hero.tag")}
          </span>

          <h1 className="text-5xl lg:text-6xl font-display font-semibold leading-[1.1] tracking-tight">
            {t("hero.title.1")}
            <span className="text-gold-gradient">{t("hero.title.2")}</span>
          </h1>

          <p className="text-lg font-body text-muted-foreground leading-relaxed max-w-md">
            {t("hero.desc")}
          </p>

          <div className="flex items-center gap-4 pt-2">
            <Link to="/explore">
              <Button variant="hero" size="lg" className="text-base px-8">
                {t("hero.cta.explore")}
              </Button>
            </Link>
            <Link to="/blend">
              <Button variant="hero-outline" size="lg" className="text-base px-8">
                {t("hero.cta.formula")}
              </Button>
            </Link>
          </div>
        </div>

        <div className="flex-shrink-0">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
