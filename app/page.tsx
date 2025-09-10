import HeroSection from "@/components/hero-section";
import ServicesSection from "@/components/services-section";
import AboutSection from "@/components/about-section";
import PricingSection from "@/components/pricing-section";
import ProcessSection from "@/components/process-section";
import { Layout } from "@/components/common/layout";
import TeamSection from "@/components/testimonial-section";
import Stats from "@/components/stats";
import FAQ from "@/components/faq";
import ContactSection from "@/components/contact-section";

export default function HomePage() {
  return (
    <Layout>
      <HeroSection />
      <ServicesSection />
      <PricingSection />
      <AboutSection />
      <ProcessSection />
      <TeamSection/>
      <Stats/>
      <FAQ/>
      <ContactSection/>
    </Layout>
  );
}
