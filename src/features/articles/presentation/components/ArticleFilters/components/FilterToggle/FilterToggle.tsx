import React from 'react';
import './FilterToggle.css';

interface FilterToggleProps {
    isExpanded: boolean;
    onToggle: () => void;
    label?: string;
}

/**
 * FilterToggle Component
 * Single Responsibility: Render toggle button for filters
 */
export const FilterToggle: React.FC<FilterToggleProps> = ({
    isExpanded,
    onToggle,
    label = "Filters"
}) => {
    return (
        <button
            className="filters-toggle"
            onClick={onToggle}
            aria-label="Toggle filters"
            aria-expanded={isExpanded}
            data-testid="filters-toggle"
        >
            {label} {isExpanded ? '▲' : '▼'}
        </button>
    );
};