import { RouterProvider, createRouter, createRootRoute, createRoute } from '@tanstack/react-router';
import { useInternetIdentity } from './hooks/useInternetIdentity';
import LandingPage from './pages/LandingPage';
import RegisterPage from './pages/RegisterPage';
import StudentDashboard from './pages/StudentDashboard';
import TestInterface from './pages/TestInterface';
import ResultPage from './pages/ResultPage';
import LeaderboardPage from './pages/LeaderboardPage';
import AdminLayout from './layouts/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import CreateQuestion from './pages/admin/CreateQuestion';
import QuestionGallery from './pages/admin/QuestionGallery';
import CreateTest from './pages/admin/CreateTest';
import TestManagement from './pages/admin/TestManagement';
import UserManagement from './pages/admin/UserManagement';
import Analytics from './pages/admin/Analytics';
import Suggestions from './pages/admin/Suggestions';
import { Toaster } from '@/components/ui/sonner';
import { ThemeProvider } from 'next-themes';

const rootRoute = createRootRoute({
  component: () => <RouterProvider router={router} />
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: LandingPage
});

const registerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/register',
  component: RegisterPage
});

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/dashboard',
  component: StudentDashboard
});

const testRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/test/$testId',
  component: TestInterface
});

const resultRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/result/$testId',
  component: ResultPage
});

const leaderboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/leaderboard/$testId',
  component: LeaderboardPage
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin',
  component: () => (
    <AdminLayout>
      <AdminDashboard />
    </AdminLayout>
  )
});

const adminQuestionsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin/questions',
  component: () => (
    <AdminLayout>
      <QuestionGallery />
    </AdminLayout>
  )
});

const adminCreateQuestionRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin/questions/create',
  component: () => (
    <AdminLayout>
      <CreateQuestion />
    </AdminLayout>
  )
});

const adminCreateTestRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin/tests/create',
  component: () => (
    <AdminLayout>
      <CreateTest />
    </AdminLayout>
  )
});

const adminTestsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin/tests',
  component: () => (
    <AdminLayout>
      <TestManagement />
    </AdminLayout>
  )
});

const adminUsersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin/users',
  component: () => (
    <AdminLayout>
      <UserManagement />
    </AdminLayout>
  )
});

const adminAnalyticsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin/analytics',
  component: () => (
    <AdminLayout>
      <Analytics />
    </AdminLayout>
  )
});

const adminSuggestionsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin/suggestions',
  component: () => (
    <AdminLayout>
      <Suggestions />
    </AdminLayout>
  )
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  registerRoute,
  dashboardRoute,
  testRoute,
  resultRoute,
  leaderboardRoute,
  adminRoute,
  adminQuestionsRoute,
  adminCreateQuestionRoute,
  adminCreateTestRoute,
  adminTestsRoute,
  adminUsersRoute,
  adminAnalyticsRoute,
  adminSuggestionsRoute
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <RouterProvider router={router} />
      <Toaster />
    </ThemeProvider>
  );
}
