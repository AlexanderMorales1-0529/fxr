import Navigation from '../components/fixer/Navigation';
import HeroSection from '../components/fixer/HeroSection';
import DossierSection from '../components/fixer/DossierSection';
import UndergroundSection from '../components/fixer/UndergroundSection';
import UplinkSection from '../components/fixer/UplinkSection';
import Footer from '../components/fixer/Footer';
import SectionDivider from '../components/fixer/SectionDivider';
import FilmGrain from '../components/fixer/FilmGrain';
import SystemStatus from '../components/fixer/SystemStatus';
import CustomCursor from '../components/fixer/CustomCursor';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-obsidian text-phosphor">
      <CustomCursor />
      <FilmGrain />
      <Navigation />
      <HeroSection />
      <SectionDivider label="// CASE ARCHIVE" />
      <DossierSection />
      <SectionDivider label="// NODE MAP" />
      <UndergroundSection />
      <SectionDivider label="// SECURE CHANNEL" />
      <UplinkSection />
      <Footer />
      <SystemStatus />
    </div>
  );
}
