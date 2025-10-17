/**
 * Text utility functions for ArticleCard
 * Single Responsibility: Text formatting and manipulation
 */

export const truncateContent = (content: string, maxLength: number = 150): string => {
    if (content.length <= maxLength) return content;
    return content.substring(0, maxLength) + '...';
};

export const formatTagsForDisplay = (tags: string[], maxTags: number = 3) => {
    const visibleTags = tags.slice(0, maxTags);
    const remainingCount = Math.max(0, tags.length - maxTags);

    return {
        visibleTags,
        hasMoreTags: remainingCount > 0,
        remainingCount,
    };
};