import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CityDataProvider } from './context/CityDataContext';
import { ThemeProvider } from './context/ThemeContext';
import { Layout } from './components/layout/Layout';
import { ProtectedRoute, PublicOnlyRoute } from './components/auth/ProtectedRoute';
import { Skeleton } from './components/ui';

// Lazy-loaded routes for optimal performance
const HomePage = lazy(() => import('./pages/HomePage').then(m => ({ default: m.HomePage })));
const GovernmentDashboard = lazy(() => import('./pages/GovernmentDashboard').then(m => ({ default: m.GovernmentDashboard })));
const CitizenDashboard = lazy(() => import('./pages/CitizenDashboard').then(m => ({ default: m.CitizenDashboard })));
const AIAssistantPage = lazy(() => import('./pages/AIAssistantPage').then(m => ({ default: m.AIAssistantPage })));
const ComplaintPortalPage = lazy(() => import('./pages/ComplaintPortalPage').then(m => ({ default: m.ComplaintPortalPage })));
const AnalyticsPage = lazy(() => import('./pages/AnalyticsPage').then(m => ({ default: m.AnalyticsPage })));
const TrafficMonitoringPage = lazy(() => import('./pages/TrafficMonitoringPage').then(m => ({ default: m.TrafficMonitoringPage })));
const WasteManagementPage = lazy(() => import('./pages/WasteManagementPage').then(m => ({ default: m.WasteManagementPage })));
const FloodPredictionPage = lazy(() => import('./pages/FloodPredictionPage').then(m => ({ default: m.FloodPredictionPage })));
const EmergencyCenterPage = lazy(() => import('./pages/EmergencyCenterPage').then(m => ({ default: m.EmergencyCenterPage })));
const LoginPage = lazy(() => import('./pages/LoginPage').then(m => ({ default: m.LoginPage })));
const RegisterPage = lazy(() => import('./pages/RegisterPage').then(m => ({ default: m.RegisterPage })));
const ProfilePage = lazy(() => import('./pages/ProfilePage').then(m => ({ default: m.ProfilePage })));
const SettingsPage = lazy(() => import('./pages/SettingsPage').then(m => ({ default: m.SettingsPage })));
const AboutPage = lazy(() => import('./pages/StaticPages').then(m => ({ default: m.AboutPage })));
const FeaturesPage = lazy(() => import('./pages/StaticPages').then(m => ({ default: m.FeaturesPage })));
const NotFoundPage = lazy(() => import('./pages/StaticPages').then(m => ({ default: m.NotFoundPage })));

const PageLoader = () => (
  <div className="space-y-4 p-8 max-w-4xl mx-auto">
    <Skeleton className="h-12 w-1/3" />
    <Skeleton className="h-64 w-full" />
  </div>
);

// Toast Banner Component
const ToastBanner = () => {
  const { toastMessage } = useAuth();
  if (!toastMessage) return null;

  return (
    <div className={`fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl glass-panel shadow-2xl text-xs font-semibold flex items-center gap-2 border transition-all ${
      toastMessage.type === 'error' 
        ? 'border-red-500/50 bg-red-950/80 text-red-200' 
        : toastMessage.type === 'info'
        ? 'border-cyan-500/50 bg-cyan-950/80 text-cyan-200'
        : 'border-emerald-500/50 bg-emerald-950/80 text-emerald-200'
    }`}>
      <span>{toastMessage.text}</span>
    </div>
  );
};

export function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <CityDataProvider>
          <BrowserRouter>
            <Suspense fallback={<PageLoader />}>
              <ToastBanner />
              <Routes>
                <Route path="/" element={<Layout />}>
                  {/* Public Unrestricted Pages */}
                  <Route index element={<HomePage />} />
                  <Route path="about" element={<AboutPage />} />
                  <Route path="features" element={<FeaturesPage />} />

                  {/* Auth-Only (Forbidden if already logged in) */}
                  <Route element={<PublicOnlyRoute />}>
                    <Route path="login" element={<LoginPage />} />
                    <Route path="register" element={<RegisterPage />} />
                  </Route>

                  {/* Protected Dashboards & Command Features */}
                  <Route element={<ProtectedRoute />}>
                    <Route path="dashboard/government" element={<GovernmentDashboard />} />
                    <Route path="dashboard/citizen" element={<CitizenDashboard />} />
                    <Route path="complaints" element={<ComplaintPortalPage />} />
                    <Route path="ai-assistant" element={<AIAssistantPage />} />
                    <Route path="traffic" element={<TrafficMonitoringPage />} />
                    <Route path="waste" element={<WasteManagementPage />} />
                    <Route path="flood" element={<FloodPredictionPage />} />
                    <Route path="emergency" element={<EmergencyCenterPage />} />
                    <Route path="analytics" element={<AnalyticsPage />} />
                    <Route path="profile" element={<ProfilePage />} />
                    <Route path="settings" element={<SettingsPage />} />
                  </Route>

                  <Route path="*" element={<NotFoundPage />} />
                </Route>
              </Routes>
            </Suspense>
          </BrowserRouter>
        </CityDataProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
