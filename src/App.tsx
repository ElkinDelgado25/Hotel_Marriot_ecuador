import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import SocialProof from "./components/SocialProof/SocialProof";
import Properties from "./components/Properties/Properties";
import Tour from "./components/Tour/Tour";
import Agents from "./components/Agents/Agents";
import Process from "./components/Process/Process";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <Header />
      <main id="contenido">
        <Hero />
        <SocialProof />
        <Properties />
        <Tour />
        <Agents />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
