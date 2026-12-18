import { HashRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { DataProvider, useData } from './context/DataContext';
import { LangProvider, useLang } from './i18n/LangContext';
import Notification from './components/Notification';
import PublicLayout from './layouts/PublicLayout';
import AppLayout from './layouts/AppLayout';

import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import HomePage from './pages/HomePage';
import CommitteePage from './pages/CommitteePage';
import AccountsPage from './pages/AccountsPage';
import LeasePage from './pages/LeasePage';
import TemplesPage from './pages/TemplesPage';
import TempleDetailPage from './pages/TempleDetailPage';
import MeetingsPage from './pages/MeetingsPage';
import GalleryPage from './pages/GalleryPage';
import NoticesPage from './pages/NoticesPage';
import ReportsPage from './pages/ReportsPage';
import NotFoundPage from './pages/NotFoundPage';

function AppRoutes() {
  const { notice, dismissNotice } = useData();
  const { lang } = useLang();

  return (
    <div key={lang} className="contents">
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login/admin" element={<LoginPage mode="admin" />} />
          <Route path="/login/village" element={<LoginPage mode="village" />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        <Route path="/app" element={<AppLayout />}>
          <Route index element={<HomePage />} />
          <Route path="home" element={<HomePage />} />
          <Route path="committee" element={<CommitteePage />} />
          <Route path="accounts" element={<AccountsPage />} />
          <Route path="lease" element={<LeasePage />} />
          <Route path="temples" element={<TemplesPage />} />
          <Route path="temples/:id" element={<TempleDetailPage />} />
          <Route path="meetings" element={<MeetingsPage />} />
          <Route path="gallery" element={<GalleryPage />} />
          <Route path="notices" element={<NoticesPage />} />
          <Route path="reports" element={<ReportsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
      <Notification notice={notice} onDismiss={dismissNotice} />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <LangProvider>
          <HashRouter>
            <AppRoutes />
          </HashRouter>
        </LangProvider>
      </DataProvider>
    </AuthProvider>
  );
}
