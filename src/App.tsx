import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { TimelineSection } from './components/TimelineSection';
import { ProjectsSection } from './components/ProjectsSection';
import { StackSection } from './components/StackSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactFooter } from './components/ContactFooter';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#EEEEEE] text-[#3D3D3D]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <AboutSection />
        <TimelineSection />
        <ProjectsSection />
        <StackSection />
        <CertificationsSection />
      </main>
      <ContactFooter />
    </div>
  );
}
