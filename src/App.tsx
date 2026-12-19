import { useCallback, useState } from "react";
import { GrainOverlay, Intro } from "./components/ui";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import About from "./components/About";
import Booking from "./components/Booking";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";

/** R Nail Studio — single-page luxury nail studio site.
 *  All editable content lives in src/config.js. */
export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [preselected, setPreselected] = useState<{
    service: string;
    key: number;
  } | null>(null);

  const handleBook = useCallback(
    (service: string) => setPreselected({ service, key: Date.now() }),
    [],
  );

  return (
    <>
      {!introDone && <Intro done={() => setIntroDone(true)} />}
      <GrainOverlay />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Services onBook={handleBook} />
        <Gallery />
        <About />
        <Marquee />
        <Booking preselected={preselected} />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
