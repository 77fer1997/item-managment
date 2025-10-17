import React from 'react';
import './SubmitButton.css';

interface SubmitButtonProps {
    isLoading: boolean;
    text: string;
    loadingText?: string;
}

/**
 * SubmitButton Component
 * Single Responsibility: Render form submit button
 */
export const SubmitButton: React.FC<SubmitButtonProps> = ({
    isLoading,
    text,
    loadingText = 'Saving...'
}) => {
    return (
        <div className="form-actions">
            <button
                type="submit"
                disabled={isLoading}
                className="submit-btn"
                data-testid="submit-button"
            >
                {isLoading ? loadingText : text}
            </button>
        </div>
    );
};