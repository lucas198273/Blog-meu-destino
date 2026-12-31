import { Suspense, lazy, type ReactNode } from 'react';
import type { RouteObject } from 'react-router-dom';
import { Navigate } from 'react-router-dom';
import { PublicLayout } from '../components/layout/PublicLayout';
import { ErrorPage } from '../pages/ErrorPage';
import { RouteSkeleton } from '../components/common/Skeletons';

const HomePage = lazy(() =>
  import('../pages/HomePage').then((m) => ({ default: m.HomePage })),
);
const BlogListPage = lazy(() =>
  import('../pages/BlogListPage').then((m) => ({ default: m.BlogListPage })),
);
const BlogPostPage = lazy(() =>
  import('../pages/BlogPostPage').then((m) => ({ default: m.BlogPostPage })),
);
const BlogCategoriesPage = lazy(() =>
  import('../pages/BlogCategoriesPage').then((m) => ({
    default: m.BlogCategoriesPage,
  })),
);
const TravelPackagesPage = lazy(() =>
  import('../pages/TravelPackagesPage').then((m) => ({
    default: m.TravelPackagesPage,
  })),
);
const VehiclesPage = lazy(() =>
  import('../pages/VehiclesPage').then((m) => ({ default: m.VehiclesPage })),
);
const NicheProductsPage = lazy(() =>
  import('../pages/NicheProductsPage').then((m) => ({
    default: m.NicheProductsPage,
  })),
);
const ProductCategoriesPage = lazy(() =>
  import('../pages/ProductCategoriesPage').then((m) => ({
    default: m.ProductCategoriesPage,
  })),
);
const ProductPage = lazy(() =>
  import('../pages/ProductPage').then((m) => ({ default: m.ProductPage })),
);
const ProductDetailPage = lazy(() =>
  import('../pages/ProductDetailPage').then((m) => ({
    default: m.ProductDetailPage,
  })),
);
const AboutPage = lazy(() =>
  import('../pages/AboutPage').then((m) => ({ default: m.AboutPage })),
);
const ContactPage = lazy(() =>
  import('../pages/ContactPage').then((m) => ({ default: m.ContactPage })),
);
const TermsPage = lazy(() =>
  import('../pages/TermsPage').then((m) => ({ default: m.TermsPage })),
);
const PrivacyPage = lazy(() =>
  import('../pages/PrivacyPage').then((m) => ({ default: m.PrivacyPage })),
);
const MaterialsPage = lazy(() =>
  import('../pages/MaterialsPage').then((m) => ({ default: m.MaterialsPage })),
);
const MaterialDetailPage = lazy(() =>
  import('../pages/MaterialDetailPage').then((m) => ({
    default: m.MaterialDetailPage,
  })),
);
const NotFoundPage = lazy(() =>
  import('../pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
);
const LegacyProductRedirect = lazy(() =>
  import('./LegacyProductRedirect').then((m) => ({
    default: m.LegacyProductRedirect,
  })),
);

function withSuspense(node: ReactNode) {
  return <Suspense fallback={<RouteSkeleton />}>{node}</Suspense>;
}

/**
 * Todas as rotas são públicas. Sem auth, sem admin, sem CRUD.
 * Páginas carregadas sob demanda (code splitting por rota).
 */
export const routes: RouteObject[] = [
  {
    path: '/',
    element: <PublicLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: withSuspense(<HomePage />) },
      { path: 'blog', element: withSuspense(<BlogListPage />) },
      { path: 'blog/categorias', element: withSuspense(<BlogCategoriesPage />) },
      { path: 'blog/categoria/:slug', element: withSuspense(<BlogListPage />) },
      { path: 'blog/:slug', element: withSuspense(<BlogPostPage />) },
      { path: 'pacotes-de-viagem', element: withSuspense(<TravelPackagesPage />) },
      { path: 'destinos', element: <Navigate to="/pacotes-de-viagem" replace /> },
      { path: 'viagens', element: <Navigate to="/pacotes-de-viagem" replace /> },
      { path: 'aluguel-de-veiculos', element: withSuspense(<VehiclesPage />) },
      {
        path: 'equipamentos',
        element: withSuspense(<NicheProductsPage niche="equipamentos" />),
      },
      {
        path: 'veiculos',
        element: withSuspense(<NicheProductsPage niche="veiculos" />),
      },
      { path: 'categorias', element: withSuspense(<ProductCategoriesPage />) },
      { path: 'destino/:slug', element: withSuspense(<ProductPage />) },
      { path: 'produto/:slug', element: withSuspense(<ProductDetailPage />) },
      { path: 'materiais-gratuitos', element: withSuspense(<MaterialsPage />) },
      {
        path: 'materiais-gratuitos/:slug',
        element: withSuspense(<MaterialDetailPage />),
      },
      { path: 'sobre', element: withSuspense(<AboutPage />) },
      { path: 'contato', element: withSuspense(<ContactPage />) },
      { path: 'termos-de-uso', element: withSuspense(<TermsPage />) },
      { path: 'politica-de-privacidade', element: withSuspense(<PrivacyPage />) },
      // Legado
      { path: 'cursos', element: <Navigate to="/pacotes-de-viagem" replace /> },
      { path: 'curso/:slug', element: withSuspense(<LegacyProductRedirect />) },
      { path: 'produtos', element: <Navigate to="/pacotes-de-viagem" replace /> },
      { path: '*', element: withSuspense(<NotFoundPage />) },
    ],
  },
];
