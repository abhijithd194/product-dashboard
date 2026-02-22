'use client';

import { useEffect, useState } from 'react';
import { use } from 'react';
import { AlertCircle } from 'lucide-react';
import { useProduct, Product } from '../../../context/ProductContext';
import ProductForm from '../../../components/ProductForm';
import { LoadingSpinner } from '../../../components/LoadingSpinner';

interface EditPageProps {
    params: Promise<{ id: string }>;
}

export default function EditProductPage({ params }: EditPageProps) {
    const { id } = use(params);
    const { getProductById } = useProduct();
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [notFound, setNotFound] = useState(false);

    useEffect(() => {
        (async () => {
            const p = await getProductById(id);
            if (!p) setNotFound(true);
            else setProduct(p);
            setLoading(false);
        })();
    }, [id, getProductById]);

    if (loading) {
        return (
            <div className="center-page">
                <LoadingSpinner size={48} />
                <p>Loading product...</p>
            </div>
        );
    }

    if (notFound || !product) {
        return (
            <div className="center-page error-page">
                <AlertCircle size={64} />
                <h2>Product not found</h2>
                <p>The product you&apos;re looking for doesn&apos;t exist or has been deleted.</p>
            </div>
        );
    }

    return (
        <ProductForm
            productId={product._id}
            defaultValues={{
                title: product.title,
                description: product.description,
                price: product.price,
                category: product.category,
                image: product.image,
            }}
            isEdit
        />
    );
}
