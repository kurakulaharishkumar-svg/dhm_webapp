import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Founders from "@/components/Founders";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import PremiumPage from "@/components/PremiumPage";

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <PremiumPage showHeroScene={false}>
        <Hero />
        <Stats />
        <Services />
        <Projects />
        <Founders />
        <Testimonials />
        <CTA />
      </PremiumPage>
      <Footer />
    </main>
  );
}
