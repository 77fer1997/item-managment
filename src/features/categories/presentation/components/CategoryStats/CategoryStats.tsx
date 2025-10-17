import React from 'react';
import { LoadingSpinner } from '@/shared/components/LoadingSpinner/LoadingSpinner';
import { ErrorMessage } from '@/shared/components/ErrorMessage/ErrorMessage';
import { useCategoryStatsData } from './hooks/useCategoryStatsData';
import { StatsGrid, TopCategoriesList } from './components';
import './CategoryStats.css';

/**
 * CategoryStats Component - Refactored following SOLID principles
 * 
 * Single Responsibility: Orchestrates category statistics display
 * Open/Closed: Extensible through composition of smaller components
 * Liskov Substitution: Components can be substituted with compatible implementations
 * Interface Segregation: Each component has focused, minimal interfaces
 * Dependency Inversion: Depends on hook abstractions, not concrete implementations
 */
export const CategoryStats: React.FC = () => {
    const { stats, isLoading, error, isError, hasStats, hasTopCategories } = useCategoryStatsData();

    if (isLoading) {
        return <LoadingSpinner size="small" message="Loading statistics..." />;
    }

    if (isError) {
        return (
            <ErrorMessage
                message={error?.message || 'Failed to load category statistics'}
                type="warning"
            />
        );
    }

    if (!hasStats) return null;

    return (
        <div className="category-stats-container" data-testid="category-stats">
            <h3 className="stats-title">Category Overview</h3>

            <StatsGrid stats={stats!} />

            {hasTopCategories && (
                <TopCategoriesList categories={stats!.categoriesWithMostArticles} />
            )}
        </div>
    );
};