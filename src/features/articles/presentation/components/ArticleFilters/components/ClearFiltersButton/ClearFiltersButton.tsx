import React from 'react';
import './ClearFiltersButton.css';

interface ClearFiltersButtonProps {
    onClear: () => void;
    label?: string;
}

/**
 * ClearFiltersButton Component
 * Single Responsibility: Render clear filters button
 */
export const ClearFiltersButton: React.FC<ClearFiltersButtonProps> = ({
    onClear,
    label = "Clear All Filters"
}) => {
    return (
        <button className="clear-filters-btn" onClick={onClear}>
            {label}
        </button>
    );
};