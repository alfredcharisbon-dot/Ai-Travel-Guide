
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Save, RefreshCw, Loader2, MapPinned, Edit } from "lucide-react";
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { motion } from 'framer-motion';
import { useToast } from "@/hooks/use-toast";


interface ItineraryDisplayProps {
  itinerary: string | null;
  isLoading: boolean;
  onRegenerate?: () => void;
  onSave?: () => void;
  onEdit?: () => void;
}

const parseItineraryToStructure = (itineraryText: string): { title?: string; days: { title: string; content: string }[] } => {
  const lines = itineraryText.split('\n');
  const days: { title: string; content: string }[] = [];
  let currentDayTitle: string | null = null;
  let currentDayContent: string[] = [];
  let overallTitle: string | undefined = undefined;

  const dayTitleRegex = /^(?:Day\s*\d+\s*[:\-\–]?\s*.*|#+\s*Day\s*\d+.*|\*\*\s*Day\s*\d+.*\*\*)/i;
  
  let firstDayFound = false;

  const overallTitleMatch = itineraryText.match(/^(#\s[^\n]+|##\s[^\n]+)(?=\n.*?##\s*Day\s*\d+|$)/m);
  if (overallTitleMatch) {
    overallTitle = overallTitleMatch[0].trim();
  }

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (overallTitle && line.trim() === overallTitle && !firstDayFound) {
        // Skip this line if it's the overall title and we haven't started processing days yet
        continue;
    }

    if (dayTitleRegex.test(line)) {
      firstDayFound = true;
      if (currentDayTitle) {
        days.push({ title: currentDayTitle, content: currentDayContent.join('\n').trim() });
      }
      currentDayTitle = line.trim();
      currentDayContent = [];
    } else if (currentDayTitle) {
      currentDayContent.push(line);
    } else if (!firstDayFound && !overallTitle && line.trim() !== "") {
        overallTitle = line.trim();
    }
  }

  if (currentDayTitle) {
    days.push({ title: currentDayTitle, content: currentDayContent.join('\n').trim() });
  }
  
  if (days.length === 0 && overallTitle && itineraryText.trim() !== "") {
    const contentWithoutTitle = itineraryText.replace(new RegExp(`^${overallTitle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(\n|\r\n)?`, 'im'), '').trim();
    if (contentWithoutTitle) {
      days.push({ title: "Details", content: contentWithoutTitle });
    } else if (!days.some(day => day.title === "Details")) { 
        days.push({ title: "Details", content: "Review the plan details above."});
    }
  } else if (days.length === 0 && itineraryText.trim() !== "") {
     days.push({ title: "Itinerary Details", content: itineraryText.trim() });
  }

  return { title: overallTitle?.trim(), days };
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
    },
  },
};


