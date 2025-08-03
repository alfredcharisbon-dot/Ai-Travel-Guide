
"use client"; 

import { useState, useEffect } from 'react'; 
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck } from "lucide-react";
import Image from "next/image";

export default function PrivacyPolicyPage() {
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    setCurrentDate(new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }));
  }, []);

  return (
    <div className="relative min-h-[calc(100vh-var(--header-height,5rem)-var(--footer-height,6rem))] overflow-hidden py-12">
      <Image
        src="https://placehold.co/1920x1080.png/2c3e50/FFFFFF?text=Secure+Privacy"
        alt="Abstract secure background for privacy policy"
        data-ai-hint="security abstract dark"
        fill
        priority
        className="object-cover -z-20 brightness-[0.4]"
      />
      <div className="absolute inset-0 bg-black/60 -z-10" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-0">
        <section className="text-center mb-12">
          <ShieldCheck className="h-16 w-16 text-accent mx-auto mb-4" />
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.7)' }}>
            Privacy Policy
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto" style={{ textShadow: '1px 1px 1px rgba(0,0,0,0.5)' }}>
            Your privacy is important to us. This policy outlines how Ai-Travel-Guide collects, uses, and protects your personal information.
          </p>
        </section>

        <Card className="shadow-xl p-6 md:p-8 prose dark:prose-invert max-w-4xl mx-auto bg-card/80 backdrop-blur-sm border-border/30 text-foreground">
          <CardHeader className="px-0 pt-0">
            <CardTitle className="text-2xl text-primary">Introduction</CardTitle>
          </CardHeader>
          <CardContent className="px-0 pb-0">
            <p>Welcome to Ai-Travel-Guide ("we", "our", "us"). We are committed to protecting your personal information and your right to privacy. If you have any questions or concerns about this privacy notice, or our practices with regards to your personal information, please contact us at privacy@ai-travel-guide.com (placeholder).</p>
            <p>This privacy notice describes how we might use your information if you:</p>
            <ul>
              <li>Visit our website at [Your Website URL]</li>
              <li>Engage with us in other related ways ― including any sales, marketing, or events</li>
            </ul>
            <p>In this privacy notice, if we refer to:</p>
            <ul>
              <li>"Website," we are referring to any website of ours that references or links to this policy</li>
              <li>"Services," we are referring to our Website, and other related services, including any sales, marketing, or events</li>
            </ul>
            <p>The purpose of this privacy notice is to explain to you in the clearest way possible what information we collect, how we use it, and what rights you have in relation to it. If there are any terms in this privacy notice that you do not agree with, please discontinue use of our Services immediately.</p>
            
            <h2 className="text-xl font-semibold text-primary mt-6 mb-3">1. What Information Do We Collect?</h2>
            <p><strong>Personal information you disclose to us:</strong> We collect personal information that you voluntarily provide to us when you register on the Services, express an interest in obtaining information about us or our products and Services, when you participate in activities on the Services or otherwise when you contact us.</p>
            <p>The personal information that we collect depends on the context of your interactions with us and the Services, the choices you make and the products and features you use. The personal information we collect may include the following: Name, Email Address, Password (hashed), Travel Preferences (destination, budget, duration, number of travelers, interests).</p>
            <p><strong>Information automatically collected:</strong> We automatically collect certain information when you visit, use or navigate the Services. This information does not reveal your specific identity (like your name or contact information) but may include device and usage information, such as your IP address, browser and device characteristics, operating system, language preferences, referring URLs, device name, country, location, information about how and when you use our Services and other technical information. This information is primarily needed to maintain the security and operation of our Services, and for our internal analytics and reporting purposes.</p>

            <h2 className="text-xl font-semibold text-primary mt-6 mb-3">2. How Do We Use Your Information?</h2>
            <p>We use personal information collected via our Services for a variety of business purposes described below. We process your personal information for these purposes in reliance on our legitimate business interests, in order to enter into or perform a contract with you, with your consent, and/or for compliance with our legal obligations. We indicate the specific processing grounds we rely on next to each purpose listed below.</p>
            <p>We use the information we collect or receive:</p>
            <ul>
              <li>To facilitate account creation and logon process.</li>
              <li>To post testimonials.</li>
              <li>Request feedback.</li>
              <li>To manage user accounts.</li>
              <li>To send administrative information to you.</li>
              <li>To protect our Services.</li>
              <li>To enforce our terms, conditions and policies for business purposes, to comply with legal and regulatory requirements or in connection with our contract.</li>
              <li>To respond to legal requests and prevent harm.</li>
              <li>Fulfill and manage your orders.</li>
              <li>To deliver and facilitate delivery of services to the user.</li>
              <li>To respond to user inquiries/offer support to users.</li>
              <li>To send you marketing and promotional communications.</li>
              <li>Deliver targeted advertising to you.</li>
              <li>For other Business Purposes.</li>
            </ul>
            
            <h2 className="text-xl font-semibold text-primary mt-6 mb-3">3. Will Your Information Be Shared With Anyone?</h2>
            <p>We only share information with your consent, to comply with laws, to provide you with services, to protect your rights, or to fulfill business obligations.</p>
            
            <h2 className="text-xl font-semibold text-primary mt-6 mb-3">4. How Long Do We Keep Your Information?</h2>
            <p>We keep your information for as long as necessary to fulfill the purposes outlined in this privacy notice unless otherwise required by law.</p>

            <h2 className="text-xl font-semibold text-primary mt-6 mb-3">5. How Do We Keep Your Information Safe?</h2>
            <p>We aim to protect your personal information through a system of organizational and technical security measures.</p>

            <h2 className="text-xl font-semibold text-primary mt-6 mb-3">6. What Are Your Privacy Rights?</h2>
            <p>In some regions (like the EEA and UK), you have rights that allow you greater access to and control over your personal information. You may review, change, or terminate your account at any time.</p>
            
            <h2 className="text-xl font-semibold text-primary mt-6 mb-3">7. Updates To This Notice</h2>
            <p>We may update this privacy notice from time to time. The updated version will be indicated by an updated "Revised" date and the updated version will be effective as soon as it is accessible.</p>

            <h2 className="text-xl font-semibold text-primary mt-6 mb-3">8. How Can You Contact Us About This Notice?</h2>
            <p>If you have questions or comments about this notice, you may email us at privacy@ai-travel-guide.com (placeholder) or by post to:
            <br/>Ai-Travel-Guide HQ
            <br/>123 Adventure Avenue, Suite 404
            <br/>Wanderlust City, India 500001 (Placeholder)
            </p>
            {currentDate && <p className="mt-6 text-sm text-muted-foreground">Last updated: {currentDate}</p>}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
