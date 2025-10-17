import { truncateContent, formatTagsForDisplay } from '../textUtils';

describe('textUtils', () => {
    describe('truncateContent', () => {
        it('returns original content if shorter than max length', () => {
            const content = 'Short content';
            const result = truncateContent(content, 150);
            expect(result).toBe('Short content');
        });

        it('truncates content if longer than max length', () => {
            const content = 'This is a very long content that should be truncated because it exceeds the maximum length allowed for display in the card component.';
            const result = truncateContent(content, 50);
            expect(result).toBe('This is a very long content that should be truncat...');
            expect(result.length).toBe(53); // 50 + '...'
        });

        it('uses default max length of 150', () => {
            const content = 'A'.repeat(200);
            const result = truncateContent(content);
            expect(result.length).toBe(153); // 150 + '...'
        });

        it('handles empty content', () => {
            const result = truncateContent('');
            expect(result).toBe('');
        });
    });

    describe('formatTagsForDisplay', () => {
        it('returns all tags if count is within limit', () => {
            const tags = ['react', 'javascript'];
            const result = formatTagsForDisplay(tags, 3);

            expect(result.visibleTags).toEqual(['react', 'javascript']);
            expect(result.hasMoreTags).toBe(false);
            expect(result.remainingCount).toBe(0);
        });

        it('limits tags and shows remaining count', () => {
            const tags = ['react', 'javascript', 'typescript', 'node', 'express'];
            const result = formatTagsForDisplay(tags, 3);

            expect(result.visibleTags).toEqual(['react', 'javascript', 'typescript']);
            expect(result.hasMoreTags).toBe(true);
            expect(result.remainingCount).toBe(2);
        });

        it('uses default max tags of 3', () => {
            const tags = ['react', 'javascript', 'typescript', 'node'];
            const result = formatTagsForDisplay(tags);

            expect(result.visibleTags).toHaveLength(3);
            expect(result.hasMoreTags).toBe(true);
            expect(result.remainingCount).toBe(1);
        });

        it('handles empty tags array', () => {
            const result = formatTagsForDisplay([]);

            expect(result.visibleTags).toEqual([]);
            expect(result.hasMoreTags).toBe(false);
            expect(result.remainingCount).toBe(0);
        });
    });
});