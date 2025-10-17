import type { Article, CreateArticleRequest, UpdateArticleRequest, ArticleFilters, PaginatedArticles } from '../entities/Article';

export interface ArticleRepository {
    getArticles(filters: ArticleFilters, page: number, limit: number): Promise<PaginatedArticles>;
    getArticleById(id: string): Promise<Article | null>;
    createArticle(article: CreateArticleRequest): Promise<Article>;
    updateArticle(article: UpdateArticleRequest): Promise<Article>;
    deleteArticle(id: string): Promise<void>;
    rateArticle(id: string, rating: number): Promise<Article>;
    toggleFavorite(id: string): Promise<Article>;
}