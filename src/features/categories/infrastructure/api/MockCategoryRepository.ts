import type { CategoryRepository } from '../../domain/repositories/CategoryRepository';
import type { CategoryAggregate, CategoryStats, CreateCategoryRequest, UpdateCategoryRequest } from '../../domain/entities/CategoryAggregate';
import type { Category } from '../../domain/entities/Category';
import { CATEGORIES } from '../../domain/entities/Category';
import { MockArticleRepository } from '../../../articles/infrastructure/api/MockArticleRepository';

export class MockCategoryRepository implements CategoryRepository {
    private categories: CategoryAggregate[] = [];

    constructor() {
        this.initializeCategories();
    }

    private async initializeCategories() {
        const articleRepository = MockArticleRepository.getInstance();

        // Get all articles to calculate real counts
        const allArticlesResult = await articleRepository.getArticles({}, 1, 1000);
        const allArticles = allArticlesResult.articles;

        this.categories = CATEGORIES.map(cat => {
            // Count real articles for this category
            const categoryArticles = allArticles.filter(article => article.category === cat.id);

            return {
                ...cat,
                articleCount: categoryArticles.length,
                subcategoryCount: cat.subcategories?.length || 0,
                isActive: true,
                createdAt: '2024-01-01T00:00:00Z',
                updatedAt: '2024-01-01T00:00:00Z',
            };
        });
    }

    async getCategories(): Promise<Category[]> {
        await new Promise(resolve => setTimeout(resolve, 300));
        return CATEGORIES;
    }

    async getCategoriesWithStats(): Promise<CategoryAggregate[]> {
        await new Promise(resolve => setTimeout(resolve, 500));

        // Recalculate article counts with real data
        const articleRepository = MockArticleRepository.getInstance();
        const allArticlesResult = await articleRepository.getArticles({}, 1, 1000);
        const allArticles = allArticlesResult.articles;

        const categoriesWithStats = CATEGORIES.map(cat => {
            const categoryArticles = allArticles.filter(article => article.category === cat.id);

            return {
                ...cat,
                articleCount: categoryArticles.length,
                subcategoryCount: cat.subcategories?.length || 0,
                isActive: true,
                createdAt: '2024-01-01T00:00:00Z',
                updatedAt: '2024-01-01T00:00:00Z',
            };
        });

        this.categories = categoriesWithStats;
        return [...categoriesWithStats];
    }

    async getCategoryById(id: string): Promise<CategoryAggregate | null> {
        await new Promise(resolve => setTimeout(resolve, 200));
        return this.categories.find(cat => cat.id === id) || null;
    }

    async getCategoryStats(): Promise<CategoryStats> {
        await new Promise(resolve => setTimeout(resolve, 400));

        // Get real article counts
        const articleRepository = MockArticleRepository.getInstance();
        const allArticlesResult = await articleRepository.getArticles({}, 1, 1000);
        const allArticles = allArticlesResult.articles;

        // Calculate stats with real data
        const categoriesWithCounts = CATEGORIES.map(cat => {
            const categoryArticles = allArticles.filter(article => article.category === cat.id);
            return {
                categoryId: cat.id,
                categoryName: cat.name,
                articleCount: categoryArticles.length,
                subcategoryCount: cat.subcategories?.length || 0,
            };
        });

        const totalCategories = CATEGORIES.length;
        const totalSubcategories = categoriesWithCounts.reduce((sum, cat) => sum + cat.subcategoryCount, 0);
        const totalArticles = allArticles.length; // Real total count

        const categoriesWithMostArticles = categoriesWithCounts
            .filter(cat => cat.articleCount > 0) // Only show categories with articles
            .sort((a, b) => b.articleCount - a.articleCount)
            .slice(0, 3);

        return {
            totalCategories,
            totalSubcategories,
            totalArticles,
            categoriesWithMostArticles,
        };
    }

    async createCategory(categoryData: CreateCategoryRequest): Promise<CategoryAggregate> {
        await new Promise(resolve => setTimeout(resolve, 800));

        const newCategory: CategoryAggregate = {
            id: `category-${Date.now()}`,
            name: categoryData.name,
            description: categoryData.description,
            subcategories: [],
            articleCount: 0,
            subcategoryCount: 0,
            isActive: true,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        this.categories.push(newCategory);
        return newCategory;
    }

    async updateCategory(categoryData: UpdateCategoryRequest): Promise<CategoryAggregate> {
        await new Promise(resolve => setTimeout(resolve, 600));

        const index = this.categories.findIndex(cat => cat.id === categoryData.id);
        if (index === -1) {
            throw new Error('Category not found');
        }

        const updatedCategory = {
            ...this.categories[index],
            ...categoryData,
            updatedAt: new Date().toISOString(),
        };

        this.categories[index] = updatedCategory;
        return updatedCategory;
    }

    async deleteCategory(id: string): Promise<void> {
        await new Promise(resolve => setTimeout(resolve, 400));

        const index = this.categories.findIndex(cat => cat.id === id);
        if (index === -1) {
            throw new Error('Category not found');
        }

        this.categories.splice(index, 1);
    }

    async getCategoryArticleCount(categoryId: string): Promise<number> {
        await new Promise(resolve => setTimeout(resolve, 200));

        // Get real count from articles
        const articleRepository = MockArticleRepository.getInstance();
        const allArticlesResult = await articleRepository.getArticles({}, 1, 1000);
        const categoryArticles = allArticlesResult.articles.filter(article => article.category === categoryId);

        return categoryArticles.length;
    }
}