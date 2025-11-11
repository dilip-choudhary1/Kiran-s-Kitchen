import { Toaster } from 'sonner@2.0.3';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TodaysSpecial } from './components/TodaysSpecial';
import { Menu } from './components/Menu';
import { TiffinService } from './components/TiffinService';
import { AboutUs } from './components/AboutUs';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Toaster position="top-right" richColors />
      <Navbar />
      <main>
        <Hero />
        <TodaysSpecial />
        <Menu />
        <TiffinService />
        <AboutUs />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
