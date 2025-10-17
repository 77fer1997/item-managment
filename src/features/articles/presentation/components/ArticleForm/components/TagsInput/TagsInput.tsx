import React from 'react';
import './TagsInput.css';

interface TagsInputProps {
    tags: string[];
    tagInput: string;
    onTagInputChange: (value: string) => void;
    onAddTag: () => void;
    onRemoveTag: (tag: string) => void;
    onKeyDown: (e: React.KeyboardEvent) => void;
}

/**
 * TagsInput Component
 * Single Responsibility: Render tags input and management UI
 */
export const TagsInput: React.FC<TagsInputProps> = ({
    tags,
    tagInput,
    onTagInputChange,
    onAddTag,
    onRemoveTag,
    onKeyDown
}) => {
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        onTagInputChange(e.target.value);
    };

    return (
        <div className="tags-section">
            <div className="tags-input-container">
                <input
                    type="text"
                    id="tags"
                    value={tagInput}
                    onChange={handleInputChange}
                    onKeyDown={onKeyDown}

                    className="form-input"
                    placeholder="Add tags (comma-separated, press Enter to add)..."
                    data-testid="tags-input"
                />
                <button
                    type="button"
                    onClick={onAddTag}
                    className="add-tag-btn"
                    disabled={!tagInput.trim()}
                >
                    Add Tag
                </button>
            </div>

            {tags.length > 0 && (
                <div className="tags-list" data-testid="tags-preview">
                    {tags.map((tag) => (
                        <span key={tag} className="tag" data-testid="tag-chip">
                            {tag}
                            <button
                                type="button"
                                onClick={() => onRemoveTag(tag)}
                                className="remove-tag-btn"
                                aria-label={`Remove ${tag} tag`}
                            >
                                ×
                            </button>
                        </span>
                    ))}
                </div>
            )}
        </div>
    );
};