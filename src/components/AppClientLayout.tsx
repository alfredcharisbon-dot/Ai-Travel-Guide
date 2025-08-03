
"use client";

import React, { type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AppHeader } from '@/components/AppHeader'; 
import { Button } from '@/components/ui/button';
import dynamic from 'next/dynamic';

const MotionMain = dynamic(
  () => import('framer-motion').then(mod => mod.motion.main),
  { ssr: false }
);

const AppClientLayout = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname();
  // Define paths where the header should not be shown or has a different style
  const noHeaderPaths = ['/login', '/signup']; // Kept for safety, though pages are removed
  const showHeader = !noHeaderPaths.includes(pathname);

  return (
    <>
      {showHeader && <AppHeader />}
      <MotionMain // Use the dynamically imported component
        key={pathname} // Animate on route change
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3 }}
        className="flex-1" // Ensure main content can grow
      >
        {children}
      </MotionMain>
      {showHeader && ( // Only show footer if header is shown
        <footer className="py-8 md:px-8 border-t bg-background/95">
          <div className="container flex flex-col items-center justify-between gap-6 md:h-24 md:flex-row max-w-screen-2xl mx-auto">
            <p className="text-balance text-center text-sm leading-loose text-muted-foreground md:text-left">
              &copy; {new Date().getFullYear()} Ai-Travel-Guide. Your adventure starts here.
            </p>
            <nav className="flex flex-wrap justify-center gap-4 sm:gap-6">
              <Button variant="link" asChild className="text-sm text-muted-foreground hover:text-primary p-0">
                <Link href="/about">About Us</Link>
              </Button>
              <Button variant="link" asChild className="text-sm text-muted-foreground hover:text-primary p-0">
                <Link href="/destinations">Destinations</Link>
              </Button>
              <Button variant="link" asChild className="text-sm text-muted-foreground hover:text-primary p-0">
                <Link href="/contact">Contact</Link>
              </Button>
              <Button variant="link" asChild className="text-sm text-muted-foreground hover:text-primary p-0">
                <Link href="/privacy-policy">Privacy Policy</Link> 
              </Button>
              <Button variant="link" asChild className="text-sm text-muted-foreground hover:text-primary p-0">
                <Link href="/terms-of-service">Terms of Service</Link>
              </Button>
            </nav>
          </div>
        </footer>
      )}
    </>
  );
};

export default AppClientLayout;
