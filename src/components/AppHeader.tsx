
"use client";

import Link from 'next/link';
import { Compass, PlusCircle, Info, Phone, Map, HomeIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';

export function AppHeader() {
  const router = useRouter();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm">
      <div className="container flex h-20 items-center max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/" className="mr-6 flex items-center space-x-3">
          <Compass className="h-10 w-10 text-primary" />
          <span className="font-bold text-3xl text-primary tracking-tight">Ai-Travel-Guide</span>
        </Link>
        
        <nav className="flex-1 flex items-center justify-end space-x-1 md:space-x-2">
            <>
              <Button variant="ghost" onClick={() => router.push('/')} className="text-foreground/80 hover:text-primary">
                <HomeIcon className="mr-0 md:mr-2 h-5 w-5" />
                <span className="hidden md:inline">Home</span>
              </Button>
              <Button variant="ghost" onClick={() => router.push('/destinations')} className="text-foreground/80 hover:text-primary">
                <Map className="mr-0 md:mr-2 h-5 w-5" />
                <span className="hidden md:inline">Destinations</span>
              </Button>
              <Button variant="ghost" onClick={() => router.push('/about')} className="text-foreground/80 hover:text-primary">
                <Info className="mr-0 lg:mr-2 h-5 w-5" />
                <span className="hidden lg:inline">About Us</span>
              </Button>
              <Button variant="ghost" onClick={() => router.push('/contact')} className="text-foreground/80 hover:text-primary">
                <Phone className="mr-0 lg:mr-2 h-5 w-5" />
                <span className="hidden lg:inline">Contact</span>
              </Button>
              <Button variant="default" onClick={() => router.push('/create-itinerary')} className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <PlusCircle className="mr-2 h-5 w-5" />
                New Trip
              </Button>
            </>
        </nav>
      </div>
    </header>
  );
}
