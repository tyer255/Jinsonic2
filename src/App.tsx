import { useCallback, useState } from 'react';
import { ActionModals } from './components/ActionModals';
import { BackgroundVideo } from './components/BackgroundVideo';
import { BenefitsSection } from './components/BenefitsSection';
import { DevicesStrip } from './components/DevicesStrip';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { InstallStepsSection } from './components/InstallStepsSection';
import { LegalPagesModal } from './components/LegalPagesModal';
import { LogoCutoutIntro } from './components/LogoCutoutIntro';
import { Navbar, type NavTab } from './components/Navbar';
import type { PlatformId } from './data/downloadData';
import type { LegalPageId } from './data/legalData';
import { getPlatformDownloadSpec } from './utils/platformLogic';

export default function App() {
  const [activeNav, setActiveNav] = useState<NavTab>('download');
  const [selectedPlatform, setSelectedPlatform] = useState<PlatformId>('windows');
  const [setupOpen, setSetupOpen] = useState(false);
  const [wizardStep, setWizardStep] = useState(1);
  const [legalPage, setLegalPage] = useState<LegalPageId | null>(null);
  const [region, setRegion] = useState('India (English)');
  const [introDone, setIntroDone] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  const activeSpec = getPlatformDownloadSpec(selectedPlatform);

  const handleSelectDownloadPlatform = (platform: PlatformId) => {
    setSelectedPlatform(platform);
    setWizardStep(1);
    setSetupOpen(true);
  };

  const handleOpenLegal = (page: LegalPageId) => {
    setLegalPage(page);
    setActiveNav('legal');
  };

  return (
    <div id="top" className="relative min-h-screen bg-[#09090b] text-white">
      {!introDone && <LogoCutoutIntro onComplete={handleIntroComplete} />}
      <BackgroundVideo />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar
          activeNav={activeNav}
          onSelectNav={setActiveNav}
          onOpenLegal={handleOpenLegal}
        />

        <main className="flex-1">
          <HeroSection
            selectedPlatform={selectedPlatform}
            onStartDownload={handleSelectDownloadPlatform}
          />

          <InstallStepsSection
            onSelectStep={(step) => {
              setWizardStep(step);
              setSetupOpen(true);
            }}
          />

          <BenefitsSection />

          <DevicesStrip />
        </main>

        <Footer
          region={region}
          onChangeRegion={setRegion}
          onOpenLegal={handleOpenLegal}
        />
      </div>

      <ActionModals
        open={setupOpen}
        onClose={() => setSetupOpen(false)}
        downloadSpec={activeSpec}
        onSelectPlatform={(platform) => {
          setSelectedPlatform(platform);
          setWizardStep(1);
        }}
        wizardStep={wizardStep}
        onChangeWizardStep={setWizardStep}
      />

      <LegalPagesModal
        activePage={legalPage}
        onSelectPage={setLegalPage}
        onClose={() => {
          setLegalPage(null);
          setActiveNav('download');
        }}
      />
    </div>
  );
}
