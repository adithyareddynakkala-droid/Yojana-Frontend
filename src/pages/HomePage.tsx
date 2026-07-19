import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Features from '../components/Features';
import HowItWorks from '../components/HowItWorks';
import About from '../components/About';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

interface HomePageProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function HomePage({ currentPage, onNavigate }: HomePageProps) {
  const scrollToHowItWorks = () => {
    document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar currentPage={currentPage} onNavigate={onNavigate} />
      <main>
        <Hero onFindSchemes={() => onNavigate('assistant')} onExploreSchemes={() => onNavigate('all-schemes')} onHowItWorks={scrollToHowItWorks} />
        <Features />
        <HowItWorks />
        <About />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer onNavigate={onNavigate} />
    </div>
  );
}
