import React from 'react';
import type { CreateArticleRequest } from '../../../domain/entities/Article';
import { useFormState } from './hooks/useFormState';
import { useFormValidation } from './hooks/useFormValidation';
import { useTagsManagement } from './hooks/useTagsManagement';
import { categoryFormService } from './services/CategoryFormService';
import {
    FormField,
    TextInput,
    TextArea,
    SelectField,
    TagsInput,
    SubmitButton
} from './components';
import './ArticleForm.css';

interface ArticleFormProps {
    initialData?: Partial<CreateArticleRequest>;
    onSubmit: (data: CreateArticleRequest) => void;
    isLoading?: boolean;
    submitButtonText?: string;
    loadingText?: string;
}

/**
 * ArticleForm Component - Refactored following SOLID principles
 * 
 * Single Responsibility: Orchestrates form UI components and handles form submission
 * Open/Closed: Extensible through composition of smaller components
 * Liskov Substitution: Components can be substituted with compatible implementations
 * Interface Segregation: Each component has focused, minimal interfaces
 * Dependency Inversion: Depends on service abstractions, not concrete implementations
 */
export const ArticleForm: React.FC<ArticleFormProps> = ({
    initialData,
    onSubmit,
    isLoading = false,
    submitButtonText = 'Submit',
    loadingText = 'Saving...',
}) => {
    // Separate concerns using specialized hooks
    const { formData, updateField, resetForm } = useFormState(initialData);
    const { errors, validateForm, clearFieldError } = useFormValidation();

    const tagsManagement = useTagsManagement(
        formData.tags,
        (tags) => updateField('tags', tags)
    );

    // Use service abstraction instead of direct dependency
    const categories = categoryFormService.getCategories();
    const selectedCategory = categoryFormService.getCategoryById(formData.category);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (validateForm(formData)) {
            onSubmit({
                ...formData,
                subcategory: formData.subcategory || undefined,
            });
        }
    };

    const handleFieldChange = (field: keyof CreateArticleRequest, value: string) => {
        updateField(field, value);
        clearFieldError(field);
    };

    // Prepare category options
    const categoryOptions = categories.map(cat => ({
        value: cat.id,
        label: cat.name
    }));

    // Prepare subcategory options
    const subcategoryOptions = selectedCategory?.subcategories?.map(sub => ({
        value: sub.id,
        label: sub.name
    })) || [];

    return (
        <form onSubmit={handleSubmit} className="article-form" data-testid="article-form">
            <FormField label="Title" required error={errors.title} htmlFor="title">
                <TextInput
                    id="title"
                    value={formData.title}
                    onChange={(value) => handleFieldChange('title', value)}
                    placeholder="Enter article title..."
                    hasError={!!errors.title}
                />
            </FormField>

            <FormField label="Author" required error={errors.author} htmlFor="author">
                <TextInput
                    id="author"
                    value={formData.author}
                    onChange={(value) => handleFieldChange('author', value)}
                    placeholder="Enter author name..."
                    hasError={!!errors.author}
                />
            </FormField>

            <div className="form-row">
                <FormField label="Category" required error={errors.category} htmlFor="category">
                    <SelectField
                        id="category"
                        value={formData.category}
                        onChange={(value) => handleFieldChange('category', value)}
                        options={categoryOptions}
                        placeholder="Select a category"
                        hasError={!!errors.category}
                    />
                </FormField>

                {selectedCategory?.subcategories && subcategoryOptions.length > 0 && (
                    <FormField label="Subcategory" htmlFor="subcategory">
                        <SelectField
                            id="subcategory"
                            value={formData.subcategory || ''}
                            onChange={(value) => handleFieldChange('subcategory', value)}
                            options={subcategoryOptions}
                            placeholder="Select a subcategory (optional)"
                        />
                    </FormField>
                )}
            </div>

            <FormField label="Content" required error={errors.content} htmlFor="content">
                <TextArea
                    id="content"
                    value={formData.content}
                    onChange={(value) => handleFieldChange('content', value)}
                    placeholder="Write your article content here..."
                    hasError={!!errors.content}
                    rows={12}
                />
            </FormField>

            <FormField label="Tags" htmlFor="tags">
                <TagsInput
                    tags={formData.tags}
                    tagInput={tagsManagement.tagInput}
                    onTagInputChange={tagsManagement.updateTagInput}
                    onAddTag={tagsManagement.addTag}
                    onRemoveTag={tagsManagement.removeTag}
                    onKeyDown={tagsManagement.handleTagInputKeyDown}
                />
            </FormField>

            <div className="form-buttons">
                <button
                    type="button"
                    className="reset-btn"
                    data-testid="reset-button"
                    onClick={resetForm}
                >
                    Reset
                </button>
                <SubmitButton
                    isLoading={isLoading}
                    text={submitButtonText}
                    loadingText={loadingText}
                />
            </div>
        </form>
    );
};