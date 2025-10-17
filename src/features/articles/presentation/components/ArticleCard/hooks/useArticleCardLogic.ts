import { useArticleInteractions } from '@/features/articles/infrastructure/hooks/composites/useArticleInteractions';
import type { Article } from '../../../../domain/entities/Article';

/**
 * Custom hook for ArticleCard business logic
 * Single Responsibility: Handle card-specific interactions and state
 */
export const useArticleCardLogic = (article: Article) => {
    const interactions = useArticleInteractions(article.id);

    const handleToggleFavorite = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        interactions.toggleFavorite();
    };

    return {
        isFavorite: interactions.isFavorite,
        isTogglingFavorite: interactions.isTogglingFavorite,
        handleToggleFavorite,
    };
};