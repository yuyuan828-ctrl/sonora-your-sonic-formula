import SonoraNav from "@/components/SonoraNav";
import SonoraFooter from "@/components/SonoraFooter";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Music, Sparkles } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

type WorkStatus = "In Progress" | "Completed";

interface Work {
  id: string;
  title: string;
  status: WorkStatus;
  mainNote: string;
  emotionalLayer: string;
  moods: string[];
  description: string;
}

const sampleWorks: Work[] = [
  { id: "w1", title: "Velvet Nocturne", status: "In Progress", mainNote: "Cinematic", emotionalLayer: "Night Tide", moods: ["Dreamy", "Melancholic", "Reflective"], description: "A slow-moving piece shaped by moonlit strings and distant echoes." },
  { id: "w2", title: "Golden Drift", status: "Completed", mainNote: "Ambient", emotionalLayer: "Mist Glow", moods: ["Ethereal", "Peaceful"], description: "Warm tones layered with gentle luminous textures." },
  { id: "w3", title: "Ember Reverie", status: "In Progress", mainNote: "Electronic", emotionalLayer: "Spark Pulse", moods: ["Euphoric", "Intense", "Mysterious"], description: "A pulsing exploration of vivid sparks and rhythmic warmth." },
  { id: "w4", title: "Still Waters", status: "Completed", mainNote: "Acoustic", emotionalLayer: "Mist Glow", moods: ["Peaceful", "Nostalgic"], description: "Delicate acoustic forms resting in calm, reflective space." },
  { id: "w5", title: "Phantom Glow", status: "In Progress", mainNote: "Cinematic", emotionalLayer: "Night Tide", moods: ["Mysterious", "Dreamy"], description: "An unfinished vision lingering between shadow and soft radiance." },
  { id: "w6", title: "Aurora Whisper", status: "Completed", mainNote: "Ambient", emotionalLayer: "Mist Glow", moods: ["Hopeful", "Ethereal", "Peaceful"], description: "Light, expansive textures dissolving into gentle silence." },
];

const statusStyles: Record<WorkStatus, string> = {
  "In Progress": "bg-primary/10 text-primary border-primary/20",
  Completed: "bg-emerald-500/10 text-emerald-400/80 border-emerald-500/20",
};

