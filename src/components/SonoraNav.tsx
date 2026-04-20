import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";
import { useLanguage, type Language } from "@/contexts/LanguageContext";

const navLinks = [
  { labelKey: "nav.home", href: "/" },
  { labelKey: "nav.explore", href: "/explore" },
  { labelKey: "nav.blend", href: "/blend" },
  { labelKey: "nav.works", href: "/works" },
  { labelKey: "nav.refill", href: "/refill" },
];

const langLabels: Record<Language, string> = {
  en: "EN",
  zh: "中文",
};

const SonoraNav = () => {
  const location = useLocation();
  const { language, setLanguage, t } = useLanguage();

  const toggleLang = () => {
    setLanguage(language === "en" ? "zh" : "en");
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-gold-subtle bg-background/80 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="font-display text-xl font-semibold tracking-wider text-gold-gradient">
          Sonora
        </Link>

        <div className="flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.labelKey}
              to={link.href}
              className={`text-sm font-body transition-colors hover:text-foreground ${
                location.pathname === link.href
                  ? "text-foreground"
                  : "text-muted-foreground"
              }`}
            >
              {t(link.labelKey)}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          {/* Language switcher */}
          <button
            onClick={toggleLang}
            className="px-3 py-1.5 rounded-full text-[11px] font-body font-medium tracking-wider border border-gold/15 text-muted-foreground/60 hover:text-gold/70 hover:border-gold/30 hover:bg-gold/5 transition-all"
          >
            {langLabels[language === "en" ? "zh" : "en"]}
          </button>

          <Link to="/login">
            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
              {t("nav.login")}
            </Button>
          </Link>
          <Link to="/signup">
            <Button variant="hero" size="sm">
              {t("nav.signup")}
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default SonoraNav;
