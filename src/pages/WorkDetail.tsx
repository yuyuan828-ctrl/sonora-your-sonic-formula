import SonoraNav from "@/components/SonoraNav";
import SonoraFooter from "@/components/SonoraFooter";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Play, Pause, Download, Music, Sparkles } from "lucide-react";
import { useState, useCallback } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

interface WorkData {
  id: string;
  title: string;
  tagline: string;
  status: "In Progress" | "Completed";
  scene: string;
  mainNote: string;
  moods: string[];
  inspirationSamples: string[];
  blendDepth: number;
  notes: string;
  duration: string;
}

const worksData: Record<string, WorkData> = {
  w1: { id: "w1", title: "Velvet Nocturne", tagline: "A slow-moving piece shaped by moonlit strings and distant echoes.", status: "In Progress", scene: "Night Tide", mainNote: "Cinematic", moods: ["Dreamy", "Melancholic", "Reflective"], inspirationSamples: ["Midnight Aria", "Distant Bells"], blendDepth: 72, notes: "This piece was born from a late evening session, layering deep orchestral textures with ambient field recordings. The intention is to evoke the feeling of walking through a moonlit city — melancholic yet quietly beautiful.", duration: "4:32" },
  w2: { id: "w2", title: "Golden Drift", tagline: "Warm tones layered with gentle luminous textures.", status: "Completed", scene: "Mist Glow", mainNote: "Ambient", moods: ["Ethereal", "Peaceful"], inspirationSamples: ["Morning Haze", "Silk Thread"], blendDepth: 45, notes: "A gentle, expansive piece designed to feel like sunlight filtering through mist. Each layer was carefully placed to breathe slowly, creating a sense of spacious warmth.", duration: "3:48" },
  w3: { id: "w3", title: "Ember Reverie", tagline: "A pulsing exploration of vivid sparks and rhythmic warmth.", status: "In Progress", scene: "Spark Pulse", mainNote: "Electronic", moods: ["Euphoric", "Intense", "Mysterious"], inspirationSamples: ["Voltage Rise", "Flicker Beat"], blendDepth: 88, notes: "An energetic piece driven by layered synth pulses and textured percussion. The goal is to capture the feeling of creative fire — intense but controlled, like embers glowing in darkness.", duration: "5:14" },
  w4: { id: "w4", title: "Still Waters", tagline: "Delicate acoustic forms resting in calm, reflective space.", status: "Completed", scene: "Mist Glow", mainNote: "Acoustic", moods: ["Peaceful", "Nostalgic"], inspirationSamples: ["Wooden Echo", "Rain on Glass"], blendDepth: 30, notes: "A quiet acoustic sketch built around fingerpicked guitar and soft piano. It draws from memories of still mornings and the sound of rain against windows.", duration: "3:15" },
  w5: { id: "w5", title: "Phantom Glow", tagline: "An unfinished vision lingering between shadow and soft radiance.", status: "In Progress", scene: "Night Tide", mainNote: "Cinematic", moods: ["Mysterious", "Dreamy"], inspirationSamples: ["Ghost Light", "Velvet Shadow"], blendDepth: 60, notes: "Still forming — this piece explores the boundary between presence and absence, using sparse orchestral gestures and deep reverb spaces.", duration: "2:58" },
  w6: { id: "w6", title: "Aurora Whisper", tagline: "Light, expansive textures dissolving into gentle silence.", status: "Completed", scene: "Mist Glow", mainNote: "Ambient", moods: ["Hopeful", "Ethereal", "Peaceful"], inspirationSamples: ["First Light", "Cloud Drift"], blendDepth: 52, notes: "A luminous ambient piece inspired by the first moments of dawn. Layers of synthesized choir and shimmering pads dissolve gently into silence.", duration: "4:05" },
};

const statusStyles: Record<string, string> = {
  "In Progress": "bg-primary/10 text-primary border-primary/20",
  Completed: "bg-emerald-500/10 text-emerald-400/80 border-emerald-500/20",
};

