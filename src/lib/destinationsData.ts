
// src/lib/destinationsData.ts
import type { LucideIcon } from 'lucide-react';
import { Building, Castle, Waves, Palmtree, Mountain } from "lucide-react";

export interface Destination {
  slug: string;
  name: string;
  description: string;
  imageUrl: string;
  imageHint: string;
  icon: LucideIcon;
  details?: string;
  relatedImages?: { src: string; alt: string; hint: string }[];
}

export const famousDestinations: Destination[] = [
  {
    slug: "taj-mahal-agra",
    name: "Taj Mahal, Agra",
    description: "An ivory-white marble mausoleum, a monument of eternal love.",
    imageUrl: "https://images.unsplash.com/photo-1587135941948-670b381f08ce?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8dGFqJTIwbWFoYWx8ZW58MHx8MHx8fDA%3D",
    imageHint: "Taj Mahal monument",
    icon: Building,
    details: `The Taj Mahal, an architectural marvel, is universally recognized as one of the world's most beautiful buildings and a symbol of eternal love. Commissioned in 1632 by the Mughal emperor Shah Jahan to house the tomb of his beloved wife, Mumtaz Mahal, it stands as a testament to their enduring romance. The mausoleum itself is constructed of white marble that seems to change color depending on the daylight, and it's set against a backdrop of formal gardens with reflecting pools.

**Key Historical Points:**
- Construction started around 1632 and was largely completed by 1648, with the surrounding buildings and gardens finished five years later.
- The project involved thousands of artisans, including sculptors, calligraphers, and inlay artists, under the guidance of a board of architects.
- It is considered the finest example of Mughal architecture, a style that combines elements from Persian, Islamic, Turkish, and Indian architectural styles.

**Places to See within the Complex:**
- **The Mausoleum:** The central focus, housing the cenotaphs of Mumtaz Mahal and Shah Jahan. The intricate pietra dura (inlay work) with precious and semi-precious stones is breathtaking.
- **The Mosque and Jawab (Guest House):** Two identical red sandstone buildings flank the mausoleum, providing architectural balance.
- **The Gardens (Charbagh):** A classic Mughal garden layout, divided into four parts by walkways and water channels, symbolizing paradise.
- **The Main Gateway (Darwaza-i Rauza):** An imposing entrance adorned with calligraphy from the Quran.
- **The Yamuna River View:** The Taj Mahal is situated on the right bank of the Yamuna River, offering stunning views, especially at sunrise and sunset.

**Visitor Tips:**
- Visit early in the morning for fewer crowds and softer light.
- Photography is restricted inside the main mausoleum.
- Allow at least 2-3 hours to explore the complex thoroughly.`,
    relatedImages: [
        { src: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=60", alt: "Taj Mahal facade detail", hint: "Taj Mahal architecture" },
        { src: "https://images.unsplash.com/photo-1548013146-72479768bada?w=800&q=60", alt: "Taj Mahal intricate carvings", hint: "Taj Mahal carving" },
        { src: "https://images.unsplash.com/photo-1564588578086-03872702d6ef?w=800&q=60", alt: "Reflecting pool at Taj Mahal", hint: "Taj Mahal reflection" },
    ]
  },
  {
    slug: "jaipur-rajasthan",
    name: "Jaipur, Rajasthan",
    description: "The Pink City, known for its stunning palaces and vibrant culture.",
    imageUrl: "https://www.gokitetours.com/wp-content/uploads/2024/08/Incredible-Places-to-Visit-in-Rajasthan-for-Your-Next-Trip.webp",
    imageHint: "Jaipur palace",
    icon: Castle,
    details: `Jaipur, the capital of Rajasthan, is famously known as the "Pink City" due to the distinctive color of its buildings. Founded in 1727 by Maharaja Sawai Jai Singh II, it's a city rich in history, culture, and architectural grandeur.

**Key Historical Points:**
- One of India's first planned cities, designed by Vidyadhar Bhattacharya based on Vastu Shastra principles.
- The city was painted pink in 1876 to welcome Albert Edward, Prince of Wales (later King Edward VII).

**Places to See:**
- **Hawa Mahal (Palace of Winds):** An iconic five-story facade with 953 small windows (jharokhas) for royal women to observe street festivities.
- **City Palace:** A sprawling complex of courtyards, gardens, and buildings, part of which is still a royal residence.
- **Amber Fort (Amer Fort):** A majestic fort-palace located on a hilltop, known for its artistic Hindu style elements.
- **Jantar Mantar:** An astronomical observatory featuring the world's largest stone sundial.
- **Nahargarh Fort:** Offers panoramic views of the city.
- **Local Bazaars:** Johari Bazaar (jewelry), Tripolia Bazaar (bangles), Bapu Bazaar (textiles, footwear).`,
    relatedImages: [
        { src: "https://images.unsplash.com/photo-1603261375955-9dee3uzzi_211c?w=800&q=60", alt: "Hawa Mahal Jaipur", hint: "Jaipur Hawa Mahal" },
        { src: "https://images.unsplash.com/photo-1557690756-62754e16519f?w=800&q=60", alt: "Amber Fort Jaipur", hint: "Jaipur Amber Fort" },
    ]
  },
  {
    slug: "kerala-backwaters",
    name: "Kerala Backwaters",
    description: "A serene network of lakes, canals, and lagoons.",
    imageUrl: "https://lp-cms-production.imgix.net/2025-04/shutterstock2454866115.jpg?auto=format,compress&q=72&w=1440&h=810&fit=crop",
    imageHint: "Kerala boat",
    icon: Waves,
    details: "The Kerala Backwaters are a unique ecosystem of interconnected canals, rivers, lakes, and inlets, forming a labyrinthine system parallel to the Arabian Sea coast. Alleppey (Alappuzha) is often called the 'Venice of the East' and is a major gateway to these backwaters. Experience tranquil houseboat cruises, lush paddy fields, and coconut groves.",
    relatedImages: [
        { src: "https://images.unsplash.com/photo-1593653689839-7c74150272f8?w=800&q=60", alt: "Kerala houseboat", hint: "Kerala houseboat" },
    ]
  },
  {
    slug: "goa-beaches",
    name: "Goa Beaches",
    description: "Famous for its golden sands, palm-fringed shores, and lively atmosphere.",
    imageUrl: "https://media1.thrillophilia.com/filestore/8asovra9hft5e4vfhl54o9hg0gha_arambol_beach.jpg?w=753&h=450&dpr=2.0",
    imageHint: "Goa beach",
    icon: Palmtree,
    details: "Goa is renowned for its beautiful beaches, vibrant nightlife, Portuguese heritage, and laid-back charm. From the bustling beaches of North Goa like Baga and Calangute to the quieter shores of South Goa like Palolem and Agonda, there's a beach for every type of traveler. Enjoy water sports, beach shacks, and stunning sunsets.",
  },
  {
    slug: "varanasi-ghats",
    name: "Varanasi Ghats",
    description: "Spiritual heart of India, with ancient ghats along the Ganges river.",
    imageUrl: "https://livefreehostels.com/wp-content/uploads/2024/04/1.png",
    imageHint: "Varanasi Ganges",
    icon: Building,
    details: "Varanasi, also known as Kashi or Benares, is one of the oldest living cities in the world and a major pilgrimage site for Hindus. The city's life revolves around its numerous ghats, steps leading down to the sacred Ganges River, where pilgrims perform rituals and ceremonies. Witness the mesmerizing Ganga Aarti in the evening.",
  },
  {
    slug: "leh-ladakh",
    name: "Leh-Ladakh",
    description: "High-desert region famed for its dramatic landscapes and Buddhist monasteries.",
    imageUrl: "https://rctrips.com//assets/leh1.jpg",
    imageHint: "Ladakh mountains",
    icon: Mountain,
    details: "Leh-Ladakh, nestled in the Himalayas, is a land of breathtaking landscapes, stark mountains, azure lakes, and ancient Buddhist monasteries (gompas). Popular spots include Pangong Tso Lake, Nubra Valley, Magnetic Hill, and various monasteries like Thiksey and Hemis.",
  },
   {
    slug: "mumbai-city",
    name: "Mumbai City",
    description: "India's vibrant financial capital, home to Bollywood and colonial architecture.",
    imageUrl: "https://www.andbeyond.com/wp-content/uploads/sites/5/Chhatrapati-Shivaji-Terminus-railway-station-mumbai.jpg",
    imageHint: "Mumbai skyline",
    icon: Building,
    details: "Mumbai, formerly Bombay, is a bustling metropolis, the financial powerhouse of India, and the heart of the Bollywood film industry. Key attractions include the Gateway of India, Marine Drive, Elephanta Caves, Chhatrapati Shivaji Maharaj Terminus (a UNESCO World Heritage site), and vibrant street food scenes.",
  },
  {
    slug: "himalayan-peaks",
    name: "Himalayan Peaks",
    description: "Majestic mountain ranges offering breathtaking views and trekking adventures.",
    imageUrl: "https://www.justahotels.com/wp-content/uploads/2024/04/Peaks-Of-Himalayas-At-Mukteshwar.jpeg",
    imageHint: "Himalayas snow",
    icon: Mountain,
    details: "The Indian Himalayas offer unparalleled natural beauty, spiritual retreats, and adventure opportunities. From popular hill stations like Shimla and Manali to challenging treks and serene pilgrimage sites, the Himalayas captivate with their snow-capped peaks, lush valleys, and diverse cultures.",
  },
   {
    slug: "rishikesh-haridwar",
    name: "Rishikesh & Haridwar",
    description: "Yoga capital and spiritual gateway on the banks of the Ganges.",
    imageUrl: "https://oneday.travel/wp-content/uploads/one-day-haridwar-rishikesh-local-sightseeing-tour-package-private-car-header.jpg",
    imageHint: "Rishikesh yoga",
    icon: Waves,
    details: "Rishikesh, known as the 'Yoga Capital of the World', and Haridwar, one of the seven holiest places for Hindus, are twin spiritual towns on the banks of the Ganges. They offer yoga and meditation retreats, adventure sports like white-water rafting, and vibrant evening Ganga Aarti ceremonies.",
  },
];

    