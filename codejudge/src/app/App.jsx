import { useEffect } from 'react';
import {
  BrowserRouter,
  Navigate,
  Outlet,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { ThemeProvider } from '../context/ThemeContext';
import { ContestsPage } from '../features/auth/pages/student/ContestsPage';
import { DashboardPage } from '../features/auth/pages/student/DashboardPage';
import { ProblemsPage } from '../features/auth/pages/student/ProblemsPage';
import { ProfilePage } from '../features/auth/pages/student/ProfilePage';
import { SubmissionsPage } from '../features/auth/pages/student/SubmissionsPage';
import { LoginPage } from '../features/auth/pages/LoginPage';
import { SignupPage } from '../features/auth/pages/SignupPage';
import { LandingHeroTemplate } from '../features/public/landing/components/templates/LandingHeroTemplate';
import { Dashboard } from '../pages/Dashboard';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { PublicLayout } from '../layouts/PublicLayout';
import { useAuth } from '../context/AuthContext';
import {Courses} from '../features/auth/pages/student/Courses';
import {Assessment}from'../features/auth/pages/student/Assessment';
import CourseDetails from '../features/auth/pages/student/CourseDetails';
import { LeaderboardPage } from '../features/auth/pages/student/LeaderboardPage';
import AdminDashboard from '../features/auth/pages/admin/AdminDashboard';
import ManageUsers  from '../features/auth/pages/admin/ManageUsers';

const ProtectedRoute = ({ allowedRoles = [] }) => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated || (allowedRoles.length > 0 && !allowedRoles.includes(user?.role))) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
};

const AppRoutes = () => (
  <Routes>
    <Route path="/signup" element={<SignupPage />} />
    <Route path="/login" element={<LoginPage />} />

    <Route element={<PublicLayout />}>
      <Route path="/" element={<LandingHeroTemplate />} />
    </Route>

    {/* <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
      <Route element={<DashboardLayout />}>
        <Route path="/admin" element={<AdminDashboard />} />
      </Route>
    </Route> */}
    <Route element={<DashboardLayout />}>
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/admin/users" element={<ManageUsers />} />
    </Route>

    <Route element={<ProtectedRoute allowedRoles={['student']} />}>
      <Route element={<DashboardLayout />}>
        <Route path="/student" element={<DashboardPage />} />
        <Route path="/student/problems" element={<ProblemsPage />} />
        <Route path="/student/contests" element={<ContestsPage />} />
        <Route path="/student/submissions" element={<SubmissionsPage />} />
        <Route path="/student/profile" element={<ProfilePage />} />
        <Route path="/student/courses" element={<Courses />} />
        <Route path="/student/Assessment" element={<Assessment/>}/>
        <Route path="/student/courses/:id" element={<CourseDetails />} />
        <Route path="/student/Leaderboard" element={<LeaderboardPage/>} />
      </Route>
    </Route>

    <Route element={<ProtectedRoute allowedRoles={['mentor']} />}>
      <Route element={<DashboardLayout />}>
        <Route path="/mentor/*" element={<Dashboard />} />
      </Route>
    </Route>

    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

const App = () => (
  <BrowserRouter>
    <ScrollToTop />
    <ThemeProvider>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </ThemeProvider>
  </BrowserRouter>
);

export default App;