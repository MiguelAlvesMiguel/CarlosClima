import Header from "./components/Header";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Services from "./components/Services";
import Brands from "./components/Brands";
import WhyUs from "./components/WhyUs";
import Products from "./components/Products";
import Projects from "./components/Projects";
import Testimonials from "./components/Testimonials";
import ServiceArea from "./components/ServiceArea";
import FinalCTA from "./components/FinalCTA";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

export default function App() {
  return (
    <div className="min-h-screen bg-brand-bg text-brand-navy overflow-x-hidden">
      <Header />
      <Hero />
      <Stats />
      <Services />
      <Brands />
      <WhyUs />
      <Products />
      <Projects />
      <Testimonials />
      <ServiceArea />
      <FinalCTA />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
