
// src/app/about/page.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Briefcase, Goal, Lightbulb, Users, Sparkles, MapPin, TrendingUp, Palette, HomeIcon, Award, UserCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="relative min-h-[calc(100vh-var(--header-height,5rem)-var(--footer-height,6rem))] overflow-hidden">
      <Image
        src="https://png.pngtree.com/thumb_back/fh260/background/20220314/pngtree-conceptual-photo-of-travel-plan-preparation-with-aircraft-model-image_1049777.jpg"
        alt="Inspiring travel imagery collage for about page background"
        data-ai-hint="world landmarks collage"
        fill
        priority
        className="object-cover -z-20 brightness-[0.4]"
      />
      <div className="absolute inset-0 bg-black/60 -z-10" />
      <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8 relative z-0">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <Sparkles className="h-16 w-16 text-accent mx-auto mb-4" />
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.7)' }}>
            About Ai-Travel-Guide
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto" style={{ textShadow: '1px 1px 1px rgba(0,0,0,0.5)' }}>
            We believe travel planning should be exciting, not overwhelming. Ai-Travel-Guide is your personal AI companion, dedicated to crafting unique and unforgettable adventures tailored just for you. Explore the world with confidence and ease!
          </p>
        </section>

        {/* Our Mission & Vision */}
        <section className="grid md:grid-cols-2 gap-10 mb-16 items-center">
          <div className="relative aspect-video rounded-xl shadow-lg overflow-hidden">
            <Image
              src="https://t4.ftcdn.net/jpg/09/26/07/07/360_F_926070713_UoSiiiiyKzhMFRSkolVJjqOIYLCK6lOL.jpg"
              alt="Team collaborating on innovative travel solutions"
              data-ai-hint="teamwork innovation"
              fill
              className="object-cover"
            />
          </div>
          <div className="space-y-8">
            <Card className="shadow-xl border-primary/20 bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center text-2xl text-primary">
                  <Goal className="mr-3 h-7 w-7" /> Our Mission
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-md">
                  To empower travelers by simplifying the complexities of trip planning through intelligent, personalized AI. We aim to make every journey seamless, memorable, and perfectly aligned with your unique interests and desires.
                </p>
              </CardContent>
            </Card>
            <Card className="shadow-xl border-accent/20 bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center text-2xl text-accent">
                  <Lightbulb className="mr-3 h-7 w-7" /> Our Vision
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-md">
                  To be the leading AI-powered travel planning platform, inspiring wanderlust and enabling enriching travel experiences for everyone, from solo adventurers to families exploring the wonders of India and beyond.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="mb-16">
          <h2 className="text-3xl font-semibold text-white mb-10 text-center" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.7)' }}>Why Choose Ai-Travel-Guide?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Personalized Plans", description: "Itineraries crafted to your specific interests, budget, and travel style.", icon: Palette },
              { title: "Time Saving", description: "Let AI do the heavy lifting of research and planning in minutes.", icon: Briefcase },
              { title: "Explore Confidently", description: "Discover hidden gems and navigate new destinations like a local.", icon: MapPin },
              { title: "Smart Suggestions", description: "AI-powered insights for unique experiences you won't find elsewhere.", icon: Sparkles },
              { title: "User Friendly", description: "An intuitive interface designed for seamless trip planning.", icon: Users },
              { title: "Always Improving", description: "We continuously enhance our AI to provide the best travel advice.", icon: TrendingUp },
            ].map((feature, index) => (
              <Card key={index} className="text-center p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-card/80 backdrop-blur-sm">
                <div className="p-4 bg-primary/10 rounded-full inline-block mb-4">
                  <feature.icon className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Project Credits Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-semibold text-white mb-10 text-center" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.7)' }}>
            Meet the Team & Our Mentor
          </h2>
          <Card className="max-w-2xl mx-auto shadow-xl p-6 md:p-8 bg-card/80 backdrop-blur-sm border-border/30">
            <CardContent className="space-y-6 text-center">
              <div>
                <Users className="h-12 w-12 text-accent mx-auto mb-3" />
                <h3 className="text-xl font-semibold text-foreground mb-1">Developed By</h3>
                <p className="text-muted-foreground text-lg">
                  Lahari, Keerthi, Dinesh, Alfred
                </p>
              </div>
              <hr className="border-border/50 my-4" />
              <div>
                <UserCheck className="h-12 w-12 text-primary mx-auto mb-3" />
                <h3 className="text-xl font-semibold text-foreground mb-1">Under the Guidance Of</h3>
                <p className="text-muted-foreground text-lg">
                  Prof. T. Swathi
                </p>
              </div>
            </CardContent>
          </Card>
        </section>
        
        {/* Call to Action */}
        <section className="text-center py-10">
           <h2 className="text-3xl font-semibold text-white mb-6" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.7)' }}>Ready to Start Your Adventure?</h2>
           <p className="text-gray-200 mb-8 max-w-lg mx-auto" style={{ textShadow: '1px 1px 1px rgba(0,0,0,0.5)' }}>
            Let Ai-Travel-Guide craft your next unforgettable journey. It's fast, easy, and personalized.
           </p>
          <Button size="lg" asChild className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-lg px-8 py-3 rounded-lg shadow-md hover:shadow-lg transition-all">
            <Link href="/create-itinerary">
              Create Your Free Itinerary
            </Link>
          </Button>
        </section>
      </div>
    </div>
  );
}
