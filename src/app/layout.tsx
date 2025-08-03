
import type {Metadata} from 'next';
import { Poppins } from 'next/font/google'; // Changed from Inter and Roboto_Mono
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import AppClientLayout from '@/components/AppClientLayout'; // Import AppClientLayout

// Using Poppins with various weights
const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins', // Changed variable name
});

export const metadata: Metadata = {
  title: 'Ai-Travel-Guide - AI Travel Planner', // Updated title here
  description: 'Generate personalized travel itineraries with AI.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable}`} suppressHydrationWarning={true}>
      <body className={'font-poppins antialiased'} suppressHydrationWarning={true}>
        <AppClientLayout>
          {children}
        </AppClientLayout>
        <Toaster />
      </body>
    </html>
  );
}
