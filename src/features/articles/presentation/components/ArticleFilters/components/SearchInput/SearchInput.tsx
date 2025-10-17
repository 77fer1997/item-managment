import React from 'react';
import './SearchInput.css';

interface SearchInputProps {
    value: string;
    onChange: (value: string) => void;
    isTyping: boolean;
    placeholder?: string;
    onSearch?: () => void;
}

/**
 * SearchInput Component
 * Single Responsibility: Render search input with typing indicator
 */
export const SearchInput: React.FC<SearchInputProps> = ({
    value,
    onChange,
    isTyping,
    placeholder = "Search articles...",
    onSearch
}) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        onChange(e.target.value);
    };

    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && onSearch) {
            onSearch();
        }
    };

    const handleSearchClick = () => {
        if (onSearch) {
            onSearch();
        }
    };

    return (
        <div className={`search-container ${isTyping ? 'typing' : ''}`}>
            <input
                type="text"
                placeholder={placeholder}
                value={value}
                onChange={handleChange}
                onKeyPress={handleKeyPress}
                className="search-input"
                data-testid="search-input"
            />
            {isTyping && (
                <span className="typing-indicator">...</span>
            )}
            <button
                className="search-icon"
                data-testid="search-button"
                onClick={handleSearchClick}
                type="button"
                aria-label="Search"
            >
                🔍
            </button>
        </div>
    );
};