const MyWorks = () => {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<"All" | WorkStatus>("All");
  const [activeNote, setActiveNote] = useState("All");

  const statusFilters: Array<{ key: "All" | WorkStatus; label: string }> = [
    { key: "All", label: t("works.all") },
    { key: "In Progress", label: t("works.inProgress") },
    { key: "Completed", label: t("works.completed") },
  ];

  const noteFilters = [
    t("works.all"), 
    t("mainNote.ambient"), t("mainNote.cinematic"), t("mainNote.electronic"), 
    t("mainNote.acoustic"), t("mainNote.lofi"), t("mainNote.neoclassical"),
  ];
  const noteFilterKeys = ["All", "Ambient", "Cinematic", "Electronic", "Acoustic", "Lo-Fi", "Neo-Classical"];

  const filtered = sampleWorks.filter((w) => {
    const statusMatch = activeFilter === "All" || w.status === activeFilter;
    const noteMatch = activeNote === "All" || w.mainNote === activeNote;
    return statusMatch && noteMatch;
  });

  return (
    <div className="min-h-screen">
      <SonoraNav />
      <main className="pt-20 pb-16">
        <div className="container mb-12">
          <div className="flex items-start justify-between gap-8">
            <div className="space-y-3 max-w-xl">
              <p className="text-[10px] font-body font-semibold tracking-[0.4em] uppercase text-gold/50">
                {t("works.tag")}
              </p>
              <h1 className="font-display text-3xl font-semibold text-foreground/95 tracking-wide">
                {t("works.title")}
              </h1>
              <p className="text-sm font-body text-muted-foreground/50 leading-relaxed">
                {t("works.desc")}
              </p>
            </div>

            <div className="flex-shrink-0 rounded-xl border border-gold/10 bg-card/60 backdrop-blur-sm px-5 py-4 space-y-2.5 min-w-[180px]">
              <p className="text-[9px] font-body tracking-[0.3em] uppercase text-gold/40">
                {t("works.materials")}
              </p>
              <p className="font-display text-2xl font-semibold text-foreground/90">2,400</p>
              <Button
                variant="outline"
                size="sm"
                className="w-full text-[11px] tracking-wider border-gold/15 text-gold/60 hover:text-gold hover:border-gold/30 hover:bg-gold/5"
              >
                {t("works.refill")}
              </Button>
            </div>
          </div>
        </div>

        <div className="container mb-8 space-y-5">
          <div className="flex items-center gap-1">
            {statusFilters.map((f) => (
              <button
                key={f.key}
                onClick={() => setActiveFilter(f.key)}
                className={`px-4 py-1.5 rounded-full text-[11px] font-body font-medium tracking-wider transition-all ${
                  activeFilter === f.key
                    ? "bg-gold/12 text-gold border border-gold/20"
                    : "text-muted-foreground/50 hover:text-muted-foreground/70 border border-transparent"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="space-y-2.5">
            <p className="text-[9px] font-body tracking-[0.3em] uppercase text-muted-foreground/35">
              {t("works.browseByNote")}
            </p>
            <div className="flex items-center gap-1">
              {noteFilterKeys.map((n, i) => (
                <button
                  key={n}
                  onClick={() => setActiveNote(n)}
                  className={`px-4 py-1.5 rounded-full text-[11px] font-body font-medium tracking-wider transition-all ${
                    activeNote === n
                      ? "bg-gold/12 text-gold border border-gold/20"
                      : "text-muted-foreground/50 hover:text-muted-foreground/70 border border-transparent"
                  }`}
                >
                  {noteFilters[i]}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="container">
          <div className="grid grid-cols-3 gap-5">
            {filtered.map((work) => (
              <div
                key={work.id}
                className="group rounded-xl border border-border/60 bg-card/40 backdrop-blur-sm p-6 space-y-4 transition-all hover:border-gold/15 hover:bg-card/60"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-gold/8 flex items-center justify-center">
                      <Music className="w-3.5 h-3.5 text-gold/50" />
                    </div>
                    <h3 className="font-display text-base font-semibold text-foreground/90 tracking-wide">
                      {work.title}
                    </h3>
                  </div>
                  <span
                    className={`text-[9px] font-body font-medium tracking-wider uppercase px-2.5 py-1 rounded-full border ${statusStyles[work.status]}`}
                  >
                    {work.status === "In Progress" ? t("works.inProgress") : t("works.completed")}
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-4">
                    <span className="text-[10px] font-body text-muted-foreground/40 tracking-wider uppercase">
                      {t("works.note")}
                    </span>
                    <span className="text-[11px] font-body text-foreground/60">{work.mainNote}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-[10px] font-body text-muted-foreground/40 tracking-wider uppercase">
                      {t("works.layer")}
                    </span>
                    <span className="text-[11px] font-body text-foreground/60">{work.emotionalLayer}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {work.moods.map((mood) => (
                    <span
                      key={mood}
                      className="text-[9px] font-body tracking-wider text-gold/40 bg-gold/5 border border-gold/8 rounded-full px-2.5 py-0.5"
                    >
                      {mood}
                    </span>
                  ))}
                </div>

                <p className="text-[12px] font-body text-muted-foreground/40 leading-relaxed">
                  {work.description}
                </p>

                <Link to={`/works/${work.id}`}>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full text-[11px] tracking-wider text-gold/50 hover:text-gold hover:bg-gold/5 border border-transparent hover:border-gold/10 transition-all"
                  >
                    {t("works.viewDetails")}
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>

        <div className="container mt-20">
          <div className="text-center space-y-4 max-w-md mx-auto">
            <Sparkles className="w-5 h-5 text-gold/30 mx-auto" />
            <p className="text-sm font-body text-muted-foreground/40 leading-relaxed">
              {t("works.bottomCta")}
            </p>
            <Link to="/explore">
              <Button
                variant="outline"
                className="border-gold/15 text-gold/60 hover:text-gold hover:border-gold/30 hover:bg-gold/5 tracking-wider text-[12px]"
              >
                {t("works.exploreNew")}
              </Button>
            </Link>
          </div>
        </div>
      </main>
      <SonoraFooter />
    </div>
  );
};

export default MyWorks;
