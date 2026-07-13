import { lazy, Suspense } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { RootLayout } from '@/components/layout/RootLayout';
import { ROUTES } from '@/constants';
import { PageLoader } from '@/components/ui/PageLoader';

// Eager-load Home for LCP; lazy the rest for code-splitting
import Home from '@/pages/Home';

const About = lazy(() => import('@/pages/About'));
const Contact = lazy(() => import('@/pages/Contact'));
const Solutions = lazy(() => import('@/pages/Solutions'));
const Products = lazy(() => import('@/pages/Products'));
const Institutions = lazy(() => import('@/pages/Institutions'));
const Students = lazy(() => import('@/pages/Students'));
const Corporate = lazy(() => import('@/pages/Corporate'));
const Resources = lazy(() => import('@/pages/Resources'));
const Blog = lazy(() => import('@/pages/Blog'));
const Careers = lazy(() => import('@/pages/Careers'));
const Privacy = lazy(() => import('@/pages/Privacy'));
const Terms = lazy(() => import('@/pages/Terms'));
const NotFound = lazy(() => import('@/pages/NotFound'));

const withSuspense = (node: React.ReactNode) => (
  <Suspense fallback={<PageLoader />}>{node}</Suspense>
);

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: ROUTES.home, element: <Home /> },
      { path: ROUTES.about, element: withSuspense(<About />) },
      { path: ROUTES.contact, element: withSuspense(<Contact />) },
      { path: ROUTES.solutions, element: withSuspense(<Solutions />) },
      { path: ROUTES.products, element: withSuspense(<Products />) },
      { path: ROUTES.institutions, element: withSuspense(<Institutions />) },
      { path: ROUTES.students, element: withSuspense(<Students />) },
      { path: ROUTES.corporate, element: withSuspense(<Corporate />) },
      { path: ROUTES.resources, element: withSuspense(<Resources />) },
      { path: ROUTES.blog, element: withSuspense(<Blog />) },
      { path: `${ROUTES.blog}/:slug`, element: withSuspense(<Blog />) },
      { path: ROUTES.careers, element: withSuspense(<Careers />) },
      { path: ROUTES.privacy, element: withSuspense(<Privacy />) },
      { path: ROUTES.terms, element: withSuspense(<Terms />) },
      { path: '*', element: withSuspense(<NotFound />) },
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
