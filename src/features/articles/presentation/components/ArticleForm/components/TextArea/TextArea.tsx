import React from 'react';
import './TextArea.css';

interface TextAreaProps {
    id: string;
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    hasError?: boolean;
    rows?: number;
}

/**
 * TextArea Component
 * Single Responsibility: Render textarea field
 */
export const TextArea: React.FC<TextAreaProps> = ({
    id,
    value,
    onChange,
    placeholder,
    hasError = false,
    rows = 12
}) => {
    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        onChange(e.target.value);
    };

    return (
        <textarea
            id={id}
            value={value}
            onChange={handleChange}
            className={`form-textarea ${hasError ? 'error' : ''}`}
            placeholder={placeholder}
            rows={rows}
            data-testid={`${id}-textarea`}
        />
    );
};