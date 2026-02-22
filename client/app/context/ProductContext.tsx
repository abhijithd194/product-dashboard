'use client';

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export interface Product {
    _id: string;
    title: string;
    description: string;
    price: number;
    category: string;
    image: string;
    createdAt: string;
    updatedAt: string;
}

export interface ProductFormData {
    title: string;
    description?: string;
    price: number | string;
    category?: string;
    image?: string;
}

interface ProductContextType {
    products: Product[];
    loading: boolean;
    error: string | null;
    totalPages: number;
    currentPage: number;
    total: number;
    search: string;
    categoryFilter: string;
    setSearch: (s: string) => void;
    setCategoryFilter: (c: string) => void;
    fetchProducts: (page?: number) => Promise<void>;
    getProductById: (id: string) => Promise<Product | null>;
    createProduct: (data: ProductFormData) => Promise<boolean>;
    updateProduct: (id: string, data: ProductFormData) => Promise<boolean>;
    deleteProduct: (id: string) => Promise<boolean>;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export function ProductProvider({ children }: { children: ReactNode }) {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [totalPages, setTotalPages] = useState(1);
    const [currentPage, setCurrentPage] = useState(1);
    const [total, setTotal] = useState(0);
    const [search, setSearch] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('All');

    const fetchProducts = useCallback(
        async (page = 1) => {
            setLoading(true);
            setError(null);
            try {
                const params: Record<string, string | number> = { page, limit: 12 };
                if (search) params.search = search;
                if (categoryFilter && categoryFilter !== 'All') params.category = categoryFilter;

                const { data } = await axios.get(`${API_URL}/products`, { params });
                setProducts(data.products);
                setTotalPages(data.totalPages);
                setCurrentPage(data.currentPage);
                setTotal(data.total);
            } catch (err: unknown) {
                const msg = axios.isAxiosError(err)
                    ? err.response?.data?.message || 'Failed to fetch products'
                    : 'Failed to fetch products';
                setError(msg);
            } finally {
                setLoading(false);
            }
        },
        [search, categoryFilter]
    );

    const getProductById = async (id: string): Promise<Product | null> => {
        try {
            const { data } = await axios.get(`${API_URL}/products/${id}`);
            return data;
        } catch {
            return null;
        }
    };

    const createProduct = async (formData: ProductFormData): Promise<boolean> => {
        try {
            await axios.post(`${API_URL}/products`, formData);
            toast.success('Product created successfully!');
            return true;
        } catch (err: unknown) {
            const msg = axios.isAxiosError(err)
                ? err.response?.data?.message || 'Failed to create product'
                : 'Failed to create product';
            toast.error(msg);
            return false;
        }
    };

    const updateProduct = async (id: string, formData: ProductFormData): Promise<boolean> => {
        try {
            await axios.put(`${API_URL}/products/${id}`, formData);
            toast.success('Product updated successfully!');
            return true;
        } catch (err: unknown) {
            const msg = axios.isAxiosError(err)
                ? err.response?.data?.message || 'Failed to update product'
                : 'Failed to update product';
            toast.error(msg);
            return false;
        }
    };

    const deleteProduct = async (id: string): Promise<boolean> => {
        try {
            await axios.delete(`${API_URL}/products/${id}`);
            setProducts((prev) => prev.filter((p) => p._id !== id));
            toast.success('Product deleted!');
            return true;
        } catch (err: unknown) {
            const msg = axios.isAxiosError(err)
                ? err.response?.data?.message || 'Failed to delete product'
                : 'Failed to delete product';
            toast.error(msg);
            return false;
        }
    };

    return (
        <ProductContext.Provider
            value={{
                products,
                loading,
                error,
                totalPages,
                currentPage,
                total,
                search,
                categoryFilter,
                setSearch,
                setCategoryFilter,
                fetchProducts,
                getProductById,
                createProduct,
                updateProduct,
                deleteProduct,
            }}
        >
            {children}
        </ProductContext.Provider>
    );
}

export function useProduct() {
    const ctx = useContext(ProductContext);
    if (!ctx) throw new Error('useProduct must be used within ProductProvider');
    return ctx;
}
