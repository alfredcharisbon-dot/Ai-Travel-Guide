
// src/app/contact/page.tsx
"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import Image from "next/image";
import Link from 'next/link';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const recipientEmail = "alfred.charisbon@gmail.com";
  
  const mailtoLink = `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Message from: ${name} (${userEmail})\n\n${message}`)}`;

  return (
    <div className="relative min-h-[calc(100vh-var(--header-height,5rem)-var(--footer-height,6rem))] overflow-hidden">
       <Image
        src="https://placehold.co/1920x1200.png/F7A072/333333?text=Connect+With+Us"
        alt="Global communication or travel map background"
        data-ai-hint="communication travel"
        fill
        priority
        className="object-cover -z-20 brightness-[0.4]"
      />
      <div className="absolute inset-0 bg-black/60 -z-10" />
      <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8 relative z-0">
        <section className="text-center mb-16">
          <Send className="h-16 w-16 text-accent mx-auto mb-4" />
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.7)' }}>
            Get in Touch
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto" style={{ textShadow: '1px 1px 1px rgba(0,0,0,0.5)' }}>
            We&apos;re here to help! Whether you have a question, feedback, or just want to say hello, we&apos;d love to hear from you.
          </p>
        </section>

        <section className="grid md:grid-cols-2 gap-10 items-start">
          {/* Contact Information */}
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold text-white mb-6" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.7)' }}>Contact Information</h2>
            <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300 bg-card/80 backdrop-blur-sm border-border/30">
              <CardHeader>
                <CardTitle className="flex items-center text-xl text-foreground">
                  <Mail className="mr-3 h-6 w-6 text-primary" /> Email Us
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  For any inquiries, support, or feedback, please email us directly:
                  <br />
                  <a href="mailto:alfred.charisbon@gmail.com" className="text-accent hover:underline">
                    alfred.charisbon@gmail.com
                  </a>
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="p-8 bg-card/80 backdrop-blur-sm rounded-xl shadow-2xl border border-border/50">
            <h2 className="text-3xl font-semibold text-primary mb-6">Send Us a Message</h2>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <Label htmlFor="name" className="font-medium text-muted-foreground">Full Name</Label>
                <Input id="name" type="text" placeholder="John Doe" className="mt-1 bg-background/70 border-muted-foreground/30" value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div>
                <Label htmlFor="email" className="font-medium text-muted-foreground">Your Email Address</Label>
                <Input id="email" type="email" placeholder="you@example.com" className="mt-1 bg-background/70 border-muted-foreground/30" value={userEmail} onChange={(e) => setUserEmail(e.target.value)} />
              </div>
              <div>
                <Label htmlFor="subject" className="font-medium text-muted-foreground">Subject</Label>
                <Input id="subject" type="text" placeholder="Question about my trip to Kerala" className="mt-1 bg-background/70 border-muted-foreground/30" value={subject} onChange={(e) => setSubject(e.target.value)} />
              </div>
              <div>
                <Label htmlFor="message" className="font-medium text-muted-foreground">Message</Label>
                <Textarea id="message" placeholder="Your message here..." rows={5} className="mt-1 bg-background/70 border-muted-foreground/30" value={message} onChange={(e) => setMessage(e.target.value)} />
              </div>
              <Button asChild className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold py-3 text-lg">
                <Link href={mailtoLink}>
                  <Send className="mr-2 h-5 w-5" /> Send Via Email Client
                </Link>
              </Button>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
}
