import BookingModal from './components/BookingModal/BookingModal';
import { BookingProvider } from './components/BookingProvider';
import Faq from './components/Faq/Faq';
import FinalCta from './components/FinalCta/FinalCta';
import FloatingButtons from './components/FloatingButtons/FloatingButtons';
import Footer from './components/Footer/Footer';
import Hero from './components/Hero/Hero';
import HowItWorks from './components/HowItWorks/HowItWorks';
import Navbar from './components/Navbar/Navbar';
import Pricing from './components/Pricing/Pricing';
import RevealOnScroll from './components/RevealOnScroll';
import Showcase from './components/Showcase/Showcase';
import Stats from './components/Stats/Stats';
import Testimonials from './components/Testimonials/Testimonials';

export default function Page() {
  return (
    <BookingProvider>
      <Navbar />
      <main id="main">
        <Hero />
        <HowItWorks />
        <Showcase />
        <Testimonials />
        <Stats />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <FloatingButtons />
      <BookingModal />
      <RevealOnScroll />
    </BookingProvider>
  );
}
