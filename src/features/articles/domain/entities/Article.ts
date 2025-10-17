export interface Article {
    id: string;
    title: string;
    content: string;
    category: string;
    subcategory?: string;
    author: string;
    createdAt: string;
    updatedAt: string;
    rating: number;
    ratingCount: number;
    isFavorite: boolean;
    tags: string[];
}

export interface CreateArticleRequest {
    title: string;
    content: string;
    category: string;
    subcategory?: string;
    author: string;
    tags: string[];
}

export interface UpdateArticleRequest extends Partial<CreateArticleRequest> {
    id: string;
}

export interface ArticleFilters {
    category?: string;
    subcategory?: string;
    search?: string;
    tags?: string[];
}

export interface PaginatedArticles {
    articles: Article[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}