import { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Layout } from '@/shared/components/Layout/Layout';
import { LoadingSpinner } from '@/shared/components/LoadingSpinner/LoadingSpinner';
import { ROUTES, ROUTE_PATTERNS } from '@/shared/constants';
import './App.css';

// Lazy loading de páginas - Simple y directo
const ArticlesListPage = lazy(() => import('@/features/articles/presentation/pages/ArticlesListPage').then(m => ({ default: m.ArticlesListPage })));
const ArticleDetailPage = lazy(() => import('@/features/articles/presentation/pages/ArticleDetailPage').then(m => ({ default: m.ArticleDetailPage })));
const CreateArticlePage = lazy(() => import('@/features/articles/presentation/pages/CreateArticlePage').then(m => ({ default: m.CreateArticlePage })));
const EditArticlePage = lazy(() => import('@/features/articles/presentation/pages/EditArticlePage').then(m => ({ default: m.EditArticlePage })));
const ArticleCategoriesPage = lazy(() => import('@/features/articles/presentation/pages/ArticleCategoriesPage').then(m => ({ default: m.ArticleCategoriesPage })));
const CategoriesOverviewPage = lazy(() => import('@/features/categories/presentation/pages/CategoriesOverviewPage').then(m => ({ default: m.CategoriesOverviewPage })));
const NotFoundPage = lazy(() => import('@/shared/components/NotFoundPage/NotFoundPage').then(m => ({ default: m.NotFoundPage })));

function App() {
  return (
    <Layout>
      <Suspense fallback={<LoadingSpinner message="Loading page..." />}>
        <Routes>
          <Route path={ROUTES.HOME} element={<ArticlesListPage />} />
          <Route path={ROUTES.ARTICLES} element={<ArticlesListPage />} />
          <Route path={ROUTES.ARTICLES_NEW} element={<CreateArticlePage />} />
          <Route path="/articles/categories" element={<ArticleCategoriesPage />} />
          <Route path={ROUTE_PATTERNS.ARTICLES_CATEGORY} element={<ArticleCategoriesPage />} />
          <Route path={ROUTE_PATTERNS.ARTICLES_DETAIL} element={<ArticleDetailPage />} />
          <Route path={ROUTE_PATTERNS.ARTICLES_EDIT} element={<EditArticlePage />} />
          <Route path={ROUTES.CATEGORIES} element={<CategoriesOverviewPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </Layout>
  );
}

export default App;
