import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { StarRating } from '../StarRating';

describe('StarRating', () => {
    const mockOnRatingChange = jest.fn();

    beforeEach(() => {
        mockOnRatingChange.mockClear();
    });

    it('renders 5 stars', () => {
        render(<StarRating rating={0} onRatingChange={mockOnRatingChange} />);

        const stars = screen.getAllByRole('button');
        expect(stars).toHaveLength(5);
    });

    it('shows filled stars based on rating', () => {
        render(<StarRating rating={3} readonly />);

        const stars = screen.getAllByRole('button');
        expect(stars[0]).toHaveClass('filled');
        expect(stars[1]).toHaveClass('filled');
        expect(stars[2]).toHaveClass('filled');
        expect(stars[3]).toHaveClass('empty');
        expect(stars[4]).toHaveClass('empty');
    });

    it('calls onRatingChange when star is clicked', async () => {
        const user = userEvent.setup();
        render(<StarRating rating={0} onRatingChange={mockOnRatingChange} />);

        const thirdStar = screen.getByLabelText('Rate 3 stars');
        await user.click(thirdStar);

        expect(mockOnRatingChange).toHaveBeenCalledWith(3);
    });

    it('does not call onRatingChange when readonly', async () => {
        render(<StarRating rating={0} onRatingChange={mockOnRatingChange} readonly />);

        const thirdStar = screen.getByLabelText('Rate 3 stars');
        expect(thirdStar).toBeDisabled();
        expect(mockOnRatingChange).not.toHaveBeenCalled();
    });

    it('does not call onRatingChange when disabled', async () => {
        render(<StarRating rating={0} onRatingChange={mockOnRatingChange} disabled />);

        const thirdStar = screen.getByLabelText('Rate 3 stars');
        expect(thirdStar).toBeDisabled();
        expect(mockOnRatingChange).not.toHaveBeenCalled();
    });

    it('shows rating value when readonly', () => {
        render(<StarRating rating={4.5} readonly />);

        expect(screen.getByText('4.5')).toBeInTheDocument();
    });

    it('highlights stars on hover', async () => {
        const user = userEvent.setup();
        render(<StarRating rating={0} onRatingChange={mockOnRatingChange} />);

        const fourthStar = screen.getByLabelText('Rate 4 stars');
        await user.hover(fourthStar);

        // Check that stars 1-4 are filled when hovering over 4th star
        const stars = screen.getAllByRole('button');
        expect(stars[0]).toHaveClass('filled');
        expect(stars[1]).toHaveClass('filled');
        expect(stars[2]).toHaveClass('filled');
        expect(stars[3]).toHaveClass('filled');
        expect(stars[4]).toHaveClass('empty');
    });
});