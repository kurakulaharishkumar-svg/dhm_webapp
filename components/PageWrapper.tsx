import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PremiumPage from "@/components/PremiumPage";

interface PageWrapperProps {
  children: React.ReactNode;
}

export default function PageWrapper({ children }: PageWrapperProps) {
  return (
    <>
      <Navbar />
      <main>
        <PremiumPage showHeroScene={false}>{children}</PremiumPage>
      </main>
      <Footer />
    </>
  );
}
