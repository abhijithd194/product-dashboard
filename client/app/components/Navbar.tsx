'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag, Plus, Home } from 'lucide-react';

export default function Navbar() {
    const pathname = usePathname();

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link href="/" className="navbar-brand">
                    <ShoppingBag size={26} className="brand-icon" />
                    <span>ProductHub</span>
                </Link>
                <div className="navbar-links">
                    <Link href="/" className={`nav-link ${pathname === '/' ? 'active' : ''}`}>
                        <Home size={16} />
                        <span>Products</span>
                    </Link>
                    <Link href="/products/create" className="btn-primary nav-btn">
                        <Plus size={16} />
                        <span>Add Product</span>
                    </Link>
                </div>
            </div>
        </nav>
    );
}
