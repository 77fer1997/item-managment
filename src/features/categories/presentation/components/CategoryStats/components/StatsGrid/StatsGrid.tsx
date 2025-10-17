import React from 'react';
import { StatCard } from '../StatCard/StatCard';
import type { CategoryStats } from '@/features/categories/domain/entities/CategoryAggregate';
import './StatsGrid.css';

interface StatsGridProps {
    stats: CategoryStats;
}

/**
 * StatsGrid Component
 * Single Responsibility: Render grid of statistics cards
 */
export const StatsGrid: React.FC<StatsGridProps> = ({ stats }) => {
    const statsData = [
        {
            icon: '📁',
            number: stats.totalCategories,
            label: 'Categories'
        },
        {
            icon: '📂',
            number: stats.totalSubcategories,
            label: 'Subcategories'
        },
        {
            icon: '📄',
            number: stats.totalArticles,
            label: 'Articles'
        }
    ];

    return (
        <div className="stats-grid">
            {statsData.map((stat) => (
                <StatCard
                    key={stat.label}
                    icon={stat.icon}
                    number={stat.number}
                    label={stat.label}
                />
            ))}
        </div>
    );
};