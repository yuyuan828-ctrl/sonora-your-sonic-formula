import { useLanguage } from "@/contexts/LanguageContext";

const SonoraFooter = () => {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-gold-subtle py-12">
      <div className="container flex items-center justify-between">
        <span className="font-display text-sm tracking-wider text-gold-gradient">{t("footer.brand")}</span>
        <span className="text-xs font-body text-muted-foreground">
          {t("footer.copy")}
        </span>
      </div>
    </footer>
  );
};

export default SonoraFooter;
