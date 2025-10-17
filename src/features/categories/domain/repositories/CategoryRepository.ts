import type { CategoryAggregate, CategoryStats, CreateCategoryRequest, UpdateCategoryRequest } from '../entities/CategoryAggregate';
import type { Category } from '../entities/Category';

export interface CategoryRepository {
    getCategories(): Promise<Category[]>;
    getCategoriesWithStats(): Promise<CategoryAggregate[]>;
    getCategoryById(id: string): Promise<CategoryAggregate | null>;
    getCategoryStats(): Promise<CategoryStats>;
    createCategory(category: CreateCategoryRequest): Promise<CategoryAggregate>;
    updateCategory(category: UpdateCategoryRequest): Promise<CategoryAggregate>;
    deleteCategory(id: string): Promise<void>;
    getCategoryArticleCount(categoryId: string): Promise<number>;
}