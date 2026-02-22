'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Save, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { ProductFormData, useProduct } from '../context/ProductContext';

const CATEGORIES = [
    'Electronics',
    'Clothing',
    'Books',
    'Home & Garden',
    'Sports',
    'Toys',
    'Food & Beverages',
    'Health & Beauty',
    'Automotive',
    'General',
];

interface ProductFormProps {
    productId?: string;
    defaultValues?: Partial<ProductFormData>;
    isEdit?: boolean;
}

export default function ProductForm({ productId, defaultValues, isEdit = false }: ProductFormProps) {
    const { createProduct, updateProduct } = useProduct();
    const router = useRouter();
    const [submitting, setSubmitting] = useState(false);
    const [previewImg, setPreviewImg] = useState(defaultValues?.image || '');

    const {
        register,
        handleSubmit,
        reset,
        watch,
        formState: { errors },
    } = useForm<ProductFormData>({
        defaultValues: {
            title: defaultValues?.title || '',
            description: defaultValues?.description || '',
            price: defaultValues?.price || '',
            category: defaultValues?.category || 'General',
            image: defaultValues?.image || '',
        },
    });

    useEffect(() => {
        if (defaultValues) {
            reset({
                title: defaultValues.title || '',
                description: defaultValues.description || '',
                price: defaultValues.price || '',
                category: defaultValues.category || 'General',
                image: defaultValues.image || '',
            });
            setPreviewImg(defaultValues.image || '');
        }
    }, [defaultValues, reset]);

    const imageVal = watch('image');
    useEffect(() => {
        setPreviewImg(imageVal || '');
    }, [imageVal]);

    const onSubmit = async (data: ProductFormData) => {
        setSubmitting(true);
        let success = false;
        if (isEdit && productId) {
            success = await updateProduct(productId, data);
        } else {
            success = await createProduct(data);
        }
        setSubmitting(false);
        if (success) router.push('/');
    };

    return (
        <div className="form-page">
            <div className="form-header">
                <Link href="/" className="back-link">
                    <ArrowLeft size={18} />
                    Back to Products
                </Link>
                <h1 className="form-title">
                    {isEdit ? 'Edit Product' : 'Create New Product'}
                </h1>
                <p className="form-subtitle">
                    {isEdit ? 'Update the product details below.' : 'Fill in the form to add a new product.'}
                </p>
            </div>

            <div className="form-layout">
                {/* Preview Panel */}
                <div className="form-preview">
                    <h3 className="preview-label">Image Preview</h3>
                    <div className="preview-image-box">
                        {previewImg ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                                src={previewImg}
                                alt="Preview"
                                className="preview-img"
                                onError={(e) => {
                                    (e.target as HTMLImageElement).src =
                                        'https://placehold.co/400x300/1e293b/94a3b8?text=Invalid+URL';
                                }}
                            />
                        ) : (
                            <div className="preview-placeholder">
                                <span>🖼️</span>
                                <p>Enter an image URL to preview</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit(onSubmit)} className="product-form" noValidate>
                    {/* Title */}
                    <div className="form-group">
                        <label htmlFor="title" className="form-label">
                            Title <span className="required">*</span>
                        </label>
                        <input
                            id="title"
                            type="text"
                            className={`form-input ${errors.title ? 'input-error' : ''}`}
                            placeholder="e.g. Wireless Noise Cancelling Headphones"
                            {...register('title', {
                                required: 'Title is required',
                                minLength: { value: 2, message: 'Title must be at least 2 characters' },
                                maxLength: { value: 120, message: 'Title must be under 120 characters' },
                            })}
                        />
                        {errors.title && <p className="error-msg">{errors.title.message}</p>}
                    </div>

                    {/* Description */}
                    <div className="form-group">
                        <label htmlFor="description" className="form-label">
                            Description
                        </label>
                        <textarea
                            id="description"
                            className="form-textarea"
                            rows={4}
                            placeholder="Describe the product features, specifications..."
                            {...register('description', {
                                maxLength: { value: 1000, message: 'Description must be under 1000 characters' },
                            })}
                        />
                        {errors.description && <p className="error-msg">{errors.description.message}</p>}
                    </div>

                    {/* Price & Category row */}
                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="price" className="form-label">
                                Price (USD) <span className="required">*</span>
                            </label>
                            <div className="input-prefix-wrapper">
                                <span className="input-prefix">$</span>
                                <input
                                    id="price"
                                    type="number"
                                    step="0.01"
                                    min="0"
                                    className={`form-input input-with-prefix ${errors.price ? 'input-error' : ''}`}
                                    placeholder="0.00"
                                    {...register('price', {
                                        required: 'Price is required',
                                        min: { value: 0, message: 'Price must be a positive number' },
                                        valueAsNumber: true,
                                    })}
                                />
                            </div>
                            {errors.price && <p className="error-msg">{errors.price.message}</p>}
                        </div>

                        <div className="form-group">
                            <label htmlFor="category" className="form-label">
                                Category
                            </label>
                            <select id="category" className="form-select" {...register('category')}>
                                {CATEGORIES.map((cat) => (
                                    <option key={cat} value={cat}>
                                        {cat}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Image URL */}
                    <div className="form-group">
                        <label htmlFor="image" className="form-label">
                            Image URL
                        </label>
                        <input
                            id="image"
                            type="url"
                            className="form-input"
                            placeholder="https://example.com/product-image.jpg"
                            {...register('image')}
                        />
                        <p className="form-hint">Enter a direct link to the product image.</p>
                    </div>

                    <button type="submit" className="btn-submit" disabled={submitting}>
                        {submitting ? (
                            <>
                                <Loader2 size={18} className="spin" />
                                {isEdit ? 'Saving...' : 'Creating...'}
                            </>
                        ) : (
                            <>
                                <Save size={18} />
                                {isEdit ? 'Save Changes' : 'Create Product'}
                            </>
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
}
