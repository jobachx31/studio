import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import HowItWorks from "@/components/landing/HowItWorks";
import Tribes from "@/components/landing/Tribes";
import Gamification from "@/components/landing/Gamification";
import ForCreators from "@/components/landing/ForCreators";
import Testimonials from "@/components/landing/Testimonials";
import AiMotivation from "@/components/landing/AiMotivation";
import Cta from "@/components/landing/Cta";
import Footer from "@/components/landing/Footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <HowItWorks />
        <Tribes />
        <Gamification />
        <ForCreators />
        <Testimonials />
        <AiMotivation />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
