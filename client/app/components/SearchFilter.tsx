'use client';

import { useEffect, useRef } from 'react';
import { Search, Filter, X } from 'lucide-react';
import { useProduct } from '../context/ProductContext';

const CATEGORIES = [
    'All',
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

interface SearchFilterProps {
    onSearch: () => void;
}

export default function SearchFilter({ onSearch }: SearchFilterProps) {
    const { search, setSearch, categoryFilter, setCategoryFilter, total } = useProduct();
    const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const handleSearch = (value: string) => {
        setSearch(value);
        if (debounceRef.current) clearTimeout(debounceRef.current);
        debounceRef.current = setTimeout(() => {
            onSearch();
        }, 400);
    };

    const handleCategory = (value: string) => {
        setCategoryFilter(value);
        onSearch();
    };

    const clearFilters = () => {
        setSearch('');
        setCategoryFilter('All');
        onSearch();
    };

    const hasFilters = search || categoryFilter !== 'All';

    useEffect(() => {
        return () => {
            if (debounceRef.current) clearTimeout(debounceRef.current);
        };
    }, []);

    return (
        <div className="search-filter-bar">
            <div className="search-input-wrapper">
                <Search size={18} className="search-icon" />
                <input
                    type="search"
                    className="search-input"
                    placeholder="Search products by title..."
                    value={search}
                    onChange={(e) => handleSearch(e.target.value)}
                    id="search-products"
                    aria-label="Search products"
                />
                {search && (
                    <button className="clear-btn" onClick={() => handleSearch('')} aria-label="Clear search">
                        <X size={14} />
                    </button>
                )}
            </div>

            <div className="filter-wrapper">
                <Filter size={16} className="filter-icon" />
                <select
                    className="category-select"
                    value={categoryFilter}
                    onChange={(e) => handleCategory(e.target.value)}
                    aria-label="Filter by category"
                    id="category-filter"
                >
                    {CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                            {cat}
                        </option>
                    ))}
                </select>
            </div>

            {hasFilters && (
                <button className="clear-filters-btn" onClick={clearFilters}>
                    <X size={14} />
                    Clear filters
                </button>
            )}

            <span className="results-count">{total} {total === 1 ? 'product' : 'products'} found</span>
        </div>
    );
}
