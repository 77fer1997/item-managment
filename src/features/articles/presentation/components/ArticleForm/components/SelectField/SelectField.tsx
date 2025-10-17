import React from 'react';
import './SelectField.css';

interface SelectOption {
    value: string;
    label: string;
}

interface SelectFieldProps {
    id: string;
    value: string;
    onChange: (value: string) => void;
    options: SelectOption[];
    placeholder?: string;
    hasError?: boolean;
}

/**
 * SelectField Component
 * Single Responsibility: Render select dropdown field
 */
export const SelectField: React.FC<SelectFieldProps> = ({
    id,
    value,
    onChange,
    options,
    placeholder = "Select an option",
    hasError = false
}) => {
    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        onChange(e.target.value);
    };

    return (
        <select
            id={id}
            value={value}
            onChange={handleChange}
            className={`form-select ${hasError ? 'error' : ''}`}
            data-testid={`${id}-select`}
        >
            <option value="">{placeholder}</option>
            {options.map((option) => (
                <option key={option.value} value={option.value}>
                    {option.label}
                </option>
            ))}
        </select>
    );
};