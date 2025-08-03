
// src/app/not-found.tsx
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Compass, ArrowLeft } from 'lucide-react';
import Image from 'next/image';

export default function NotFoundPage() {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen text-foreground p-6 text-center overflow-hidden">
      <Image
        src="https://placehold.co/1920x1080.png/A0A0A0/FFFFFF?text=Lost+Path+404"
        alt="Lost path or map for 404 page"
        data-ai-hint="map compass"
        fill
        priority
        className="object-cover -z-20 brightness-[0.5]"
      />
      <div className="absolute inset-0 bg-black/40 -z-10" />
      <div className="z-10 bg-black/30 backdrop-blur-sm p-8 md:p-12 rounded-xl shadow-2xl">
        <Compass className="h-24 w-24 text-primary mx-auto mb-8" />
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">404 - Oops, Lost in Wanderlust!</h1>
        <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-md">
          Lost? No worries — let's get you back on the road to discovery. The page you're looking for seems to have taken a detour.
        </p>
        <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
          <Link href="/">
            <ArrowLeft className="mr-2 h-5 w-5" />
            Back to Home Base
          </Link>
        </Button>
      </div>
    </div>
  );
}
