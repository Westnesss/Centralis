import React from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { MobileNav } from './MobileNav';

interface AppShellProps {
  children: React.ReactNode;
}

/**
 * Container layout shell wrapping all views with persistent Header,
 * responsive MobileNav bottom bar, and Footer on the Paper (#F7F5F0) canvas.
 * @param props Container props with dynamic children content.
 */
export const AppShell: React.FC<AppShellProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-paper text-textMain pb-16 md:pb-0">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <MobileNav />
    </div>
  );
};
