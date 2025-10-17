import React, { useState } from 'react';
import './StarRating.css';

interface StarRatingProps {
    rating: number;
    onRatingChange?: (rating: number) => void;
    readonly?: boolean;
    size?: 'small' | 'medium' | 'large';
    disabled?: boolean;
    userRating?: number;
    hasRated?: boolean;
    showUserRating?: boolean;
    'data-testid'?: string;
}

export const StarRating: React.FC<StarRatingProps> = ({
    rating,
    onRatingChange,
    readonly = false,
    size = 'medium',
    disabled = false,
    userRating,
    hasRated = false,
    showUserRating = false,
    'data-testid': testId = 'star-rating',
}) => {
    const [hoverRating, setHoverRating] = useState(0);

    const handleStarClick = (starRating: number) => {
        if (!readonly && !disabled && !hasRated && onRatingChange) {
            onRatingChange(starRating);
        }
    };

    const handleStarHover = (starRating: number) => {
        if (!readonly && !disabled && !hasRated) {
            setHoverRating(starRating);
        }
    };

    const handleMouseLeave = () => {
        if (!readonly && !disabled && !hasRated) {
            setHoverRating(0);
        }
    };

    // Show user rating if they've rated, otherwise show hover or average rating
    const displayRating = showUserRating && hasRated && userRating
        ? userRating
        : hoverRating || rating;

    const isInteractive = !readonly && !disabled && !hasRated;

    return (
        <div
            className={`star-rating ${size} ${isInteractive ? 'interactive' : 'readonly'} ${hasRated ? 'user-rated' : ''}`}
            onMouseLeave={handleMouseLeave}
            data-testid={testId}
        >
            {[1, 2, 3, 4, 5].map((star) => (
                <button
                    key={star}
                    type="button"
                    className={`star ${star <= displayRating ? 'filled' : 'empty'} ${showUserRating && hasRated && userRating && star <= userRating ? 'user-rating' : ''
                        }`}
                    onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handleStarClick(star);
                    }}
                    onMouseEnter={() => handleStarHover(star)}
                    disabled={readonly || disabled || hasRated}
                    aria-label={`Rate ${star} star${star !== 1 ? 's' : ''}`}
                    style={{ pointerEvents: isInteractive ? 'auto' : 'none' }}
                    data-testid={`star-${star}`}
                >
                    ★
                </button>
            ))}
            {readonly && (
                <span className="rating-value">
                    {rating.toFixed(1)}
                </span>
            )}
            {showUserRating && hasRated && userRating && (
                <span className="user-rating-text">
                    Your rating: {userRating}/5
                </span>
            )}
        </div>
    );
};