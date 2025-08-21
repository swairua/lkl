import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SermonsSection from "@/components/SermonsSection";
import MinistriesSection from "@/components/MinistriesSection";
import ServiceTimesSection from "@/components/ServiceTimesSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <AboutSection />
      <SermonsSection />
      <MinistriesSection />
      <ServiceTimesSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
