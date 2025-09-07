import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles } from "lucide-react";

interface EventDetails {
  title: string;
  description: string;
  template: string;
  eventType: string;
  colorScheme: string;
}

interface EventDetailsFormProps {
  onDetailsSubmit: (details: EventDetails) => void;
}

const templates = [
  { id: "elegant", name: "Elegant", description: "Classic and sophisticated" },
  { id: "modern", name: "Modern", description: "Clean and contemporary" },
  { id: "rustic", name: "Rustic", description: "Natural and organic" },
  { id: "playful", name: "Playful", description: "Fun and colorful" },
  { id: "professional", name: "Professional", description: "Business and corporate" },
];

const eventTypes = [
  "Wedding",
  "Birthday Party",
  "Corporate Event",
  "Anniversary",
  "Baby Shower",
  "Graduation",
  "Holiday Party",
  "Conference",
  "Other"
];

const colorSchemes = [
  "Warm (Reds, Oranges, Yellows)",
  "Cool (Blues, Greens, Purples)",
  "Neutral (Blacks, Whites, Grays)",
  "Pastel (Soft, Light Colors)",
  "Bold (Bright, Vibrant Colors)",
  "Monochrome (Single Color Palette)"
];

const EventDetailsForm = ({ onDetailsSubmit }: EventDetailsFormProps) => {
  const [details, setDetails] = useState<EventDetails>({
    title: "",
    description: "",
    template: "",
    eventType: "",
    colorScheme: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!details.title.trim()) {
      return;
    }
    onDetailsSubmit(details);
  };

  const isFormValid = details.title.trim() && details.template && details.eventType;

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="flex items-center justify-center gap-2 text-2xl">
          <Sparkles className="w-6 h-6 text-primary" />
          Tell us about your event
        </CardTitle>
        <CardDescription>
          Provide details so our AI can create the perfect sign for your occasion
        </CardDescription>
      </CardHeader>
      
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Event Title */}
          <div className="space-y-2">
            <Label htmlFor="title">Event Title *</Label>
            <Input
              id="title"
              placeholder="e.g., Sarah & John's Wedding, Company Annual Meeting"
              value={details.title}
              onChange={(e) => setDetails({ ...details, title: e.target.value })}
              className="text-lg"
            />
          </div>

          {/* Event Type */}
          <div className="space-y-2">
            <Label htmlFor="eventType">Event Type *</Label>
            <Select value={details.eventType} onValueChange={(value) => setDetails({ ...details, eventType: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Select your event type" />
              </SelectTrigger>
              <SelectContent>
                {eventTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Event Description</Label>
            <Textarea
              id="description"
              placeholder="Describe the style, mood, or any specific details you'd like included..."
              value={details.description}
              onChange={(e) => setDetails({ ...details, description: e.target.value })}
              rows={3}
            />
          </div>

          {/* Template Selection */}
          <div className="space-y-3">
            <Label>Design Template *</Label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {templates.map((template) => (
                <div
                  key={template.id}
                  className={`p-4 border rounded-lg cursor-pointer transition-all ${
                    details.template === template.id
                      ? "border-primary bg-primary/5 ring-1 ring-primary"
                      : "border-gray-200 hover:border-primary/50"
                  }`}
                  onClick={() => setDetails({ ...details, template: template.id })}
                >
                  <div className="font-medium">{template.name}</div>
                  <div className="text-sm text-muted-foreground">{template.description}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Color Scheme */}
          <div className="space-y-2">
            <Label htmlFor="colorScheme">Preferred Color Scheme</Label>
            <Select value={details.colorScheme} onValueChange={(value) => setDetails({ ...details, colorScheme: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Choose a color palette (optional)" />
              </SelectTrigger>
              <SelectContent>
                {colorSchemes.map((scheme) => (
                  <SelectItem key={scheme} value={scheme}>
                    {scheme}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            variant="hero"
            size="lg"
            className="w-full"
            disabled={!isFormValid}
          >
            <Sparkles className="w-5 h-5 mr-2" />
            Start Designing with AI
          </Button>

          {!isFormValid && (
            <p className="text-sm text-muted-foreground text-center">
              Please fill in the required fields marked with *
            </p>
          )}
        </form>
      </CardContent>
    </Card>
  );
};

export default EventDetailsForm;