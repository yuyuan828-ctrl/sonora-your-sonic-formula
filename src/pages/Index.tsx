import SonoraNav from "@/components/SonoraNav";
import HeroSection from "@/components/HeroSection";
import MainNoteSection from "@/components/MainNoteSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import BottomCTA from "@/components/BottomCTA";
import SonoraFooter from "@/components/SonoraFooter";

const Index = () => {
  return (
    <div className="min-h-screen">
      <SonoraNav />
      <HeroSection />
      <MainNoteSection />
      <HowItWorksSection />
      <BottomCTA />
      <SonoraFooter />
    </div>
  );
};

export default Index;
