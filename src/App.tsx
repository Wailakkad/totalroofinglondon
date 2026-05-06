import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import Stats from './components/sections/Stats';
import Services from './components/sections/Services';
import WhyUs from './components/sections/WhyUs';
import Process from './components/sections/Process';
import Gallery from './components/sections/Gallery';
import Testimonials from './components/sections/Testimonials';
import ServiceAreas from './components/sections/ServiceAreas';
import CTABanner from './components/sections/CTABanner';
import ChatBot from './components/ChatBot';

export default function App() {
  return (
    <div className="relative font-sans text-brand-primary bg-white selection:bg-brand-accent selection:text-brand-dark overflow-x-hidden">
      <Navbar />
      
      <main>
        <Hero />
        <Stats />
        <Services />
        <WhyUs />
        <Process />
        <Gallery />
        <Testimonials />
        <ServiceAreas />
        <CTABanner />
      </main>

      <Footer />
      <ChatBot />
    </div>
  );
}
