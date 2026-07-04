import HeroSection from "@/components/hero/HeroSection";
import ServicesSection from "@/components/services/ServicesSection";
import ProjectsSection from "@/components/projects/ProjectsSection";
import PricingSection from "@/components/pricing/PricingSection";
import ClientSandbox from "@/components/sandbox/ClientSandbox";

export default function Home() {
  return (
    <main className="relative bg-void-black text-polar-white">
      <HeroSection />
      <ServicesSection />
      <ProjectsSection />
      <ClientSandbox />
      <PricingSection />
    </main>
  );
}
