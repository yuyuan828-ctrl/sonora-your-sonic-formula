import { Play, Pause, Plus, Check } from "lucide-react";
import type { CollectedSample } from "@/pages/ExploreInspiration";
import { useLanguage } from "@/contexts/LanguageContext";

interface Props {
  playingId: string | null;
  onPlay: (id: string | null) => void;
  onAdd: (sample: CollectedSample) => void;
  collected: CollectedSample[];
}

const samples = [
  { id: "s1", title: "Amber Cascades", artist: "Sonora Essentials", duration: "2:34", moods: ["Dreamy", "Gentle"] },
  { id: "s2", title: "Velvet Descent", artist: "Night Archive", duration: "3:12", moods: ["Reflective", "Cinematic"] },
  { id: "s3", title: "Pulse Fragment", artist: "Sonora Essentials", duration: "1:58", moods: ["Intense", "Rhythmic"] },
  { id: "s4", title: "Healing Waters", artist: "Mist Collection", duration: "4:05", moods: ["Healing", "Ethereal"] },
  { id: "s5", title: "Distant Strings", artist: "Night Archive", duration: "3:47", moods: ["Romantic", "Gentle"] },
  { id: "s6", title: "Neon Drift", artist: "Sonora Essentials", duration: "2:21", moods: ["Powerful", "Electronic"] },
  { id: "s7", title: "Morning Resonance", artist: "Mist Collection", duration: "3:30", moods: ["Dreamy", "Healing"] },
  { id: "s8", title: "Obsidian Echo", artist: "Night Archive", duration: "2:55", moods: ["Reflective", "Deep"] },
];

const waveformData = samples.reduce<Record<string, number[]>>((acc, sample) => {
  acc[sample.id] = Array.from({ length: 24 }, (_, i) =>
    6 + Math.abs(Math.sin(i * 0.7 + sample.id.charCodeAt(1) * 0.5)) * 14 +
    Math.abs(Math.cos(i * 1.2 + sample.id.charCodeAt(1))) * 6
  );
  return acc;
}, {});

const InspirationSamples = ({ playingId, onPlay, onAdd, collected }: Props) => {
  const { t } = useLanguage();

  return (
    <section className="pb-32">
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-body font-semibold tracking-[0.3em] uppercase text-gold/60">
            {t("explore.samples")}
          </h3>
          <span className="text-xs font-body text-muted-foreground/40">
            {samples.length} {t("explore.samples.count")}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {samples.map((sample) => {
            const isPlaying = playingId === sample.id;
            const isCollected = collected.some((s) => s.id === sample.id);
            const bars = waveformData[sample.id];

            return (
              <div
                key={sample.id}
                className={`
                  group relative rounded-2xl transition-all duration-500 overflow-hidden
                  border
                  ${isPlaying
                    ? "border-gold/[0.30]"
                    : "border-gold/[0.06] hover:border-gold/[0.18]"
                  }
                `}
                style={{
                  background: isPlaying
                    ? `
                      linear-gradient(180deg, hsl(220 18% 11%), hsl(220 18% 7%)),
                      radial-gradient(ellipse at 20% 50%, hsl(40 60% 55% / 0.05), transparent 60%)
                    `
                    : 'linear-gradient(180deg, hsl(220 18% 8% / 0.7), hsl(220 18% 6% / 0.9))',
                  boxShadow: isPlaying
                    ? '0 6px 40px hsl(0 0% 0% / 0.35), 0 0 60px hsl(40 60% 55% / 0.04)'
                    : '0 2px 16px hsl(0 0% 0% / 0.2)',
                }}
              >
                {isPlaying && (
                  <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-gold/[0.35] to-transparent" />
                )}

                <div className="relative p-5">
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => onPlay(isPlaying ? null : sample.id)}
                      className="flex-shrink-0 relative cursor-pointer"
                    >
                      {isPlaying && (
                        <div className="absolute -inset-2 rounded-full bg-gold/[0.06] blur-md animate-pulse-glow" />
                      )}
                      <div
                        className={`
                          relative w-12 h-12 rounded-full flex items-center justify-center
                          transition-all duration-400 border
                          ${isPlaying
                            ? "border-gold/[0.40] bg-gold/[0.14]"
                            : "border-gold/[0.12] bg-gold/[0.05] group-hover:border-gold/[0.28] group-hover:bg-gold/[0.10]"
                          }
                        `}
                        style={{
                          boxShadow: isPlaying
                            ? '0 0 20px hsl(40 60% 55% / 0.12), inset 0 0 12px hsl(40 60% 55% / 0.06)'
                            : 'none',
                        }}
                      >
                        {isPlaying ? (
                          <Pause className="w-4.5 h-4.5 text-gold" />
                        ) : (
                          <Play className="w-4.5 h-4.5 text-gold/60 ml-0.5 group-hover:text-gold/90 transition-colors duration-300" />
                        )}
                      </div>
                    </button>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-1.5">
                        <h4 className="font-display text-base font-medium text-foreground/90 truncate">
                          {sample.title}
                        </h4>
                        <span className="text-[11px] font-body text-muted-foreground/35 flex-shrink-0 tabular-nums">
                          {sample.duration}
                        </span>
                      </div>
                      <p className="text-xs font-body text-muted-foreground/45 mb-3">
                        {sample.artist}
                      </p>

                      <div className="flex items-end gap-[2px] h-5">
                        {bars.map((h, i) => (
                          <div
                            key={i}
                            className={`w-[2.5px] rounded-full transition-all duration-300 ${
                              isPlaying ? "bg-gold/40" : "bg-gold/[0.12] group-hover:bg-gold/[0.20]"
                            }`}
                            style={{
                              height: `${h}px`,
                              animation: isPlaying
                                ? `pulse-glow ${2 + (i % 3) * 0.5}s ease-in-out infinite ${i * 0.08}s`
                                : 'none',
                            }}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-3 flex-shrink-0">
                      <div className="flex items-center gap-1.5">
                        {sample.moods.map((mood) => (
                          <span
                            key={mood}
                            className="text-[10px] font-body text-muted-foreground/40 px-2.5 py-1 rounded-full border border-gold/[0.06] bg-gold/[0.02]"
                          >
                            {t(`mood.${mood}`) || mood}
                          </span>
                        ))}
                      </div>

                      <button
                        onClick={() => onAdd({ id: sample.id, title: sample.title })}
                        className={`
                          flex items-center gap-1.5 px-3 py-1.5 rounded-full
                          transition-all duration-400 cursor-pointer
                          border text-xs font-body
                          ${isCollected
                            ? "border-gold/[0.30] bg-gold/[0.10] text-gold"
                            : "border-gold/[0.10] text-muted-foreground/50 hover:border-gold/[0.25] hover:bg-gold/[0.06] hover:text-gold/80"
                          }
                        `}
                        style={{
                          boxShadow: isCollected
                            ? '0 0 16px hsl(40 60% 55% / 0.08)'
                            : 'none',
                        }}
                      >
                        {isCollected ? (
                          <>
                            <Check className="w-3 h-3" />
                            <span>{t("explore.added")}</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3 h-3" />
                            <span>{t("explore.collect")}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default InspirationSamples;
