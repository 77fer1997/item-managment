export interface Category {
    id: string;
    name: string;
    description: string;
    subcategories?: Subcategory[];
}

export interface Subcategory {
    id: string;
    name: string;
    description: string;
    categoryId: string;
}

export const CATEGORIES: Category[] = [
    {
        id: 'technology',
        name: 'Technology',
        description: 'Articles about technology and innovation',
        subcategories: [
            { id: 'web-dev', name: 'Web Development', description: 'Frontend and backend development', categoryId: 'technology' },
            { id: 'mobile', name: 'Mobile Development', description: 'iOS and Android development', categoryId: 'technology' },
            { id: 'ai-ml', name: 'AI & Machine Learning', description: 'Artificial Intelligence and ML topics', categoryId: 'technology' }
        ]
    },
    {
        id: 'science',
        name: 'Science',
        description: 'Scientific articles and research',
        subcategories: []
    },
    {
        id: 'lifestyle',
        name: 'Lifestyle',
        description: 'Lifestyle and personal development articles',
        subcategories: []
    }
];