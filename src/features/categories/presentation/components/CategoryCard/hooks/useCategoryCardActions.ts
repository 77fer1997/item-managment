import type { CategoryAggregate } from '../../../../domain/entities/CategoryAggregate';

/**
 * Hook for managing category card actions
 * Single Responsibility: Handle category card action callbacks
 */
export const useCategoryCardActions = (
    category: CategoryAggregate,
    onEdit?: (category: CategoryAggregate) => void,
    onDelete?: (category: CategoryAggregate) => void
) => {
    const handleEdit = () => {
        onEdit?.(category);
    };

    const handleDelete = () => {
        onDelete?.(category);
    };

    return {
        handleEdit,
        handleDelete,
        hasActions: !!(onEdit || onDelete)
    };
};