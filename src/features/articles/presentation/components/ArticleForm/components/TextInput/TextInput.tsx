import React from 'react';
import './TextInput.css';

interface TextInputProps {
    id: string;
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    hasError?: boolean;
    type?: 'text' | 'email' | 'password';
}

/**
 * TextInput Component
 * Single Responsibility: Render text input field
 */
export const TextInput: React.FC<TextInputProps> = ({
    id,
    value,
    onChange,
    placeholder,
    hasError = false,
    type = 'text'
}) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        onChange(e.target.value);
    };

    return (
        <input
            type={type}
            id={id}
            value={value}
            onChange={handleChange}
            className={`form-input ${hasError ? 'error' : ''}`}
            placeholder={placeholder}
            data-testid={`${id}-input`}
        />
    );
};