export function ItineraryDisplay({ itinerary, isLoading, onRegenerate, onSave, onEdit }: ItineraryDisplayProps) {
  const { toast } = useToast();

  const handlePrintOrSaveAsPdf = () => {
    window.print();
    toast({
      title: "Preparing Document",
      description: "Your browser's print dialog will open. Choose 'Save as PDF' or your printer.",
    });
  };

  const handleSaveToProfile = () => {
    if (onSave) {
      onSave();
    } else {
      toast({ title: "Save to Profile", description: "Mock save successful!" });
      console.log("Save to Profile clicked");
    }
  };

  const handleEditItinerary = () => {
    if (onEdit) {
      onEdit();
    } else {
       toast({ title: "Edit Itinerary", description: "Editing coming soon!" });
    }
  }


  if (isLoading) {
    return (
      <Card className="min-h-[calc(100vh-12rem)] flex flex-col justify-center items-center shadow-xl border-primary/20 bg-card rounded-xl">
        <CardHeader className="items-center text-center p-8">
          <Loader2 className="h-20 w-20 text-primary animate-spin mb-8" />
          <CardTitle className="text-3xl font-semibold text-primary">Cooking up your perfect journey… 🌍✨</CardTitle>
          <CardDescription className="text-lg text-muted-foreground mt-3">
            Your custom itinerary is on the way… just a moment!
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  if (!itinerary) {
    return (
      <Card className="min-h-[calc(100vh-12rem)] flex flex-col justify-center items-center shadow-lg border-dashed border-muted-foreground/30 bg-card rounded-xl">
        <CardHeader className="items-center text-center p-8">
          <MapPinned className="h-20 w-20 text-muted-foreground/60 mb-8" />
          <CardTitle className="text-3xl font-semibold text-foreground/80">No trips generated yet.</CardTitle>
          <CardDescription className="text-lg text-muted-foreground mt-3">
            Fill out the form to create your first AI-powered adventure!
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  const { title: aiOverallTitle, days } = parseItineraryToStructure(itinerary);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="shadow-2xl border-primary/30 bg-card printable-area rounded-xl overflow-hidden w-full">
        <CardHeader className="flex flex-col sm:flex-row items-start justify-between border-b pb-4 mb-6 p-6 bg-gradient-to-r from-primary/5 to-accent/5">
          <div className="space-y-1.5 flex-grow">
            <CardTitle className="text-2xl font-bold text-primary">
              Your adventure awaits! 🧳
            </CardTitle>
            {aiOverallTitle && (
                <div className="text-xl mt-1 font-medium text-foreground/90 prose prose-h1:text-xl prose-h1:font-medium prose-h1:my-0 prose-h2:text-lg prose-h2:font-medium prose-h2:my-0 dark:prose-invert max-w-full">
                  <ReactMarkdown remarkPlugins={[remarkGfm]} disallowedElements={['p']}>
                    {aiOverallTitle}
                  </ReactMarkdown>
                </div>
              )}
            <CardDescription className="text-md text-muted-foreground pt-1">
              {days.length > 0 ? "Here’s your custom travel plan!" : "Here's your travel plan."}
            </CardDescription>
          </div>
          <div className="flex flex-wrap gap-2 mt-4 sm:mt-0 sm:ml-auto no-print shrink-0">
            {onEdit && (
              <Button variant="outline" onClick={handleEditItinerary} className="border-primary text-primary hover:bg-primary/10">
                <Edit className="mr-2 h-4 w-4" /> Edit
              </Button>
            )}
            {onRegenerate && (
              <Button variant="outline" onClick={onRegenerate} className="border-accent text-accent hover:bg-accent/10">
                <RefreshCw className="mr-2 h-4 w-4" /> Regenerate
              </Button>
            )}
             <Button variant="outline" onClick={handleSaveToProfile} className="border-primary text-primary hover:bg-primary/10">
                <Save className="mr-2 h-4 w-4" /> Save
              </Button>
            <Button variant="default" onClick={handlePrintOrSaveAsPdf} className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <Download className="mr-2 h-4 w-4" /> Print / Save as PDF
            </Button>
          </div>
        </CardHeader>
        <CardContent className="px-4 md:px-6 pb-6">
          <div className="max-w-4xl mx-auto">
            {days.length > 0 ? (
              <motion.div 
                className="space-y-8"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {days.map((day, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="p-6 bg-background rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden"
                  >
                    <div className="mb-4 prose prose-h2:text-2xl prose-h2:font-semibold prose-h2:text-primary prose-h2:my-0 dark:prose-invert max-w-full">
                      <ReactMarkdown remarkPlugins={[remarkGfm]} disallowedElements={['p']}>
                        {day.title}
                      </ReactMarkdown>
                    </div>
                    <div className="prose prose-base lg:prose-lg max-w-none dark:prose-invert prose-headings:text-primary prose-headings:mt-5 prose-headings:mb-2 prose-strong:text-foreground prose-a:text-accent hover:prose-a:text-accent/80 prose-ul:pl-5 prose-ol:pl-5 prose-li:mb-1">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {day.content}
                      </ReactMarkdown>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
               <div className="prose prose-base lg:prose-lg max-w-none dark:prose-invert prose-headings:text-primary prose-strong:text-foreground">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>{itinerary}</ReactMarkdown>
               </div>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
