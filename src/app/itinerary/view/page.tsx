
"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ItineraryDisplay } from '@/components/itinerary-display';
import { Loader2, AlertTriangle, Home, Edit } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';

export default function ViewItineraryPage() {
  const router = useRouter();
  const { toast } = useToast();

  const [itineraryContent, setItineraryContent] = useState<string | null>(null);
  const [isLoadingContent, setIsLoadingContent] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setIsLoadingContent(true);
    try {
      const storedItinerary = sessionStorage.getItem('generatedItinerary');
      if (storedItinerary) {
        setItineraryContent(storedItinerary);
      } else {
        setError("No itinerary data found. Please generate an itinerary first.");
      }
    } catch (e) {
      console.error("Error reading itinerary from session storage:", e);
      setError("Could not load itinerary data.");
    } finally {
      setIsLoadingContent(false);
    }
  }, []);

  const handleRegenerate = () => {
    router.push('/create-itinerary'); 
    toast({ title: "New Plan", description: "Let's create another amazing trip!" });
  };
  
  const handleSave = () => {
    if (!itineraryContent) {
        toast({variant: "destructive", title: "Nothing to save", description: "No itinerary to save."});
        return;
    }
    toast({ title: "Saved!", description: "This itinerary has been (mock) saved to your profile." });
  };

  const handleEdit = () => {
    router.push('/create-itinerary'); 
    toast({ title: "Edit Itinerary", description: "Loading editor..." });
  }

  if (isLoadingContent) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-var(--header-height,5rem)-var(--footer-height,6rem))]">
        <Loader2 className="h-12 w-12 text-primary animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative flex flex-col items-center justify-center min-h-[calc(100vh-var(--header-height,5rem)-var(--footer-height,6rem))] p-4"
      >
        <Image
          src="https://png.pngtree.com/background/20250131/original/pngtree-digital-world-map-with-glowing-circuit-connections-symbolizing-global-innovation-picture-image_16233951.jpg"
          alt="Abstract error background"
          data-ai-hint="error abstract"
          fill
          priority
          className="object-cover -z-20 brightness-[0.4]"
        />
        <div className="absolute inset-0 bg-black/60 -z-10" />
        <div className="max-w-md mx-auto bg-card/80 backdrop-blur-sm p-8 rounded-xl shadow-xl border border-destructive/30 text-center z-0">
          <AlertTriangle className="h-16 w-16 text-destructive mx-auto mb-6" />
          <h2 className="text-2xl font-semibold text-destructive mb-3">Oops! Something went wrong.</h2>
          <p className="text-muted-foreground mb-6">{error}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button asChild className="bg-primary hover:bg-primary/90">
              <Link href="/create-itinerary"><Edit className="mr-2 h-4 w-4" /> Create New Itinerary</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/"><Home className="mr-2 h-4 w-4" />Go to Home</Link>
            </Button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="relative min-h-[calc(100vh-var(--header-height,5rem)-var(--footer-height,6rem))] overflow-hidden py-8">
      <Image
        src="https://img.freepik.com/premium-photo/world-tourism-background_1102-5029.jpg"
        alt="Scenic background for itinerary view"
        data-ai-hint="travel map subtle"
        fill
        priority
        className="object-cover -z-20 brightness-[0.4]"
      />
      <div className="absolute inset-0 bg-black/60 -z-10" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-0">
        <ItineraryDisplay 
          itinerary={itineraryContent} 
          isLoading={isLoadingContent}
          onRegenerate={handleRegenerate}
          onSave={handleSave}
          onEdit={handleEdit}
        />
      </div>
    </div>
  );
}
