import { Routes, Route } from 'react-router-dom';
import { Layout } from '@/shared/components/Layout/Layout';
import { ArticlesListPage } from '@/features/articles/presentation/pages/ArticlesListPage';
import { ArticleDetailPage } from '@/features/articles/presentation/pages/ArticleDetailPage';
import { ArticleCategoriesPage } from '@/features/articles/presentation/pages/ArticleCategoriesPage';
import { CreateArticlePage } from '@/features/articles/presentation/pages/CreateArticlePage';
import { EditArticlePage } from '@/features/articles/presentation/pages/EditArticlePage';
import { CategoriesOverviewPage } from '@/features/categories/presentation/pages/CategoriesOverviewPage';
import { NotFoundPage } from '@/shared/components/NotFoundPage/NotFoundPage';
import { ROUTES, ROUTE_PATTERNS } from '@/shared/constants';
import './App.css';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path={ROUTES.HOME} element={<ArticlesListPage />} />
        <Route path={ROUTES.ARTICLES} element={<ArticlesListPage />} />
        <Route path={ROUTES.ARTICLES_NEW} element={<CreateArticlePage />} />
        <Route path="/articles/categories" element={<ArticleCategoriesPage />} />
        <Route path={ROUTE_PATTERNS.ARTICLES_CATEGORY} element={<ArticleCategoriesPage />} />
        <Route path={ROUTE_PATTERNS.ARTICLES_DETAIL} element={<ArticleDetailPage />} />
        <Route path={ROUTE_PATTERNS.ARTICLES_EDIT} element={<EditArticlePage />} />

        {/* Categories slice routes */}
        <Route path={ROUTES.CATEGORIES} element={<CategoriesOverviewPage />} />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  );
}

export default App;
