import { Routes, Route, Navigate } from 'react-router-dom';
import { LanguageProvider } from './hooks/useLanguage';
import MainLayout from './layouts/MainLayout';
import HomePage from './pages/HomePage';
import LanguagePage from './pages/LanguagePage';
import ModePage from './pages/ModePage';
import PatientDetailsPage from './pages/PatientDetailsPage';
import UploadImagePage from './pages/UploadImagePage';
import SymptomQuestionsPage from './pages/SymptomQuestionsPage';
import ProcessingPage from './pages/ProcessingPage';
import ResultPage from './pages/ResultPage';
import FacilitiesPage from './pages/FacilitiesPage';
import AppointmentPage from './pages/AppointmentPage';
import ReferralPage from './pages/ReferralPage';
import FollowUpPage from './pages/FollowUpPage';
import HealthWorkerLoginPage from './pages/HealthWorkerLoginPage';
import HealthWorkerDashboardPage from './pages/HealthWorkerDashboardPage';
import HealthWorkerCasePage from './pages/HealthWorkerCasePage';
import PrivacyPage from './pages/PrivacyPage';

function App() {
  return (
    <LanguageProvider>
      <MainLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/language" element={<LanguagePage />} />
          <Route path="/mode" element={<ModePage />} />
          <Route path="/patient-details" element={<PatientDetailsPage />} />
          <Route path="/screening/upload" element={<UploadImagePage />} />
          <Route path="/screening/questions" element={<SymptomQuestionsPage />} />
          <Route path="/screening/processing" element={<ProcessingPage />} />
          <Route path="/screening/result" element={<ResultPage />} />
          <Route path="/facilities" element={<FacilitiesPage />} />
          <Route path="/appointment" element={<AppointmentPage />} />
          <Route path="/referral" element={<ReferralPage />} />
          <Route path="/follow-up" element={<FollowUpPage />} />
          <Route path="/health-worker/login" element={<HealthWorkerLoginPage />} />
          <Route path="/health-worker/dashboard" element={<HealthWorkerDashboardPage />} />
          <Route path="/health-worker/cases/:id" element={<HealthWorkerCasePage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </MainLayout>
    </LanguageProvider>
  );
}

export default App;
