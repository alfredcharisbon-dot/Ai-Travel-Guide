
"use client";

import { useState } from 'react';
import { ItineraryForm, type ItineraryFormValues } from '@/components/itinerary-form';
import { generateItinerary, type GenerateItineraryOutput } from '@/ai/flows/generate-itinerary';
import { useToast } from "@/hooks/use-toast";
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function CreateItineraryPage() {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const handleGenerateItinerary = async (data: ItineraryFormValues) => {
    setIsLoading(true);
    try {
      const interestsString = Array.isArray(data.interests) ? data.interests.join(', ') : data.interests;
      const result: GenerateItineraryOutput = await generateItinerary({
        ...data,
        interests: interestsString,
      });

      if (result.itinerary) {
        sessionStorage.setItem('generatedItinerary', result.itinerary);
        toast({
          title: "Itinerary Generated!",
          description: "Redirecting to view your adventure plan...",
          className: "bg-green-500 text-white",
        });
        router.push('/itinerary/view');
      } else {
        throw new Error("The AI did not return an itinerary. Please try again.");
      }
    } catch (error) {
      console.error("Error generating itinerary:", error);
      let errorMessage = "Could not generate itinerary. Please try again.";
      if (error instanceof Error) {
        errorMessage = error.message;
      }
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: errorMessage,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-var(--header-height,5rem)-var(--footer-height,6rem))] overflow-hidden py-8">
       <Image
        src="https://png.pngtree.com/thumb_back/fh260/background/20220314/pngtree-conceptual-photo-of-travel-plan-preparation-with-aircraft-model-image_1049777.jpg"
        alt="Inspiring travel planning background"
        data-ai-hint="map compass planning"
        fill
        priority
        className="object-cover -z-20 brightness-[0.4]"
      />
      <div className="absolute inset-0 bg-black/60 -z-10" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-0">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto"
        >
          <div className="space-y-6 p-6 md:p-8 rounded-xl shadow-xl bg-card/80 backdrop-blur-sm border-border/30">
            <div className="space-y-2 text-center">
              <h1 className="text-3xl font-semibold tracking-tight text-primary">Plan the Perfect Trip — Powered by AI</h1>
              <p className="text-muted-foreground">
                Tell us where you want to go, and we’ll build a day-by-day travel guide just for you.
              </p>
            </div>
            <ItineraryForm onSubmit={handleGenerateItinerary} isLoading={isLoading} />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
