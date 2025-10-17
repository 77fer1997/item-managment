import type { Category } from '@/features/categories/domain/entities/Category';
import { CATEGORIES } from '@/features/categories/domain/entities/Category';

/**
 * CategoryService - Abstraction for category data access
 * Follows Dependency Inversion Principle
 */
export interface ICategoryService {
    getCategories(): Category[];
    getCategoryById(id: string): Category | undefined;
}

export class CategoryService implements ICategoryService {
    getCategories(): Category[] {
        return CATEGORIES;
    }

    getCategoryById(id: string): Category | undefined {
        return CATEGORIES.find((cat: Category) => cat.id === id);
    }
}

// Default instance
export const categoryService = new CategoryService();