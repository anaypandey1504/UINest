import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Palette, 
  Brush, 
  PenTool, 
  Layers, 
  Sparkles, 
  Wand2,
  Zap,
  Eye,
  Heart,
  MousePointer
} from "lucide-react";

const features = [
  {
    icon: Palette,
    title: "Designer-First Approach",
    description: "Every template is crafted by professional designers with attention to aesthetics and user experience."
  },
  {
    icon: Brush,
    title: "Creative Customization",
    description: "Easily customize colors, typography, and layouts with our intuitive design system."
  },
  {
    icon: PenTool,
    title: "Pixel Perfect",
    description: "Meticulously crafted components with perfect spacing, alignment, and visual hierarchy."
  },
  {
    icon: Sparkles,
    title: "Interactive Animations",
    description: "Delightful micro-interactions and smooth animations that bring your templates to life."
  },
  {
    icon: Layers,
    title: "Component Library",
    description: "Comprehensive design system with reusable components for consistent branding."
  },
  {
    icon: Wand2,
    title: "Magic Deployment",
    description: "One-click deployment with automatic optimization and performance enhancements."
  },
  {
    icon: Eye,
    title: "Visual Editor",
    description: "Real-time visual editing with instant preview of your design changes."
  },
  {
    icon: Heart,
    title: "Made with Love",
    description: "Each template is carefully crafted with passion and attention to detail."
  },
  {
    icon: MousePointer,
    title: "Interactive Preview",
    description: "Live interactive previews that showcase the full potential of each template."
  }
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 animate-float">
            🎨 Design-Driven Development
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-hero-gradient bg-clip-text text-transparent">
            Built for Designers & Developers
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience the perfect blend of beautiful design and clean code. 
            Our templates are crafted with both visual excellence and technical precision in mind.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="bg-card-gradient border-0 shadow-elegant hover:shadow-creative-glow transition-all duration-500 transform hover:scale-105 hover:-rotate-1 group cursor-pointer"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-creative-gradient group-hover:text-white transition-all duration-300 group-hover:rotate-12 group-hover:scale-110">
                  <feature.icon className="h-6 w-6 text-primary group-hover:text-white transition-colors duration-300" />
                </div>
                <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed group-hover:text-foreground transition-colors duration-300">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;