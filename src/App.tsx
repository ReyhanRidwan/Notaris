import { ContactSection } from './components/ContactSection';
import { DocumentsSection } from './components/DocumentsSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProfileSection } from './components/ProfileSection';
import { ServicesSection } from './components/ServicesSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FCFBF8] text-[#171614]">
      <Header />
      <main>
        <Hero />
        <ProfileSection />
        <ServicesSection />
        <DocumentsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