const WorkDetail = () => {
  const { t } = useLanguage();
  const { id } = useParams<{ id: string }>();
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState([0]);

  const work = id ? worksData[id] : null;
  const togglePlay = useCallback(() => setIsPlaying((p) => !p), []);

  if (!work) {
    return (
      <div className="min-h-screen">
        <SonoraNav />
        <main className="pt-20 pb-16">
          <div className="container text-center py-32 space-y-4">
            <p className="font-display text-xl text-foreground/80">{t("detail.notFound")}</p>
            <Link to="/works">
              <Button variant="outline" className="border-gold/15 text-gold/60 hover:text-gold hover:border-gold/30 hover:bg-gold/5 tracking-wider text-[12px]">
                {t("detail.returnToWorks")}
              </Button>
            </Link>
          </div>
        </main>
        <SonoraFooter />
      </div>
    );
  }

  const progressMinutes = Math.floor((progress[0] / 100) * parseDuration(work.duration));
  const progressFormatted = formatTime(progressMinutes);

  return (
    <div className="min-h-screen">
      <SonoraNav />
      <main className="pt-20 pb-16">
        <div className="container mb-14">
          <Link to="/works" className="inline-flex items-center gap-2 text-[11px] font-body tracking-wider text-muted-foreground/50 hover:text-gold/60 transition-colors mb-8">
            <ArrowLeft className="w-3.5 h-3.5" />
            {t("detail.back")}
          </Link>

          <div className="flex items-start justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <p className="text-[10px] font-body font-semibold tracking-[0.4em] uppercase text-gold/50">{t("detail.tag")}</p>
              <h1 className="font-display text-4xl font-semibold text-foreground/95 tracking-wide">{work.title}</h1>
              <p className="text-sm font-body text-muted-foreground/50 leading-relaxed italic">{work.tagline}</p>
            </div>
            <span className={`flex-shrink-0 text-[9px] font-body font-medium tracking-wider uppercase px-3 py-1.5 rounded-full border ${statusStyles[work.status]}`}>
              {work.status === "In Progress" ? t("works.inProgress") : t("works.completed")}
            </span>
          </div>
        </div>

        <div className="container mb-16">
          <div className="rounded-2xl border border-border/60 bg-card/40 backdrop-blur-sm p-8 space-y-6">
            <div className="flex items-center gap-3 mb-2">
              <Music className="w-4 h-4 text-gold/40" />
              <span className="text-[10px] font-body font-semibold tracking-[0.3em] uppercase text-gold/50">{t("detail.preview")}</span>
            </div>

            <div className="relative h-20 rounded-xl bg-secondary/30 overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center gap-[3px] px-8">
                {Array.from({ length: 60 }).map((_, i) => {
                  const height = 12 + Math.sin(i * 0.4) * 18 + Math.cos(i * 0.7) * 12;
                  const filled = (i / 60) * 100 <= progress[0];
                  return (
                    <div key={i} className="flex-1 rounded-full transition-colors duration-200" style={{ height: `${height}%`, minWidth: 2, background: filled ? "hsl(var(--gold) / 0.6)" : "hsl(var(--muted-foreground) / 0.15)" }} />
                  );
                })}
              </div>
            </div>

            <div className="flex items-center gap-6">
              <button onClick={togglePlay} className="w-12 h-12 rounded-full border border-gold/20 bg-gold/8 flex items-center justify-center hover:bg-gold/15 hover:border-gold/30 transition-all">
                {isPlaying ? <Pause className="w-5 h-5 text-gold/80" /> : <Play className="w-5 h-5 text-gold/80 ml-0.5" />}
              </button>

              <div className="flex-1 space-y-2">
                <Slider value={progress} onValueChange={setProgress} max={100} step={1} className="w-full" />
                <div className="flex justify-between text-[10px] font-body text-muted-foreground/40 tracking-wider">
                  <span>{progressFormatted}</span>
                  <span>{work.duration}</span>
                </div>
              </div>

              <Button variant="ghost" size="icon" className="text-muted-foreground/40 hover:text-gold/60">
                <Download className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className="container mb-16">
          <div className="rounded-2xl border border-border/60 bg-card/40 backdrop-blur-sm p-8 space-y-8">
            <div className="flex items-center gap-3">
              <Sparkles className="w-4 h-4 text-gold/40" />
              <span className="text-[10px] font-body font-semibold tracking-[0.3em] uppercase text-gold/50">{t("detail.formula")}</span>
            </div>

            <div className="grid grid-cols-2 gap-x-16 gap-y-6">
              <FormulaRow label={t("detail.scene")} value={work.scene} />
              <FormulaRow label={t("detail.mainNote")} value={work.mainNote} />
              <FormulaRow label={t("detail.blendDepth")} value={`${work.blendDepth}%`} />
              <div className="space-y-2">
                <span className="text-[10px] font-body text-muted-foreground/40 tracking-wider uppercase">{t("detail.inspirationSamples")}</span>
                <div className="flex flex-wrap gap-2">
                  {work.inspirationSamples.map((s) => (
                    <span key={s} className="text-[11px] font-body text-foreground/60 bg-secondary/40 border border-border/40 rounded-full px-3 py-1">{s}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <span className="text-[10px] font-body text-muted-foreground/40 tracking-wider uppercase">{t("detail.moodFragments")}</span>
              <div className="flex flex-wrap gap-2">
                {work.moods.map((mood) => (
                  <span key={mood} className="text-[10px] font-body tracking-wider text-gold/50 bg-gold/5 border border-gold/10 rounded-full px-3 py-1">{mood}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="container mb-20">
          <div className="rounded-2xl border border-border/60 bg-card/40 backdrop-blur-sm p-8 space-y-4">
            <span className="text-[10px] font-body font-semibold tracking-[0.3em] uppercase text-gold/50">{t("detail.notes")}</span>
            <p className="text-[13px] font-body text-muted-foreground/50 leading-[1.8] max-w-2xl">{work.notes}</p>
          </div>
        </div>

        <div className="container">
          <div className="flex items-center justify-center gap-4">
            <Link to="/works">
              <Button variant="outline" className="border-gold/15 text-gold/60 hover:text-gold hover:border-gold/30 hover:bg-gold/5 tracking-wider text-[12px]">
                {t("detail.returnToWorks")}
              </Button>
            </Link>
            <Link to="/explore">
              <Button variant="outline" className="border-gold/15 text-gold/60 hover:text-gold hover:border-gold/30 hover:bg-gold/5 tracking-wider text-[12px]">
                {t("detail.exploreNew")}
              </Button>
            </Link>
          </div>
        </div>
      </main>
      <SonoraFooter />
    </div>
  );
};

const FormulaRow = ({ label, value }: { label: string; value: string }) => (
  <div className="space-y-1.5">
    <span className="text-[10px] font-body text-muted-foreground/40 tracking-wider uppercase">{label}</span>
    <p className="text-[13px] font-body text-foreground/70">{value}</p>
  </div>
);

function parseDuration(dur: string): number {
  const [m, s] = dur.split(":").map(Number);
  return m * 60 + s;
}

function formatTime(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export default WorkDetail;
