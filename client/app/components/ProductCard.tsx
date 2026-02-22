'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Pencil, Trash2, Tag, DollarSign } from 'lucide-react';
import { Product, useProduct } from '../context/ProductContext';

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const { deleteProduct } = useProduct();
    const [deleting, setDeleting] = useState(false);
    const [imgError, setImgError] = useState(false);
    const router = useRouter();

    const handleDelete = async () => {
        if (!confirm(`Delete "${product.title}"? This cannot be undone.`)) return;
        setDeleting(true);
        await deleteProduct(product._id);
        setDeleting(false);
    };

    const handleEdit = () => {
        router.push(`/products/${product._id}/edit`);
    };

    const placeholderImg = `https://placehold.co/400x250/1e293b/94a3b8?text=${encodeURIComponent(product.title.slice(0, 12))}`;

    return (
        <div className="product-card">
            <div className="card-image-wrapper">
                <Image
                    src={imgError || !product.image ? placeholderImg : product.image}
                    alt={product.title}
                    fill
                    className="card-image"
                    onError={() => setImgError(true)}
                    unoptimized
                />
                <div className="card-category-badge">
                    <Tag size={11} />
                    {product.category || 'General'}
                </div>
            </div>

            <div className="card-body">
                <h3 className="card-title" title={product.title}>
                    {product.title}
                </h3>
                <p className="card-description">
                    {product.description || 'No description provided.'}
                </p>
                <div className="card-footer">
                    <div className="card-price">
                        <DollarSign size={16} />
                        <span>{Number(product.price).toFixed(2)}</span>
                    </div>
                    <div className="card-actions">
                        <button
                            className="btn-icon btn-edit"
                            onClick={handleEdit}
                            title="Edit product"
                            aria-label="Edit product"
                        >
                            <Pencil size={15} />
                        </button>
                        <button
                            className="btn-icon btn-delete"
                            onClick={handleDelete}
                            disabled={deleting}
                            title="Delete product"
                            aria-label="Delete product"
                        >
                            {deleting ? (
                                <span className="spinner-xs" />
                            ) : (
                                <Trash2 size={15} />
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
