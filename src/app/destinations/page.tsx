
// src/app/destinations/page.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { famousDestinations } from "@/lib/destinationsData"; // Import from shared data file

export default function DestinationsPage() {
  return (
    <div className="relative min-h-[calc(100vh-var(--header-height,5rem)-var(--footer-height,6rem))] overflow-hidden">
      <Image
        src="https://png.pngtree.com/thumb_back/fh260/background/20220314/pngtree-conceptual-photo-of-travel-plan-preparation-with-aircraft-model-image_1049777.jpg"
        alt="Collage of Indian travel destinations background"
        data-ai-hint="India landmarks collage"
        fill
        priority
        className="object-cover -z-20 brightness-[0.5]"
      />
      <div className="absolute inset-0 bg-black/40 -z-10" />
      <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8 relative z-0">
        <section className="text-center mb-16">
          <MapPin className="h-16 w-16 text-accent mx-auto mb-4" />
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.7)' }}>
            Discover Amazing Destinations
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto" style={{ textShadow: '1px 1px 1px rgba(0,0,0,0.5)' }}>
            From majestic mountains to serene backwaters, India offers a diverse tapestry of experiences. Let Ai-Travel-Guide help you explore these wonders.
          </p>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {famousDestinations.map((destination) => {
            const Icon = destination.icon;
            return (
              <Link key={destination.slug} href={`/destinations/${destination.slug}`} passHref legacyBehavior>
                <a className="block group">
                  <Card className="overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 bg-card/80 backdrop-blur-sm h-full flex flex-col">
                    <div className="relative h-56 w-full">
                      <Image
                        src={destination.imageUrl}
                        alt={destination.name}
                        data-ai-hint={destination.imageHint}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <CardHeader className="flex-grow">
                      <CardTitle className="flex items-center text-xl text-primary group-hover:text-accent transition-colors">
                        <Icon className="mr-2 h-5 w-5" /> {destination.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground text-sm">{destination.description}</p>
                    </CardContent>
                  </Card>
                </a>
              </Link>
            );
          })}
        </section>

        <section className="text-center py-16">
           <h2 className="text-3xl font-semibold text-white mb-6" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.7)' }}>Ready to Plan Your Trip?</h2>
           <p className="text-gray-200 mb-8 max-w-lg mx-auto" style={{ textShadow: '1px 1px 1px rgba(0,0,0,0.5)' }}>
            Select your dream destination and let our AI craft the perfect itinerary for you.
           </p>
          <Button size="lg" asChild className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-lg px-8 py-3 rounded-lg shadow-md hover:shadow-lg transition-all">
            <Link href="/create-itinerary">
              Create Your Itinerary Now
            </Link>
          </Button>
        </section>
      </div>
    </div>
  );
}

    