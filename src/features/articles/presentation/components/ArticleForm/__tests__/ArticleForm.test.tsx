import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ArticleForm } from '../ArticleForm';
import type { CreateArticleRequest } from '../../../../domain/entities/Article';

describe('ArticleForm', () => {
    const mockOnSubmit = jest.fn();

    beforeEach(() => {
        mockOnSubmit.mockClear();
    });

    const defaultProps = {
        onSubmit: mockOnSubmit,
        isLoading: false,
        submitButtonText: 'Create Article',
    };

    it('renders all form fields', () => {
        render(<ArticleForm {...defaultProps} />);

        expect(screen.getByLabelText(/title/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/author/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/category/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/content/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/tags/i)).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /create article/i })).toBeInTheDocument();
    });

    it('shows validation errors for required fields', async () => {
        const user = userEvent.setup();
        render(<ArticleForm {...defaultProps} />);

        const submitButton = screen.getByRole('button', { name: /create article/i });
        await user.click(submitButton);

        expect(screen.getByText('Title is required')).toBeInTheDocument();
        expect(screen.getByText('Content is required')).toBeInTheDocument();
        expect(screen.getByText('Category is required')).toBeInTheDocument();
        expect(screen.getByText('Author is required')).toBeInTheDocument();
        expect(mockOnSubmit).not.toHaveBeenCalled();
    });

    it('submits form with valid data', async () => {
        const user = userEvent.setup();
        render(<ArticleForm {...defaultProps} />);

        // Fill in required fields
        await user.type(screen.getByLabelText(/title/i), 'Test Article');
        await user.type(screen.getByLabelText(/author/i), 'John Doe');
        await user.selectOptions(screen.getByLabelText(/category/i), 'technology');
        await user.type(screen.getByLabelText(/content/i), 'This is test content for the article.');

        const submitButton = screen.getByRole('button', { name: /create article/i });
        await user.click(submitButton);

        await waitFor(() => {
            expect(mockOnSubmit).toHaveBeenCalledWith({
                title: 'Test Article',
                author: 'John Doe',
                category: 'technology',
                subcategory: undefined,
                content: 'This is test content for the article.',
                tags: [],
            });
        });
    });

    it('handles tag addition and removal', async () => {
        const user = userEvent.setup();
        render(<ArticleForm {...defaultProps} />);

        const tagInput = screen.getByLabelText(/tags/i);
        const addTagButton = screen.getByRole('button', { name: /add tag/i });

        // Add a tag
        await user.type(tagInput, 'react');
        await user.click(addTagButton);

        expect(screen.getByText('react')).toBeInTheDocument();
        expect(tagInput).toHaveValue('');

        // Add another tag by pressing Enter
        await user.type(tagInput, 'javascript');
        await user.keyboard('{Enter}');

        expect(screen.getByText('javascript')).toBeInTheDocument();

        // Remove a tag
        const removeButton = screen.getAllByLabelText(/remove.*tag/i)[0];
        await user.click(removeButton);

        expect(screen.queryByText('react')).not.toBeInTheDocument();
        expect(screen.getByText('javascript')).toBeInTheDocument();
    });

    it('shows subcategory field when technology category is selected', async () => {
        const user = userEvent.setup();
        render(<ArticleForm {...defaultProps} />);

        const categorySelect = screen.getByLabelText(/category/i);
        await user.selectOptions(categorySelect, 'technology');

        expect(screen.getByLabelText(/subcategory/i)).toBeInTheDocument();
    });

    it('populates form with initial data', () => {
        const initialData: Partial<CreateArticleRequest> = {
            title: 'Existing Article',
            author: 'Jane Doe',
            category: 'science',
            content: 'Existing content',
            tags: ['science', 'research'],
        };

        render(<ArticleForm {...defaultProps} initialData={initialData} />);

        expect(screen.getByDisplayValue('Existing Article')).toBeInTheDocument();
        expect(screen.getByDisplayValue('Jane Doe')).toBeInTheDocument();
        expect(screen.getByDisplayValue('Existing content')).toBeInTheDocument();

        // Check that the category select has the correct value
        const categorySelect = screen.getByLabelText(/category/i) as HTMLSelectElement;
        expect(categorySelect.value).toBe('science');

        // Check that tags are displayed
        expect(screen.getByText('science')).toBeInTheDocument();
        expect(screen.getByText('research')).toBeInTheDocument();
    });

    it('disables submit button when loading', () => {
        render(<ArticleForm {...defaultProps} isLoading={true} />);

        const submitButton = screen.getByRole('button', { name: /saving/i });
        expect(submitButton).toBeDisabled();
    });

    it('clears validation errors when user starts typing', async () => {
        const user = userEvent.setup();
        render(<ArticleForm {...defaultProps} />);

        // Trigger validation errors
        const submitButton = screen.getByRole('button', { name: /create article/i });
        await user.click(submitButton);

        expect(screen.getByText('Title is required')).toBeInTheDocument();

        // Start typing in title field
        const titleInput = screen.getByLabelText(/title/i);
        await user.type(titleInput, 'T');

        expect(screen.queryByText('Title is required')).not.toBeInTheDocument();
    });
});