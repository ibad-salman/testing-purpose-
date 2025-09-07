import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Upload, Wand2, CreditCard } from "lucide-react";
import { Link } from "react-router-dom";
import EventDetailsForm from "@/components/design/EventDetailsForm";
import ImageUpload from "@/components/design/ImageUpload";
import DesignCanvas from "@/components/design/DesignCanvas";

interface EventDetails {
  title: string;
  description: string;
  template: string;
  eventType: string;
  colorScheme: string;
}

interface UploadedImage {
  id: string;
  file: File;
  url: string;
  name: string;
  size: number;
}

const Design = () => {
  const [currentStep, setCurrentStep] = useState<"details" | "upload" | "design">("details");
  const [eventDetails, setEventDetails] = useState<EventDetails | null>(null);
  const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([]);

  const steps = [
    { id: "details", title: "Event Details", icon: Wand2, completed: !!eventDetails },
    { id: "upload", title: "Upload Images", icon: Upload, completed: currentStep === "design" },
    { id: "design", title: "Design & Preview", icon: CreditCard, completed: false },
  ];

  const handleDetailsSubmit = (details: EventDetails) => {
    setEventDetails(details);
    setCurrentStep("upload");
  };

  const handleImagesUploaded = (images: UploadedImage[]) => {
    setUploadedImages(images);
  };

  const proceedToDesign = () => {
    setCurrentStep("design");
  };

  return (
    <div className="min-h-screen bg-gradient-surface">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 text-primary hover:text-primary/80">
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Home</span>
            </Link>
            
            <h1 className="text-xl font-bold text-foreground">AI Sign Designer</h1>
            
            <div className="w-20" /> {/* Spacer for centering */}
          </div>
        </div>
      </header>

      {/* Progress Steps */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center mb-8">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div className={`flex items-center gap-3 px-4 py-2 rounded-full transition-all ${
                currentStep === step.id
                  ? "bg-gradient-primary text-white"
                  : step.completed
                  ? "bg-green-100 text-green-700"
                  : "bg-gray-100 text-gray-500"
              }`}>
                <step.icon className="w-5 h-5" />
                <span className="font-medium hidden sm:inline">{step.title}</span>
              </div>
              
              {index < steps.length - 1 && (
                <div className={`w-8 h-0.5 mx-2 ${
                  step.completed ? "bg-green-300" : "bg-gray-300"
                }`} />
              )}
            </div>
          ))}
        </div>

        {/* Step Content */}
        <div className="max-w-6xl mx-auto">
          {currentStep === "details" && (
            <div className="flex justify-center">
              <EventDetailsForm onDetailsSubmit={handleDetailsSubmit} />
            </div>
          )}

          {currentStep === "upload" && eventDetails && (
            <div className="space-y-8">
              <div className="text-center">
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  Upload Your Images
                </h2>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  Add photos, logos, or graphics that you'd like included in your {eventDetails.eventType.toLowerCase()} sign.
                  These will be combined with AI-generated design elements.
                </p>
              </div>

              <div className="max-w-4xl mx-auto">
                <ImageUpload onImagesUploaded={handleImagesUploaded} />
              </div>

              <div className="flex justify-center gap-4">
                <Button
                  variant="outline"
                  onClick={() => setCurrentStep("details")}
                >
                  Back to Details
                </Button>
                <Button
                  variant="hero"
                  size="lg"
                  onClick={proceedToDesign}
                >
                  Continue to Design
                  {uploadedImages.length > 0 && (
                    <span className="ml-2 bg-white/20 px-2 py-1 rounded-full text-xs">
                      {uploadedImages.length} image{uploadedImages.length !== 1 ? 's' : ''}
                    </span>
                  )}
                </Button>
              </div>
            </div>
          )}

          {currentStep === "design" && eventDetails && (
            <div className="space-y-8">
              <div className="text-center">
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  Design Your Sign
                </h2>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  Customize your {eventDetails.eventType.toLowerCase()} sign. Position images, add text, and adjust the layout to perfect your design.
                </p>
              </div>

              <DesignCanvas
                uploadedImages={uploadedImages}
                eventDetails={eventDetails}
              />

              <div className="flex justify-center gap-4">
                <Button
                  variant="outline"
                  onClick={() => setCurrentStep("upload")}
                >
                  Back to Upload
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Design;