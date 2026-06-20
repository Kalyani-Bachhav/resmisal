import type { Metadata } from 'next';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import { MenuProvider } from '@/context/MenuContext';
import Navbar from '@/components/Navbar';

export const metadata: Metadata = {
  title: 'MisAll – Authentic Misal Pav Restaurant',
  description: 'Experience the authentic taste of Maharashtra with our handcrafted Misal varieties. Order your favourite Misal Pav online.',
  keywords: 'misal, misal pav, puneri misal, kolhapuri misal, maharashtrian food, spicy food',
  openGraph: {
    title: 'MisAll – Authentic Misal Pav Restaurant',
    description: 'Experience the authentic taste of Maharashtra with our handcrafted Misal varieties.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <MenuProvider>
          <CartProvider>
            <Navbar />
            <main>{children}</main>
          </CartProvider>
        </MenuProvider>
      </body>
    </html>
  );
}
