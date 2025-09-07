import { Upload, Wand2, CreditCard, Truck } from "lucide-react";

const steps = [
  {
    icon: Upload,
    title: "Describe Your Event",
    description: "Upload images or describe your event details. Our AI understands your vision and style preferences.",
    step: "01"
  },
  {
    icon: Wand2,
    title: "AI Generates Design",
    description: "Watch as AI creates multiple custom sign designs in seconds. Preview with watermarks before purchasing.",
    step: "02"
  },
  {
    icon: CreditCard,
    title: "Pay $25 & Download",
    description: "Secure payment unlocks your high-resolution design files. No hidden fees, no subscriptions.",
    step: "03"
  },
  {
    icon: Truck,
    title: "Rent & Receive",
    description: "We print and deliver your premium sign. Perfect for weddings, corporate events, and celebrations.",
    step: "04"
  }
];

const HowItWorks = () => {
  return (
    <section className="py-24 bg-gradient-surface">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            How It Works
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From concept to delivery in 4 simple steps. Professional event signage has never been this easy.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div 
              key={index}
              className="relative group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Connection line for desktop */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-primary/30 to-transparent z-0"></div>
              )}
              
              <div className="relative bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 group-hover:-translate-y-2">
                {/* Step number */}
                <div className="absolute -top-4 left-8 bg-gradient-primary text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                  {step.step}
                </div>
                
                {/* Icon */}
                <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <step.icon className="w-8 h-8 text-white" />
                </div>
                
                {/* Content */}
                <h3 className="text-xl font-bold text-foreground mb-4">
                  {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;