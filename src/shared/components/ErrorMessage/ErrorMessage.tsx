import React from 'react';
import './ErrorMessage.css';

interface ErrorMessageProps {
    message: string;
    onRetry?: () => void;
    type?: 'error' | 'warning' | 'info';
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({
    message,
    onRetry,
    type = 'error',
}) => {
    return (
        <div className={`error-message ${type}`} data-testid="error-message">
            <div className="error-content">
                <div className="error-icon">
                    {type === 'error' && '❌'}
                    {type === 'warning' && '⚠️'}
                    {type === 'info' && 'ℹ️'}
                </div>
                <div className="error-text">
                    <h3 className="error-title">
                        {type === 'error' && 'Something went wrong'}
                        {type === 'warning' && 'Warning'}
                        {type === 'info' && 'Information'}
                    </h3>
                    <p className="error-description">{message}</p>
                </div>
            </div>
            {onRetry && (
                <button className="retry-button" onClick={onRetry} data-testid="retry-button">
                    Try Again
                </button>
            )}
        </div>
    );
};