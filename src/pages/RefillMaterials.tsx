import SonoraNav from "@/components/SonoraNav";
import SonoraFooter from "@/components/SonoraFooter";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Sparkles, Layers, Gem, Crown } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const materialsBalance = 240;

const RefillMaterials = () => {
  const { t } = useLanguage();

  const packs = [
    { nameKey: "refill.basic", descKey: "refill.basic.desc", amount: 100, price: "$4.99", icon: Layers },
    { nameKey: "refill.advanced", descKey: "refill.advanced.desc", amount: 350, price: "$12.99", icon: Gem, featured: true },
    { nameKey: "refill.full", descKey: "refill.full.desc", amount: 800, price: "$24.99", icon: Crown },
  ];

  return (
    <div className="min-h-screen">
      <SonoraNav />
      <main className="pt-20 pb-16">
        <div className="container mb-14">
          <div className="max-w-2xl space-y-4">
            <p className="text-[10px] font-body font-semibold tracking-[0.4em] uppercase text-gold/50">{t("refill.tag")}</p>
            <h1 className="font-display text-4xl font-semibold text-foreground/95 tracking-wide">{t("refill.title")}</h1>
            <p className="text-sm font-body text-muted-foreground/50 leading-relaxed">{t("refill.desc")}</p>
          </div>
        </div>

        <div className="container mb-16">
          <div className="rounded-2xl border border-border/60 bg-card/40 backdrop-blur-sm p-8 max-w-lg">
            <div className="flex items-center gap-3 mb-5">
              <Sparkles className="w-4 h-4 text-gold/40" />
              <span className="text-[10px] font-body font-semibold tracking-[0.3em] uppercase text-gold/50">{t("refill.balance")}</span>
            </div>
            <p className="font-display text-5xl font-semibold text-foreground/90 tracking-wide mb-3">{materialsBalance}</p>
            <p className="text-[12px] font-body text-muted-foreground/40 leading-relaxed">{t("refill.balanceDesc")}</p>
          </div>
        </div>

        <div className="container mb-16">
          <div className="max-w-xl space-y-3">
            <span className="text-[10px] font-body font-semibold tracking-[0.3em] uppercase text-gold/50">{t("refill.howTitle")}</span>
            <p className="text-[13px] font-body text-muted-foreground/45 leading-[1.8]">{t("refill.howDesc")}</p>
          </div>
        </div>

        <div className="container mb-20">
          <div className="mb-8">
            <span className="text-[10px] font-body font-semibold tracking-[0.3em] uppercase text-gold/50">{t("refill.options")}</span>
          </div>

          <div className="grid grid-cols-3 gap-6">
            {packs.map((pack) => {
              const Icon = pack.icon;
              return (
                <div
                  key={pack.nameKey}
                  className={`rounded-2xl border bg-card/40 backdrop-blur-sm p-8 flex flex-col transition-all hover:border-gold/25 ${
                    pack.featured ? "border-gold/20 shadow-[0_0_40px_-12px_hsl(var(--gold)/0.12)]" : "border-border/60"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${pack.featured ? "bg-gold/10" : "bg-secondary/40"}`}>
                      <Icon className={`w-4 h-4 ${pack.featured ? "text-gold/60" : "text-muted-foreground/40"}`} />
                    </div>
                    {pack.featured && (
                      <span className="text-[9px] font-body font-medium tracking-[0.3em] uppercase text-gold/50">{t("refill.popular")}</span>
                    )}
                  </div>

                  <h3 className="font-display text-lg font-medium text-foreground/85 tracking-wide mb-2">{t(pack.nameKey)}</h3>
                  <p className="text-[12px] font-body text-muted-foreground/40 leading-relaxed mb-6">{t(pack.descKey)}</p>

                  <div className="mt-auto space-y-5">
                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-2xl font-semibold text-foreground/90">{pack.amount}</span>
                      <span className="text-[11px] font-body text-muted-foreground/35">{t("refill.materials")}</span>
                    </div>
                    <p className="text-sm font-body text-foreground/60">{pack.price}</p>
                    <Button
                      variant="outline"
                      className={`w-full tracking-wider text-[11px] ${
                        pack.featured
                          ? "border-gold/25 text-gold/70 hover:text-gold hover:border-gold/40 hover:bg-gold/5"
                          : "border-gold/15 text-gold/50 hover:text-gold/70 hover:border-gold/25 hover:bg-gold/5"
                      }`}
                    >
                      {t("refill.refillPack")}
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="container">
          <div className="text-center space-y-4">
            <p className="text-[12px] font-body text-muted-foreground/35 leading-relaxed max-w-md mx-auto">{t("refill.bottom")}</p>
            <Link to="/explore">
              <Button variant="outline" className="border-gold/15 text-gold/50 hover:text-gold/70 hover:border-gold/25 hover:bg-gold/5 tracking-wider text-[11px]">
                {t("refill.continue")}
              </Button>
            </Link>
          </div>
        </div>
      </main>
      <SonoraFooter />
    </div>
  );
};

export default RefillMaterials;
