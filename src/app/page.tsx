import Hero from "../Components/Hero";
import About from "../Components/About";
import Events from "../Components/Events";
import LastYearSensation from "../Components/LastYearSensation";
import Sponsors from "../Components/Sponsors";
import Contact from "../Components/Contact";
import Footer from "../Components/Footer";

export default function HomePage() {
  return (
    <>
      <section id="home">
        <Hero />
      </section>

      <section id="about">
        <About />
      </section>

      <section id="events">
        <Events />
      </section>

      <section id="last-year">
        <LastYearSensation />
      </section>

      <section id="sponsors">
        <Sponsors />
      </section>

      <section id="contact">
        <Contact />
      </section>

      <Footer />
    </>
  );
}
