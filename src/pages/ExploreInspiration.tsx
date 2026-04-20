import SonoraNav from "@/components/SonoraNav";
import SonoraFooter from "@/components/SonoraFooter";
import ExploreHeader from "@/components/explore/ExploreHeader";
import EmotionalModeSelector from "@/components/explore/EmotionalModeSelector";
import MoodFragments from "@/components/explore/MoodFragments";
import MainNotesExplore from "@/components/explore/MainNotesExplore";
import InspirationSamples from "@/components/explore/InspirationSamples";
import FormulaPanel from "@/components/explore/FormulaPanel";
import { useState } from "react";

export interface CollectedSample {
  id: string;
  title: string;
}

const ExploreInspiration = () => {
  const [selectedMode, setSelectedMode] = useState<string>("mist-glow");
  const [selectedMoods, setSelectedMoods] = useState<string[]>([]);
  const [selectedNote, setSelectedNote] = useState<string | null>(null);
  const [collected, setCollected] = useState<CollectedSample[]>([]);
  const [playingId, setPlayingId] = useState<string | null>(null);

  const toggleMood = (mood: string) => {
    setSelectedMoods((prev) =>
      prev.includes(mood) ? prev.filter((m) => m !== mood) : [...prev, mood]
    );
  };

  const addSample = (sample: CollectedSample) => {
    if (!collected.find((s) => s.id === sample.id)) {
      setCollected((prev) => [...prev, sample]);
    }
  };

  const removeSample = (id: string) => {
    setCollected((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <div className="min-h-screen">
      <SonoraNav />
      <main className="pt-16">
        <ExploreHeader />

        <div className="container">
          <div className="flex gap-8">
            {/* Left: browsing content */}
            <div className="flex-1 min-w-0">
              <EmotionalModeSelector selected={selectedMode} onSelect={setSelectedMode} />
              <MoodFragments selected={selectedMoods} onToggle={toggleMood} />
              <MainNotesExplore selected={selectedNote} onSelect={setSelectedNote} />
              <InspirationSamples
                playingId={playingId}
                onPlay={setPlayingId}
                onAdd={addSample}
                collected={collected}
              />
            </div>

            {/* Right: formula panel */}
            <div className="w-[320px] flex-shrink-0 pt-4">
              <FormulaPanel
                selectedMode={selectedMode}
                selectedMoods={selectedMoods}
                selectedNote={selectedNote}
                collected={collected}
                onRemoveMood={toggleMood}
                onRemoveNote={() => setSelectedNote(null)}
                onRemoveSample={removeSample}
              />
            </div>
          </div>
        </div>
      </main>
      <SonoraFooter />
    </div>
  );
};

export default ExploreInspiration;
