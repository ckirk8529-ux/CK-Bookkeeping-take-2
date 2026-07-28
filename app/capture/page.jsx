import Nav from "../../components/Nav";
import Hero from "../../components/Hero";
import Marquee from "../../components/Marquee";
import Services from "../../components/Services";
import CatchUp from "../../components/CatchUp";
import Process from "../../components/Process";
import Pricing from "../../components/Pricing";
import About from "../../components/About";
import Faq from "../../components/Faq";
import Contact from "../../components/Contact";
import Footer from "../../components/Footer";
import { StaticModeProvider } from "../../components/motion";

export const metadata = {
  robots: { index: false, follow: false },
};

/* Animation-free render of the exact same page, for screenshot tooling and
   automated audits. Not linked from anywhere; real visitors use "/". */
export default function CapturePage() {
  return (
    <StaticModeProvider value={true}>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <CatchUp />
        <Process />
        <Pricing />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </StaticModeProvider>
  );
}
