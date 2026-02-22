import type { Metadata } from 'next';
import './globals.css';
import Navbar from './components/Navbar';
import { ProductProvider } from './context/ProductContext';
import { Toaster } from 'react-hot-toast';

export const metadata: Metadata = {
  title: 'ProductHub — Product Management Dashboard',
  description:
    'Full-stack MERN product management dashboard. Create, read, update, and delete products with search, filter, and pagination.',
  keywords: ['products', 'dashboard', 'MERN', 'Next.js', 'management'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ProductProvider>
          <div className="app-wrapper">
            <Navbar />
            {children}
          </div>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3500,
              style: {
                background: '#1e293b',
                color: '#f1f5f9',
                border: '1px solid #334155',
                borderRadius: '10px',
                fontSize: '0.875rem',
                fontFamily: 'Inter, sans-serif',
              },
              success: {
                iconTheme: { primary: '#10b981', secondary: '#0f172a' },
              },
              error: {
                iconTheme: { primary: '#ef4444', secondary: '#0f172a' },
              },
            }}
          />
        </ProductProvider>
      </body>
    </html>
  );
}
