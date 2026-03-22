import { ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';

interface LayoutProps {
  children: ReactNode;
  cartCount?: number;
  wishlistCount?: number;
}

export default function Layout({ children, cartCount = 0, wishlistCount = 0 }: LayoutProps) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header cartCount={cartCount} wishlistCount={wishlistCount} />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
