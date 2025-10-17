import { useState } from 'react';

/**
 * Hook for managing filter expansion state
 * Single Responsibility: UI expansion state management
 */
export const useFilterExpansion = (initialExpanded: boolean = false) => {
    const [isExpanded, setIsExpanded] = useState(initialExpanded);

    const toggleExpansion = () => {
        setIsExpanded(!isExpanded);
    };

    const expand = () => {
        setIsExpanded(true);
    };

    const collapse = () => {
        setIsExpanded(false);
    };

    return {
        isExpanded,
        toggleExpansion,
        expand,
        collapse
    };
};