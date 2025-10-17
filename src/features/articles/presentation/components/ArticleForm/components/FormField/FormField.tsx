import React from 'react';
import './FormField.css';

interface FormFieldProps {
    label: string;
    required?: boolean;
    error?: string;
    children: React.ReactNode;
    htmlFor?: string;
}

/**
 * FormField Component
 * Single Responsibility: Render form field with label and error
 */
export const FormField: React.FC<FormFieldProps> = ({
    label,
    required = false,
    error,
    children,
    htmlFor
}) => {
    return (
        <div className="form-group">
            <label className="form-label" htmlFor={htmlFor}>
                {label} {required && '*'}
            </label>
            {children}
            {error && <span className="error-message" data-testid={`${label.toLowerCase()}-error`}>{error}</span>}
        </div>
    );
};