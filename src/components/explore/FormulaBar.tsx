import { Button } from "@/components/ui/button";
import type { CollectedSample } from "@/pages/ExploreInspiration";
import { X } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface Props {
  collected: CollectedSample[];
  onRemove: (id: string) => void;
}

const FormulaBar = ({ collected, onRemove }: Props) => {
  const { t } = useLanguage();

  if (collected.length === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50">
      <div className="absolute -top-8 left-0 right-0 h-8 bg-gradient-to-t from-background/80 to-transparent pointer-events-none" />

      <div
        className="border-t border-gold/[0.12] backdrop-blur-xl"
        style={{
          background: 'linear-gradient(180deg, hsl(220 18% 7% / 0.95), hsl(220 18% 5% / 0.98))',
          boxShadow: '0 -4px 40px hsl(0 0% 0% / 0.4), 0 -1px 0 hsl(40 60% 55% / 0.06)',
        }}
      >
        <div className="container py-4 flex items-center justify-between">
          <div className="flex items-center gap-5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full border border-gold/[0.20] bg-gold/[0.08] flex items-center justify-center">
                <span className="text-xs font-body font-semibold text-gold">
                  {collected.length}
                </span>
              </div>
              <span className="text-sm font-body text-muted-foreground/70">
                {collected.length === 1 ? t("explore.bar.sample") : t("explore.bar.samples")} {t("explore.bar.collected")}
              </span>
            </div>

            <div className="w-px h-5 bg-gold/[0.10]" />

            <div className="flex items-center gap-2">
              {collected.slice(0, 4).map((sample) => (
                <div
                  key={sample.id}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-full border border-gold/[0.10] bg-gold/[0.04]"
                >
                  <span className="text-xs font-body text-foreground/70 truncate max-w-[120px]">
                    {sample.title}
                  </span>
                  <button
                    onClick={() => onRemove(sample.id)}
                    className="text-muted-foreground/40 hover:text-foreground/60 transition-colors cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
              {collected.length > 4 && (
                <span className="text-xs font-body text-muted-foreground/40">
                  +{collected.length - 4} {t("explore.bar.more")}
                </span>
              )}
            </div>
          </div>

          <Button variant="hero" size="sm" className="px-6">
            {t("explore.formula.continue")}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default FormulaBar;
