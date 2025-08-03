
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea"; // Keep for fallback or detailed interests
import { Checkbox } from "@/components/ui/checkbox";
import { Loader2, MapPin, DollarSign, CalendarDays, Sparkles, Send, Users, MountainSnow, Utensils, Palmtree, Building2, ShoppingBag, Bike } from "lucide-react";

const interestsOptions = [
  { id: "culture", label: "Culture & History", icon: Building2 },
  { id: "food", label: "Food & Culinary", icon: Utensils },
  { id: "adventure", label: "Adventure & Outdoors", icon: MountainSnow },
  { id: "nature", label: "Nature & Wildlife", icon: Palmtree },
  { id: "shopping", label: "Shopping", icon: ShoppingBag },
  { id: "relaxation", label: "Relaxation & Beaches", icon: Palmtree }, // Re-using Palmtree, consider more specific if available
  { id: "local_experiences", label: "Local Experiences", icon: Bike },
];

const itineraryFormSchema = z.object({
  destination: z.string().min(2, {
    message: "Destination must be at least 2 characters.",
  }).max(100, { message: "Destination must be 100 characters or less."}),
  budget: z.string().min(1, {
    message: "Budget is required.",
  }).max(50, { message: "Budget must be 50 characters or less."}),
  duration: z.string().min(1, {
    message: "Duration is required (e.g., '3 days', '1 week').",
  }).max(50, { message: "Duration must be 50 characters or less."}),
  numTravelers: z.string().min(1, { 
    message: "Please tell us how many are traveling." 
  }).max(50, { message: "Number of travelers input seems a bit long."}),
  interests: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: "You have to select at least one interest.",
  }),
  otherInterests: z.string().optional(), // Optional field for other interests
});

export type ItineraryFormValues = z.infer<typeof itineraryFormSchema>;

interface ItineraryFormProps {
  onSubmit: (data: ItineraryFormValues) => Promise<void>;
  isLoading: boolean;
}

export function ItineraryForm({ onSubmit, isLoading }: ItineraryFormProps) {
  const form = useForm<ItineraryFormValues>({
    resolver: zodResolver(itineraryFormSchema),
    defaultValues: {
      destination: "",
      budget: "",
      duration: "",
      numTravelers: "",
      interests: [],
      otherInterests: "",
    },
  });

  const handleFormSubmit = (values: ItineraryFormValues) => {
    const combinedInterests = [...values.interests];
    if (values.otherInterests && values.otherInterests.trim() !== "") {
      combinedInterests.push(values.otherInterests.trim());
    }
    // onSubmit needs to handle an array of strings for interests, which will be joined in the parent.
    onSubmit({ ...values, interests: combinedInterests });
  };


  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="destination"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center font-semibold text-md">
                <MapPin className="mr-2 h-5 w-5 text-primary" />
                Where do you want to go?
              </FormLabel>
              <FormControl>
                <Input placeholder="e.g., Goa, India or Kyoto, Japan" {...field} className="text-base py-2.5"/>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="budget"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="flex items-center font-semibold text-md">
                  <DollarSign className="mr-2 h-5 w-5 text-primary" />
                  What’s your budget like?
                </FormLabel>
                <FormControl>
                  <Input placeholder="e.g., $500, Moderate, Luxury" {...field} className="text-base py-2.5"/>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="duration"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="flex items-center font-semibold text-md">
                  <CalendarDays className="mr-2 h-5 w-5 text-primary" />
                  How many days?
                </FormLabel>
                <FormControl>
                  <Input placeholder="e.g., 3 days, 1 week" {...field} className="text-base py-2.5"/>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <FormField
          control={form.control}
          name="numTravelers"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center font-semibold text-md">
                <Users className="mr-2 h-5 w-5 text-primary" />
                Number of travelers?
              </FormLabel>
              <FormControl>
                <Input placeholder="e.g., 2, or '2 adults, 1 child'" {...field} className="text-base py-2.5"/>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="interests"
          render={() => (
            <FormItem>
              <div className="mb-4">
                <FormLabel className="flex items-center font-semibold text-md">
                  <Sparkles className="mr-2 h-5 w-5 text-primary" />
                  What are your interests?
                </FormLabel>
                <FormDescription className="text-sm text-muted-foreground">
                  Select all that apply.
                </FormDescription>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {interestsOptions.map((item) => (
                  <FormField
                    key={item.id}
                    control={form.control}
                    name="interests"
                    render={({ field }) => {
                      const IconComponent = item.icon;
                      return (
                        <FormItem
                          key={item.id}
                          className="flex flex-row items-center space-x-3 space-y-0 p-3 border rounded-lg hover:bg-secondary/50 transition-colors"
                        >
                          <FormControl>
                            <Checkbox
                              checked={field.value?.includes(item.label)}
                              onCheckedChange={(checked) => {
                                const currentValues = field.value || [];
                                const newValue = checked
                                  ? [...currentValues, item.label]
                                  : currentValues.filter(
                                      (value) => value !== item.label
                                    );
                                field.onChange(newValue);
                              }}
                              className="form-checkbox h-5 w-5 text-primary focus:ring-primary"
                            />
                          </FormControl>
                          <FormLabel className="font-normal text-sm flex items-center cursor-pointer w-full">
                            <IconComponent className="mr-2 h-5 w-5 text-primary/80" />
                            {item.label}
                          </FormLabel>
                        </FormItem>
                      );
                    }}
                  />
                ))}
              </div>
              <FormMessage />
            </FormItem>
          )}
        />

         <FormField
          control={form.control}
          name="otherInterests"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center font-semibold text-md">
                Any other interests?
              </FormLabel>
              <FormControl>
                <Textarea
                  placeholder="e.g., photography, visiting local markets, specific dietary preferences"
                  className="resize-none text-base"
                  rows={3}
                  {...field}
                />
              </FormControl>
              <FormDescription className="text-xs">
                Help us tailor the itinerary even more!
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button 
          type="submit" 
          disabled={isLoading} 
          className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold py-3.5 text-lg rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 focus:ring-4 focus:ring-accent/50"
        >
          {isLoading ? (
            <Loader2 className="mr-2 h-6 w-6 animate-spin" />
          ) : (
            <Send className="mr-2 h-6 w-6" />
          )}
          Create My Itinerary
        </Button>
      </form>
    </Form>
  );
}

