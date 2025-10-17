import type { Category } from './Category';

export interface CategoryAggregate extends Category {
    articleCount: number;
    subcategoryCount: number;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface CategoryStats {
    totalCategories: number;
    totalSubcategories: number;
    totalArticles: number;
    categoriesWithMostArticles: Array<{
        categoryId: string;
        categoryName: string;
        articleCount: number;
    }>;
}

export interface CreateCategoryRequest {
    name: string;
    description: string;
    parentCategoryId?: string;
}

export interface UpdateCategoryRequest extends Partial<CreateCategoryRequest> {
    id: string;
}