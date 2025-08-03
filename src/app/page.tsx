
"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Sparkles, Navigation } from 'lucide-react';
import { motion } from 'framer-motion';

const heroImages = [
  { src: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dHJhdmVsJTIwd2FsbHBhcGVyfGVufDB8fDB8fHww", alt: "Tropical beach with palm trees and clear blue water", hint: "tropical beach" },
  { src: "https://media.istockphoto.com/id/511119416/photo/indian-landmark-gadi-sagar-in-rajasthan.jpg?s=612x612&w=0&k=20&c=dO7TbXh3sd6_QmgcF_nYi6ynyIAvPI5STavwzCDyWTI=", alt: "Majestic snow-capped mountain range under a clear sky", hint: "mountains snow" },
  { src: "https://thumbs.dreamstime.com/b/collage-india-images-travel-background-my-photos-81218520.jpg", alt: "Charming street in a historic European city with old architecture", hint: "europe city" },
  { src: "https://images.pexels.com/photos/3037435/pexels-photo-3037435.jpeg?cs=srgb&dl=pexels-hfahad337-3037435.jpg&fm=jpg", alt: "Vast desert landscape with sand dunes and a dramatic sky", hint: "desert dunes" },
  { src: "https://i.pinimg.com/564x/f8/91/eb/f891ebb798f2af8dbdd464cd752ec73f.jpg", alt: "Bustling and colorful market scene in an exotic location", hint: "market local" },
];

export default function LandingPage() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 5000); // Change image every 5 seconds
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative flex flex-col min-h-screen">
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        {heroImages.map((image, index) => (
          <motion.div
            key={image.src} // Unique key for each image div
            initial={{ opacity: 0 }}
            animate={{ opacity: index === currentImageIndex ? 0.7 : 0 }} // 70% opacity for active image
            transition={{ duration: 1, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full"
          >
            <Image
              src={image.src}
              alt={image.alt}
              data-ai-hint={image.hint}
              fill
              style={{ objectFit: 'cover' }}
              priority={index === 0} // Prioritize loading the first image
            />
          </motion.div>
        ))}
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black opacity-30"></div>
      </div>

      {/* Content Layer */}
      <section className="relative z-10 flex flex-col w-full h-[70vh] md:h-[80vh] overflow-hidden">
        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center p-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-4xl md:text-6xl font-bold text-white mb-10 leading-tight"
            style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}
          >
            Discover Your Next Adventure
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8 py-6 rounded-lg shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105" asChild>
              <Link href="/create-itinerary">
                <Navigation className="mr-2 h-5 w-5" /> Start Planning
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      <section className="relative z-10 py-16 bg-background">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-semibold text-primary mb-12">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex flex-col items-center p-6 bg-card rounded-xl shadow-lg"
            >
              <div className="p-4 bg-primary/10 rounded-full mb-4">
                <Sparkles className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">1. Tell Us Your Dreams</h3>
              <p className="text-muted-foreground">Share your destination, budget, interests, and travel style.</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col items-center p-6 bg-card rounded-xl shadow-lg"
            >
              <div className="p-4 bg-accent/10 rounded-full mb-4">
                <Sparkles className="h-10 w-10 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2">2. AI Magic Happens</h3>
              <p className="text-muted-foreground">Our smart AI crafts a unique, day-by-day itinerary just for you.</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-col items-center p-6 bg-card rounded-xl shadow-lg"
            >
              <div className="p-4 bg-primary/10 rounded-full mb-4">
                 <Sparkles className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">3. Explore & Enjoy!</h3>
              <p className="text-muted-foreground">Get your personalized plan, ready to download or save.</p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
