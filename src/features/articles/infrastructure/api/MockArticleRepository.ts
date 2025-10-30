import type { ArticleRepository } from '../../domain/repositories/ArticleRepository';
import type { Article, CreateArticleRequest, UpdateArticleRequest, ArticleFilters, PaginatedArticles } from '../../domain/entities/Article';
import { LocalStorageService } from '@/shared/services/LocalStorageService';

// Mock data
const mockArticles: Article[] = [
    {
        id: '1',
        title: 'Introduction to React Hooks',
        content: 'React Hooks are a powerful feature that allows you to use state and other React features without writing a class component...',
        category: 'technology',
        subcategory: 'web-dev',
        author: 'John Doe',
        createdAt: '2024-01-15T10:00:00Z',
        updatedAt: '2024-01-15T10:00:00Z',
        rating: 4.5,
        ratingCount: 12,
        isFavorite: false,
        tags: ['react', 'hooks', 'javascript']
    },
    {
        id: '2',
        title: 'Machine Learning Basics',
        content: 'Machine learning is a subset of artificial intelligence that focuses on algorithms that can learn from data...',
        category: 'technology',
        subcategory: 'ai-ml',
        author: 'Jane Smith',
        createdAt: '2024-01-14T15:30:00Z',
        updatedAt: '2024-01-14T15:30:00Z',
        rating: 4.8,
        ratingCount: 25,
        isFavorite: true,
        tags: ['machine-learning', 'ai', 'python']
    },
    {
        id: '3',
        title: 'The Future of Space Exploration',
        content: 'Space exploration has come a long way since the first moon landing. Today, we are looking at Mars missions...',
        category: 'science',
        author: 'Dr. Michael Johnson',
        createdAt: '2024-01-13T09:15:00Z',
        updatedAt: '2024-01-13T09:15:00Z',
        rating: 4.2,
        ratingCount: 8,
        isFavorite: false,
        tags: ['space', 'exploration', 'mars']
    },
    {
        id: '4',
        title: 'Healthy Living Tips',
        content: 'Living a healthy lifestyle involves making conscious choices about diet, exercise, and mental well-being...',
        category: 'lifestyle',
        author: 'Sarah Wilson',
        createdAt: '2024-01-12T14:20:00Z',
        updatedAt: '2024-01-12T14:20:00Z',
        rating: 4.0,
        ratingCount: 15,
        isFavorite: false,
        tags: ['health', 'lifestyle', 'wellness']
    }
];
//Mock class
export class MockArticleRepository implements ArticleRepository {
    private static instance: MockArticleRepository;
    private articles: Article[] = [];
    private nextId = 5;
    private readonly STORAGE_KEY = 'articles_data';
    private readonly NEXT_ID_KEY = 'articles_next_id';

    // Singleton pattern to ensure single instance across the app
    public static getInstance(): MockArticleRepository {
        if (!MockArticleRepository.instance) {
            MockArticleRepository.instance = new MockArticleRepository();
        }
        return MockArticleRepository.instance;
    }

    // Private constructor to prevent direct instantiation
    private constructor() {
        this.loadFromStorage();
    }

    private loadFromStorage(): void {
        // Load articles from localStorage
        const storedArticles = LocalStorageService.load<Article[]>(this.STORAGE_KEY);
        if (storedArticles && storedArticles.length > 0) {
            this.articles = storedArticles;
        } else {
            // First time - use default mock data
            this.articles = [...mockArticles];
            this.saveToStorage();
        }

        // Load next ID (incremental id for the product)
        const storedNextId = LocalStorageService.load<number>(this.NEXT_ID_KEY);
        if (storedNextId) {
            this.nextId = storedNextId;
        } else {
            // Calculate next ID based on existing articles
            const maxId = Math.max(...this.articles.map(a => parseInt(a.id, 10)), 0);
            this.nextId = maxId + 1;
            LocalStorageService.save(this.NEXT_ID_KEY, this.nextId);
        }
    }

