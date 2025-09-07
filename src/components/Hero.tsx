import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Zap } from "lucide-react";
import heroSignImage from "@/assets/hero-sign-example.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-50">
        <div className="absolute inset-0 bg-white/5" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>
      
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Hero Content */}
          <div className="text-center lg:text-left space-y-8 animate-fade-in-up">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 text-white/90 text-sm">
                <Sparkles className="w-4 h-4" />
                <span>AI-Powered Design</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
                Custom Event Signs,
                <span className="block bg-gradient-to-r from-orange-300 to-pink-300 bg-clip-text text-transparent">
                  Designed by AI
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-white/80 max-w-2xl mx-auto lg:mx-0">
                Create stunning, professional event signage in minutes. Upload your ideas, let AI design, and rent premium signs for any occasion.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button 
                variant="accent" 
                size="lg" 
                className="text-lg px-8 py-4 h-14"
                onClick={() => {
                  // Navigate to design page
                  window.location.href = '/design';
                }}
              >
                <Zap className="w-5 h-5 mr-2" />
                Start Designing - $25
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button 
                variant="glass" 
                size="lg" 
                className="text-lg px-8 py-4 h-14"
                onClick={() => {
                  // Scroll to examples section
                  document.getElementById('examples')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                See Examples
              </Button>
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-8 text-white/60 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span>AI-Generated in 30 seconds</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                <span>Premium quality prints</span>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative animate-float">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-primary rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>
              <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden border-4 border-white/20 backdrop-blur-sm">
                <img 
                  src={heroSignImage} 
                  alt="AI-Generated Wedding Sign Example"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm">
                  AI Generated
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;