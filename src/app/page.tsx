import HeroSection from "@/components/hero/hero-section";
import FeaturedRequests from "@/components/home/featured-requests";
import HowItWorks from "@/components/home/how-it-works";
import ContactSection from "@/components/home/contact-section";
import Footer from "@/components/home/footer";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <HowItWorks />
      <FeaturedRequests />
      <ContactSection />
      <Footer />
    </main>
  );
}
