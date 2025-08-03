
// src/app/destinations/[slug]/page.tsx
"use client";

import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { famousDestinations, type Destination } from '@/lib/destinationsData';
import { Button } from '@/components/ui/button';
import { ArrowLeft, MapPin, AlertTriangle } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export default function DestinationDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;

  const destination: Destination | undefined = famousDestinations.find(d => d.slug === slug);

  if (!destination) {
    return (
      <div className="relative flex flex-col items-center justify-center min-h-[calc(100vh-var(--header-height,5rem)-var(--footer-height,6rem))] text-center p-4">
        <Image
          src="https://images.pexels.com/photos/386009/pexels-photo-386009.jpeg?cs=srgb&dl=pexels-nubikini-386009.jpg&fm=jpg"
          alt="Lost destination background"
          data-ai-hint="map compass lost"
          fill
          priority
          className="object-cover -z-20 brightness-[0.4]"
        />
        <div className="absolute inset-0 bg-black/60 -z-10" />
        <div className="bg-card/80 backdrop-blur-sm p-8 rounded-xl shadow-xl z-10">
          <AlertTriangle className="h-16 w-16 text-destructive mx-auto mb-6" />
          <h1 className="text-3xl font-bold text-foreground mb-4">Destination Not Found</h1>
          <p className="text-muted-foreground mb-6">
            Oops! We couldn't find the destination you're looking for.
          </p>
          <Button onClick={() => router.back()} variant="outline">
            <ArrowLeft className="mr-2 h-4 w-4" /> Go Back
          </Button>
          <Button asChild className="ml-4">
            <Link href="/destinations">
              <MapPin className="mr-2 h-4 w-4" /> View All Destinations
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-[calc(100vh-var(--header-height,5rem)-var(--footer-height,6rem))] overflow-hidden">
      {/* Full page background image */}
      <Image
        src={destination.imageUrl} // Use main image as a more relevant background
        alt={`${destination.name} background`}
        data-ai-hint={`${destination.imageHint} background`}
        fill
        priority
        className="object-cover -z-20 brightness-[0.3]"
      />
      <div className="absolute inset-0 bg-black/50 -z-10" />

      <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-8">
          <Button onClick={() => router.back()} variant="outline" className="bg-card/80 hover:bg-card/90 border-border/50 text-foreground">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Destinations
          </Button>
        </div>

        <article className="bg-card/85 backdrop-blur-md p-6 sm:p-8 rounded-xl shadow-2xl">
          {/* Hero Image for the destination */}
          <div className="relative w-full h-64 sm:h-80 md:h-96 rounded-lg overflow-hidden shadow-lg mb-8">
            <Image
              src={destination.imageUrl}
              alt={`Main image of ${destination.name}`}
              data-ai-hint={destination.imageHint}
              fill
              className="object-cover"
            />
          </div>

          <header className="mb-8 text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-primary mb-3" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.2)' }}>
              {destination.name}
            </h1>
            <p className="text-lg text-muted-foreground">{destination.description}</p>
          </header>

          {destination.details && (
            <section className="mb-12">
              <h2 className="text-2xl sm:text-3xl font-semibold text-foreground mb-6 border-b-2 border-primary/30 pb-2">
                About {destination.name}
              </h2>
              <div className="prose prose-lg dark:prose-invert max-w-none text-foreground/90 
                              prose-headings:text-primary prose-strong:text-foreground prose-a:text-accent hover:prose-a:text-accent/80
                              prose-ul:list-disc prose-ul:pl-6 prose-li:mb-1
                              prose-p:leading-relaxed">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {destination.details}
                </ReactMarkdown>
              </div>
            </section>
          )}

          {destination.relatedImages && destination.relatedImages.length > 0 && (
            <section>
              <h2 className="text-2xl sm:text-3xl font-semibold text-foreground mb-6 border-b-2 border-primary/30 pb-2">
                Gallery
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {destination.relatedImages.map((img, idx) => (
                  <div key={idx} className="relative aspect-video rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      data-ai-hint={img.hint}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </section>
          )}
          
          <div className="mt-12 text-center">
            <Button size="lg" asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <Link href={`/create-itinerary?destination=${encodeURIComponent(destination.name)}`}>
                Plan a Trip to {destination.name}
              </Link>
            </Button>
          </div>
        </article>
      </div>
    </div>
  );
}

    