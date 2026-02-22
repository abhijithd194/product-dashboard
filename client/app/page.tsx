'use client';

import { useEffect, useCallback } from 'react';
import Link from 'next/link';
import { Plus, PackageOpen, AlertCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { useProduct } from './context/ProductContext';
import ProductCard from './components/ProductCard';
import { LoadingGrid } from './components/LoadingSpinner';
import SearchFilter from './components/SearchFilter';

export default function HomePage() {
  const {
    products,
    loading,
    error,
    totalPages,
    currentPage,
    fetchProducts,
  } = useProduct();

  const loadProducts = useCallback(
    (page = 1) => {
      fetchProducts(page);
    },
    [fetchProducts]
  );

  useEffect(() => {
    loadProducts(1);
  }, [loadProducts]);

  return (
    <main className="main-content">
      <div className="page-header">
        <div>
          <h1 className="page-title">Products</h1>
          <p className="page-subtitle">Manage your product catalogue</p>
        </div>
        <Link href="/products/create" className="btn-primary">
          <Plus size={18} />
          Add Product
        </Link>
      </div>

      <SearchFilter onSearch={() => loadProducts(1)} />

      {error && (
        <div className="error-banner" role="alert">
          <AlertCircle size={20} />
          <div>
            <strong>Connection Error</strong>
            <p>{error}</p>
            <p className="error-hint">Make sure the backend server is running on port 5000.</p>
          </div>
          <button className="retry-btn" onClick={() => loadProducts(1)}>
            Retry
          </button>
        </div>
      )}

      {loading ? (
        <LoadingGrid />
      ) : products.length === 0 && !error ? (
        <div className="empty-state">
          <PackageOpen size={64} className="empty-icon" />
          <h2>No products found</h2>
          <p>Try adjusting your search or filters, or add your first product.</p>
          <Link href="/products/create" className="btn-primary">
            <Plus size={16} />
            Add Your First Product
          </Link>
        </div>
      ) : (
        <>
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="pagination" role="navigation" aria-label="Pagination">
              <button
                className="page-btn"
                onClick={() => loadProducts(currentPage - 1)}
                disabled={currentPage <= 1}
                aria-label="Previous page"
              >
                <ChevronLeft size={18} />
                Prev
              </button>
              <div className="page-numbers">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    className={`page-num ${p === currentPage ? 'active' : ''}`}
                    onClick={() => loadProducts(p)}
                    aria-current={p === currentPage ? 'page' : undefined}
                  >
                    {p}
                  </button>
                ))}
              </div>
              <button
                className="page-btn"
                onClick={() => loadProducts(currentPage + 1)}
                disabled={currentPage >= totalPages}
                aria-label="Next page"
              >
                Next
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </>
      )}
    </main>
  );
}
