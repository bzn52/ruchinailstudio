import { useCallback, useState } from "react";
import { LazyMotion, domAnimation } from "framer-motion";
import { GrainOverlay, Intro, INTRO_ENABLED } from "./components/ui";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import About from "./components/About";
import Booking from "./components/Booking";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";
import CookieBanner from "./components/CookieBanner";
import Makeup from "./components/Makeup";

/** Ruchi Nail Studio - single-page nail studio site.
 *  All editable content lives in src/config.js. */
export default function App() {
  const [introDone, setIntroDone] = useState(!INTRO_ENABLED);
  const [preselected, setPreselected] = useState<{
    service: string;
    key: number;
  } | null>(null);

  const handleBook = useCallback(
    (service: string) => setPreselected({ service, key: Date.now() }),
    [],
  );

  return (
    <LazyMotion features={domAnimation}>
      {/* Skip link: first thing keyboard users reach; jumps past the navbar */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-cream focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-wine"
      >
        Skip to content
      </a>
      {!introDone && <Intro done={() => setIntroDone(true)} />}
      <GrainOverlay />
      <Navbar />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <Marquee />
        <Services onBook={handleBook} />
        <Gallery />
        <Makeup />
        <About />
        <Marquee />
        <Booking preselected={preselected} />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
      <CookieBanner />
    </LazyMotion>
  );
}
