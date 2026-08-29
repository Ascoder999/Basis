import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import MetricsTicker from "@/components/MetricsTicker";
import Features from "@/components/Features";
import Process from "@/components/Process";
import Proof from "@/components/Proof";
import CTAFooter from "@/components/CTAFooter";

export default function Home() {
  return (
    <main className="relative">
      <Nav />
      <Hero />
      <MetricsTicker />
      <Features />
      <Process />
      <Proof />
      <CTAFooter />
    </main>
  );
}
