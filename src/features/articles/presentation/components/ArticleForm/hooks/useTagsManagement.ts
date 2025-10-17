import { useState } from 'react';

/**
 * Hook for managing tags functionality
 * Single Responsibility: Tags input and management logic
 */
export const useTagsManagement = (
    tags: string[],
    onTagsChange: (tags: string[]) => void
) => {
    const [tagInput, setTagInput] = useState('');

    const addTag = () => {
        const input = tagInput.trim();
        if (!input) return;

        // Split by commas and process each tag
        const newTags = input
            .split(',')
            .map(tag => tag.trim().toLowerCase())
            .filter(tag => tag && !tags.includes(tag));

        if (newTags.length > 0) {
            onTagsChange([...tags, ...newTags]);
            setTagInput('');
        }
    };

    const removeTag = (tagToRemove: string) => {
        onTagsChange(tags.filter(tag => tag !== tagToRemove));
    };

    const handleTagInputKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            addTag();
        }
    };

    const updateTagInput = (value: string) => {
        setTagInput(value);
    };

    return {
        tagInput,
        updateTagInput,
        addTag,
        removeTag,
        handleTagInputKeyDown
    };
};