import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ChaosProvider } from './context/ChaosContext';
import { useChaos } from './hooks/useChaos';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { PopupManager } from './components/PopupManager';
import { ToastManager } from './components/ToastManager';
import { DemoPanel } from './components/DemoPanel';
import { CookieDisasterBanner } from './components/CookieDisasterBanner';
import { ChaoticBreadcrumbs } from './components/ChaoticBreadcrumbs';
import { FloatingMemeManager } from './components/FloatingMemeManager';
import { InactivityVideoPopup } from './components/InactivityVideoPopup';
import { DisasterTour } from './components/DisasterTour';
import { MiniGameManager } from './components/minigames/MiniGameManager';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { Verification } from './pages/Verification';
import { Application } from './pages/Application';
import { Payment } from './pages/Payment';
import { Processing } from './pages/Processing';
import { CertificatePage } from './pages/CertificatePage';
import { Settings } from './pages/Settings';

function AppShell() {
  const { screenShake } = useChaos();

  return (
    <div
      className={`chaos-bg-pattern ${screenShake ? 'anim-shake' : ''}`}
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Navbar />
      <ChaoticBreadcrumbs />

      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/verification" element={<Verification />} />
          <Route path="/application" element={<Application />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/processing" element={<Processing />} />
          <Route path="/certificate" element={<CertificatePage />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      <Footer />
      <PopupManager />
      <ToastManager />
      <FloatingMemeManager />
      <CookieDisasterBanner />
      <DemoPanel />
      <InactivityVideoPopup />
      <DisasterTour />
      <MiniGameManager />
    </div>
  );
}

export function App() {
  return (
    <ChaosProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </ChaosProvider>
  );
}

export default App;
