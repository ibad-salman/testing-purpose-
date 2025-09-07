import { Button } from "@/components/ui/button";
import { Check, Sparkles, Star } from "lucide-react";

const features = [
  "AI-generated custom design",
  "High-resolution files (300 DPI)",
  "Multiple format options (PDF, PNG, JPG)",
  "Commercial usage rights",
  "Premium print quality",
  "Fast delivery & setup",
  "Weather-resistant materials",
  "Professional installation"
];

const Pricing = () => {
  return (
    <section id="pricing" className="py-24 bg-gradient-to-br from-primary/5 to-accent/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            One price, everything included. No hidden fees, no subscriptions, no surprises.
          </p>
        </div>

        <div className="max-w-lg mx-auto">
          <div className="relative group">
            {/* Glow effect */}
            <div className="absolute inset-0 bg-gradient-primary rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>
            
            <div className="relative bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
              {/* Popular badge */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="bg-gradient-accent text-white px-6 py-2 rounded-full text-sm font-medium flex items-center gap-2">
                  <Star className="w-4 h-4" />
                  Most Popular
                </div>
              </div>

              <div className="p-8 pt-12">
                {/* Header */}
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    Custom AI Sign Design
                  </h3>
                  <div className="flex items-baseline justify-center gap-2">
                    <span className="text-5xl font-bold text-foreground">$25</span>
                    <span className="text-muted-foreground">per design</span>
                  </div>
                  <p className="text-muted-foreground mt-2">
                    Complete design + rental package
                  </p>
                </div>

                {/* Features */}
                <div className="space-y-4 mb-8">
                  {features.map((feature, index) => (
                    <div 
                      key={index}
                      className="flex items-center gap-3"
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      <div className="w-6 h-6 bg-gradient-primary rounded-full flex items-center justify-center flex-shrink-0">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <Button 
                  variant="hero" 
                  size="lg" 
                  className="w-full text-lg py-4 h-14 animate-glow-pulse"
                  onClick={() => {
                    window.location.href = '/design';
                  }}
                >
                  <Sparkles className="w-5 h-5 mr-2" />
                  Start Your Design Now
                </Button>

                {/* Footer note */}
                <p className="text-center text-sm text-muted-foreground mt-4">
                  Secure payment • Instant access • Money-back guarantee
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Additional info */}
        <div className="text-center mt-12">
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h4 className="font-semibold text-foreground mb-2">AI-Powered</h4>
              <p className="text-sm text-muted-foreground">
                Advanced AI creates unique designs tailored to your event
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-gradient-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-6 h-6 text-white" />
              </div>
              <h4 className="font-semibold text-foreground mb-2">Quality Guaranteed</h4>
              <p className="text-sm text-muted-foreground">
                Premium materials and professional printing standards
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-6 h-6 text-white" />
              </div>
              <h4 className="font-semibold text-foreground mb-2">Fast Delivery</h4>
              <p className="text-sm text-muted-foreground">
                Quick turnaround from design to your event location
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;