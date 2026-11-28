import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Process from "@/components/Process";
import WhyDHM from "@/components/WhyDHM";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import PremiumPage from "@/components/PremiumPage";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#050606] text-[#F5F5F0]">
      <Navbar />
      <main className="flex-1">
        <PremiumPage showHeroScene={false}>
          <Hero />
          <Stats />
          <Services />
          <Projects />
          <Process />
          <WhyDHM />
          <CTA />
        </PremiumPage>
      </main>
      <Footer />
    </div>
  );
}
