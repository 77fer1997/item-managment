import type { Category } from '@/features/categories/domain/entities/Category';
import { CATEGORIES } from '@/features/categories/domain/entities/Category';

/**
 * CategoryFormService - Abstraction for category data access in forms
 * Follows Dependency Inversion Principle
 */
export interface ICategoryFormService {
    getCategories(): Category[];
    getCategoryById(id: string): Category | undefined;
}

export class CategoryFormService implements ICategoryFormService {
    getCategories(): Category[] {
        return CATEGORIES;
    }

    getCategoryById(id: string): Category | undefined {
        return CATEGORIES.find((cat: Category) => cat.id === id);
    }
}

// Default instance
export const categoryFormService = new CategoryFormService();