'use client';

export function LoadingGrid() {
    return (
        <div className="product-grid" aria-label="Loading products">
            {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="skeleton-card">
                    <div className="skeleton skeleton-img" />
                    <div className="skeleton-body">
                        <div className="skeleton skeleton-title" />
                        <div className="skeleton skeleton-text" />
                        <div className="skeleton skeleton-text short" />
                        <div className="skeleton-footer">
                            <div className="skeleton skeleton-price" />
                            <div className="skeleton skeleton-actions" />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}

export function LoadingSpinner({ size = 40 }: { size?: number }) {
    return (
        <div className="spinner-wrapper" role="status" aria-label="Loading">
            <svg
                width={size}
                height={size}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="spinner-svg"
            >
                <path d="M21 12a9 9 0 1 1-6.219-8.56" />
            </svg>
        </div>
    );
}
