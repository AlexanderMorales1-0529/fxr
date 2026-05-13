import Navigation from './Navigation';
import HeroSection from './HeroSection';
import DossierSection from './DossierSection';
import UndergroundSection from './UndergroundSection';
import UplinkSection from './UplinkSection';
import Footer from './Footer';
import SectionDivider from './SectionDivider';
import FilmGrain from './FilmGrain';
import SystemStatus from './SystemStatus';
import CustomCursor from './CustomCursor';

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
