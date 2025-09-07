import { Badge } from "@/components/ui/badge";
import heroSignImage from "@/assets/hero-sign-example.jpg";
import corporateSignImage from "@/assets/corporate-sign-example.jpg";
import partySignImage from "@/assets/party-sign-example.jpg";

const examples = [
  {
    id: 1,
    image: heroSignImage,
    title: "Elegant Wedding Welcome",
    category: "Wedding",
    description: "Watercolor florals with gold accents",
    tags: ["Romantic", "Elegant", "Floral"]
  },
  {
    id: 2,
    image: corporateSignImage,
    title: "Corporate Conference",
    category: "Business",
    description: "Professional minimalist design",
    tags: ["Corporate", "Modern", "Clean"]
  },
  {
    id: 3,
    image: partySignImage,
    title: "Birthday Celebration",
    category: "Party",
    description: "Vibrant and fun design",
    tags: ["Colorful", "Fun", "Celebration"]
  }
];

const Examples = () => {
  return (
    <section id="examples" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            AI-Generated Examples
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            See what our AI can create for your event. Each design is unique and tailored to your specific needs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {examples.map((example, index) => (
            <div 
              key={example.id}
              className="group cursor-pointer"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 group-hover:-translate-y-3">
                {/* Image */}
                <div className="relative overflow-hidden">
                  <img 
                    src={example.image}
                    alt={example.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Category badge */}
                  <Badge className="absolute top-4 left-4 bg-white/90 text-foreground">
                    {example.category}
                  </Badge>
                  
                  {/* AI Generated badge */}
                  <Badge className="absolute top-4 right-4 bg-gradient-primary text-white border-0">
                    AI Generated
                  </Badge>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {example.title}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {example.description}
                  </p>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {example.tags.map((tag, tagIndex) => (
                      <span 
                        key={tagIndex}
                        className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-6">
            These are just examples. Your AI-generated design will be completely unique!
          </p>
          <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>High Resolution</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span>Print Ready</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <span>Customizable</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Examples;