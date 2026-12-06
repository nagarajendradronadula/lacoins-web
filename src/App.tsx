import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { WhoWeServePage } from './pages/WhoWeServePage';
import { ImmigrationHubPage } from './pages/ImmigrationHubPage';
import { OffersPage } from './pages/OffersPage';
import { AboutTeamPage } from './pages/AboutTeamPage';
import { TeamPage } from './pages/TeamPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { InsightsPage } from './pages/InsightsPage';
import { ContactPage } from './pages/ContactPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col bg-ivory text-ink">
        <Navbar />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:slug" element={<ServiceDetailPage />} />
            <Route path="/who-we-serve" element={<WhoWeServePage />} />
            <Route path="/who-we-serve/:audience" element={<WhoWeServePage />} />
            <Route path="/immigration-visa" element={<ImmigrationHubPage />} />
            <Route path="/offers" element={<OffersPage />} />
            <Route path="/about" element={<AboutTeamPage />} />
            <Route path="/teams" element={<TeamPage />} />
            <Route path="/reviews" element={<ReviewsPage />} />
            <Route path="/insights" element={<InsightsPage />} />
            <Route path="/contact" element={<ContactPage />} />

            {/* Clean aliases for legacy lacoins.org URLs */}
            <Route path="/our-offers" element={<Navigate to="/offers" replace />} />
            <Route path="/about-us" element={<Navigate to="/about" replace />} />
            <Route path="/customer-reviews" element={<Navigate to="/reviews" replace />} />
            <Route path="/blogs" element={<Navigate to="/insights" replace />} />
            <Route path="/contact-us" element={<Navigate to="/contact" replace />} />
            <Route path="/outsourcing" element={<Navigate to="/services/outsourcing" replace />} />
            <Route path="/office-365-migration" element={<Navigate to="/services/office-365-migration" replace />} />
            <Route path="/cybersecurity-2" element={<Navigate to="/services/cybersecurity" replace />} />
            <Route path="/computer-maintenance" element={<Navigate to="/services/computer-maintenance" replace />} />
            <Route path="/microsoft-azure" element={<Navigate to="/services/microsoft-azure" replace />} />
            <Route path="/student-visa" element={<Navigate to="/services/student-visa" replace />} />
            <Route path="/pr-visa" element={<Navigate to="/services/pr-visa" replace />} />
            <Route path="/work-visa-2" element={<Navigate to="/services/work-visa" replace />} />
            <Route path="/it-consulting" element={<Navigate to="/services/it-consulting" replace />} />

            <Route path="*" element={<HomePage />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