    private saveToStorage(): void {
        LocalStorageService.save(this.STORAGE_KEY, this.articles);
        LocalStorageService.save(this.NEXT_ID_KEY, this.nextId);
    }

    async getArticles(filters: ArticleFilters, page: number = 1, limit: number = 10): Promise<PaginatedArticles> {
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 500));

        let filteredArticles = [...this.articles];

        // Apply filters
        if (filters.category) {
            filteredArticles = filteredArticles.filter(article => article.category === filters.category);
        }

        if (filters.subcategory) {
            filteredArticles = filteredArticles.filter(article => article.subcategory === filters.subcategory);
        }

        if (filters.search) {
            const searchLower = filters.search.toLowerCase();
            filteredArticles = filteredArticles.filter(article =>
                article.title.toLowerCase().includes(searchLower) ||
                article.content.toLowerCase().includes(searchLower) ||
                article.author.toLowerCase().includes(searchLower)
            );
        }

        if (filters.tags && filters.tags.length > 0) {
            filteredArticles = filteredArticles.filter(article =>
                filters.tags!.some(tag => article.tags.includes(tag))
            );
        }

        // Sort by creation date (newest first)
        filteredArticles.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

        // Pagination
        const startIndex = (page - 1) * limit;
        const endIndex = startIndex + limit;
        const paginatedArticles = filteredArticles.slice(startIndex, endIndex);

        return {
            articles: paginatedArticles,
            total: filteredArticles.length,
            page,
            limit,
            totalPages: Math.ceil(filteredArticles.length / limit)
        };
    }

    async getArticleById(id: string): Promise<Article | null> {
        await new Promise(resolve => setTimeout(resolve, 300));

        const article = this.articles.find(a => a.id === id);
        return article || null;
    }

    async createArticle(articleData: CreateArticleRequest): Promise<Article> {
        await new Promise(resolve => setTimeout(resolve, 800));

        const newArticle: Article = {
            id: this.nextId.toString(),
            ...articleData,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            rating: 0,
            ratingCount: 0,
            isFavorite: false
        };

        this.articles.push(newArticle);
        this.nextId++;
        this.saveToStorage();

        return newArticle;
    }

    async updateArticle(articleData: UpdateArticleRequest): Promise<Article> {
        await new Promise(resolve => setTimeout(resolve, 600));

        const index = this.articles.findIndex(a => a.id === articleData.id);
        if (index === -1) {
            throw new Error('Article not found');
        }

        const updatedArticle = {
            ...this.articles[index],
            ...articleData,
            updatedAt: new Date().toISOString()
        };

        this.articles[index] = updatedArticle;
        this.saveToStorage();
        return updatedArticle;
    }

    async deleteArticle(id: string): Promise<void> {
        await new Promise(resolve => setTimeout(resolve, 400));

        const index = this.articles.findIndex(a => a.id === id);
        if (index === -1) {
            throw new Error('Article not found');
        }

        this.articles.splice(index, 1);
        this.saveToStorage();
    }

    async rateArticle(id: string, rating: number): Promise<Article> {
        await new Promise(resolve => setTimeout(resolve, 300));

        const article = this.articles.find(a => a.id === id);
        if (!article) {
            throw new Error('Article not found');
        }

        // Simple rating calculation (in real app, you'd track individual ratings)
        const totalRating = article.rating * article.ratingCount + rating;
        article.ratingCount += 1;
        article.rating = totalRating / article.ratingCount;
        article.updatedAt = new Date().toISOString();
        this.saveToStorage();

        return article;
    }

    async toggleFavorite(id: string): Promise<Article> {
        await new Promise(resolve => setTimeout(resolve, 200));

        const article = this.articles.find(a => a.id === id);
        if (!article) {
            throw new Error('Article not found');
        }

        article.isFavorite = !article.isFavorite;
        article.updatedAt = new Date().toISOString();
        this.saveToStorage();

        return article;
    }
}